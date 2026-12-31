#!/usr/bin/env python3
"""Minimal SPA static file server for testing PURANAH Expo web export in dist/."""
import functools
import http.server
import mimetypes
import socketserver
from pathlib import Path

DIST = Path(__file__).resolve().parent.parent / "dist"
PORT = 4173

mimetypes.add_type("model/gltf-binary", ".glb")
mimetypes.add_type("audio/wav", ".wav")
mimetypes.add_type("font/ttf", ".ttf")


class SPAHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        clean_path = self.path.split("?", 1)[0].split("#", 1)[0]
        candidate = (DIST / clean_path.lstrip("/")).resolve()
        if str(candidate).startswith(str(DIST.resolve())) and candidate.is_file():
            return super().do_GET()
        # SPA fallback to index.html for client-side Expo Router paths
        self.path = "/index.html"
        return super().do_GET()

    def log_message(self, format, *args):
        pass


if __name__ == "__main__":
    handler = functools.partial(SPAHandler, directory=str(DIST))
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("127.0.0.1", PORT), handler) as httpd:
        print(f"Serving PURANAH dist/ at http://127.0.0.1:{PORT}")
        httpd.serve_forever()
