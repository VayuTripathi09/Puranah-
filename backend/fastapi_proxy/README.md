# PURANAH Optional FastAPI AI Proxy

Keeps `GEMINI_API_KEY` and `OPENAI_API_KEY` off mobile & web clients.

```bash
cd backend/fastapi_proxy
python -m venv .venv && .venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
# Fill in GEMINI_API_KEY or OPENAI_API_KEY
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

Then configure the Expo app `.env`:
```env
EXPO_PUBLIC_AI_PROVIDER=fastapi-proxy
EXPO_PUBLIC_AI_PROXY_URL=http://localhost:8000
```
