# CSV analyst

Run this Python command from the repository root with Python 3.11 or newer. It works independently of Expo and the existing FastAPI proxy. The command reads OPENAI_API_KEY from the environment or the ignored root .env.local. Keep it server-side.

```powershell
python -m pip install -r backend/csv_agent/requirements.txt
python backend/csv_agent/analyze.py backend/csv_agent/example.csv "Which category grew most from January to March? Compare orders and revenue." --out csv-report
```

Use a fresh output directory for each investigation. The command sends the question and one UTF-8 CSV (up to 5 MB with a header and data) to an [OpenAI-hosted Agents API session](https://developers.openai.com/api/docs/guides/agents-api/quickstart). Only submit data you are authorized to share. A live run uses paid API resources. Outbound sandbox network access is disabled.

The command requests two PNG charts, findings.txt and a standalone report.pdf. It downloads the [artifacts](https://developers.openai.com/api/docs/guides/agents-api/environments/files) for the completed turn, checks sizes and file signatures, prints a local link to the report and requests session deletion. The command prints session and turn IDs so you can investigate an interrupted run. Do not resubmit a disconnected run before checking its status. An empty output folder may remain after a failed run.

For the sample, verify that Books grew by 5 orders and 100 in revenue while Audio grew by 1 order and 15 in revenue. Review generated chart labels, units and conclusions before sharing.

Run the offline tests with `python -m unittest discover -s backend/csv_agent -v`. These exercise the SDK with simulated HTTP responses. They do not verify model availability, platform permissions or report quality.
