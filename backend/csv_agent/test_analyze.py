"""Exercise the installed Agents client offline against a synthetic event stream."""
import base64
import json
import tempfile
import unittest
from pathlib import Path

import httpx2
from openai import OpenAI

from analyze import SIGNATURES, investigate, read_csv


class ReportTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.folder = Path(temp.name)
        self.source = self.folder / 'sample.csv'
        self.source.write_text("item,count\na,2\nb,3\n", encoding="utf8")
        self.out = self.folder / 'report'
        self.deleted = False
        self.files = {name: magic + b'example' for name, magic in SIGNATURES.items()}
        self.status = 'completed'

    def respond(self, request):
        path = request.url.path
        if request.method == 'DELETE':
            self.deleted = True
            return httpx2.Response(200, json={'id': 'sess_test', 'deleted': True})
        if request.method == 'POST':
            body = json.loads(request.content)
            self.assertEqual(body['environment']['type'], 'openai_hosted')
            self.assertEqual(base64.b64decode(body['environment']['files'][0]['data']),
                             self.source.read_bytes())
            self.assertEqual(body['input'], 'Total?')
            turn = dict(id='t1', session_id='sess_test', status=self.status, agent_id='a1',
                        created_at=1, object='agent.session.turn')
            events = [
                dict(type='agent.session.created', session={'id': 'sess_test'}),
                dict(type='agent.session.turn.created', turn={**turn, 'status': 'queued'}),
                dict(type='agent.session.turn.' + self.status, turn=turn),
                dict(type='agent.session.idle', session={'id': 'sess_test', 'status': 'idle'}),
            ]
            data = ''.join('data: ' + json.dumps({**e, 'session_id': 'sess_test',
                                                   'event_id': str(i), 'turn_id': 't1'}) + '\n\n'
                           for i, e in enumerate(events))
            return httpx2.Response(200, text=data, headers={'Content-Type': 'text/event-stream'})
        if path.endswith('/turns/t1'):
            return httpx2.Response(200, json={'id': 't1', 'status': self.status})
        if path.endswith('/items'):
            return httpx2.Response(200, json={'data': [], 'has_more': False})
        if path.endswith('/artifacts'):
            items = [dict(id=name, path='/workspace/outputs/'+name, size_bytes=len(data),
                          turn_id='t1') for name, data in self.files.items()]
            items.append(dict(id='old', path='/workspace/outputs/report.pdf', turn_id='old'))
            return httpx2.Response(200, json={'data': items, 'has_more': False})
        self.assertTrue(path.endswith('/content'))
        return httpx2.Response(200, content=self.files[path.split('/')[-2]])

    def run_agent(self):
        with OpenAI(api_key='offline-test', http_client=httpx2.Client(
                transport=httpx2.MockTransport(self.respond))) as client:
            investigate(client.beta.agents.sessions, read_csv(self.source), "Total?", self.out)

    def test_download(self):
        self.run_agent()
        self.assertTrue(self.deleted)
        for name, data in self.files.items():
            self.assertEqual((self.out/name).read_bytes(), data)

    def test_missing_report(self):
        del self.files['report.pdf']
        with self.assertRaisesRegex(ValueError, 'Missing outputs'):
            self.run_agent()
        self.assertTrue(self.deleted)
        self.assertFalse(list(self.out.iterdir()))

    def test_corrupt_report(self):
        self.files['report.pdf'] = b'broken'
        with self.assertRaisesRegex(ValueError, 'Invalid artifact'):
            self.run_agent()
        self.assertTrue(self.deleted)

    def test_failed_turn(self):
        from openai import OpenAIError
        self.status = 'failed'
        with self.assertRaises(OpenAIError):
            self.run_agent()
        self.assertTrue(self.deleted)
        self.assertFalse(list(self.out.iterdir()))

    def test_empty_csv(self):
        self.source.write_text('header\n')
        with self.assertRaises(ValueError):
            read_csv(self.source)


if __name__ == '__main__':
    unittest.main()
