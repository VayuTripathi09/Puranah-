"""Optional FastAPI AI Proxy for PURANAH (पुराण).

Keeps all private LLM API keys strictly server-side while exposing a single
provider-independent endpoint supporting Gemini and OpenAI-compatible APIs.
"""

from __future__ import annotations

import os
from typing import Literal

import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

SYSTEM_PROMPT = (
    "You are Acharya, a respectful, culturally sensitive spiritual learning companion "
    "inside PURANAH (पुराण). Cite Hindu scriptures accurately (Bhagavad Gita, Rigveda, "
    "Yajurveda, Puranas, Upanishads, Ramayana, Mahabharata), never fabricate Sanskrit verses, "
    "and adapt clarity for young explorers, students, families, and scholars."
)

app = FastAPI(title="PURANAH AI Proxy", version="1.0.0")

allowed_origins = [
    o.strip()
    for o in os.getenv("CORS_ORIGINS", "http://localhost:8081,http://localhost:19006").split(",")
    if o.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


class ChatTurn(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class ChatRequest(BaseModel):
    prompt: str = Field(min_length=1, max_length=2000)
    audience_mode: str = "student"
    history: list[ChatTurn] = Field(default_factory=list)


class ChatResponse(BaseModel):
    reply: str
    provider: str
    citations: list[dict] = Field(default_factory=list)


@app.get("/v1/health")
def health() -> dict:
    provider = os.getenv("AI_PROVIDER", "gemini").lower()
    return {
        "status": "ok",
        "service": "puranah-ai-proxy",
        "active_provider": provider,
        "gemini_configured": bool(os.getenv("GEMINI_API_KEY")),
        "openai_compatible_configured": bool(os.getenv("OPENAI_API_KEY")),
    }


@app.get("/v1/providers")
def list_providers() -> dict:
    return {
        "providers": [
            {"id": "gemini", "configured": bool(os.getenv("GEMINI_API_KEY"))},
            {
                "id": "openai-compatible",
                "configured": bool(os.getenv("OPENAI_API_KEY")),
                "base_url": os.getenv("OPENAI_BASE_URL", "https://api.openai.com/v1"),
            },
        ]
    }


@app.post("/v1/chat", response_model=ChatResponse)
async def chat(req: ChatRequest) -> ChatResponse:
    provider = os.getenv("AI_PROVIDER", "gemini").lower()
    sys_msg = f"{SYSTEM_PROMPT}\nAudience level: {req.audience_mode}."

    async with httpx.AsyncClient(timeout=45.0) as client:
        if provider == "gemini":
            api_key = os.getenv("GEMINI_API_KEY")
            if not api_key:
                raise HTTPException(status_code=503, detail="GEMINI_API_KEY is not configured.")
            model = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
            url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
            payload = {
                "systemInstruction": {"parts": [{"text": sys_msg}]},
                "contents": [
                    *[
                        {
                            "role": "model" if t.role == "assistant" else "user",
                            "parts": [{"text": t.content}],
                        }
                        for t in req.history[-8:]
                    ],
                    {"role": "user", "parts": [{"text": req.prompt}]},
                ],
            }
            resp = await client.post(url, params={"key": api_key}, json=payload)
            if resp.status_code >= 400:
                raise HTTPException(status_code=502, detail=f"Gemini upstream error: {resp.status_code}")
            data = resp.json()
            text = (
                data.get("candidates", [{}])[0]
                .get("content", {})
                .get("parts", [{}])[0]
                .get("text", "No response generated.")
            )
            return ChatResponse(reply=text, provider="gemini", citations=[])

        api_key = os.getenv("OPENAI_API_KEY")
        if not api_key:
            raise HTTPException(status_code=503, detail="OPENAI_API_KEY is not configured.")
        base_url = os.getenv("OPENAI_BASE_URL", "https://api.openai.com/v1").rstrip("/")
        model = os.getenv("OPENAI_MODEL", "gpt-4o-mini")
        resp = await client.post(
            f"{base_url}/chat/completions",
            headers={"Authorization": f"Bearer {api_key}"},
            json={
                "model": model,
                "messages": [
                    {"role": "system", "content": sys_msg},
                    *[t.model_dump() for t in req.history[-8:]],
                    {"role": "user", "content": req.prompt},
                ],
                "temperature": 0.4,
            },
        )
        if resp.status_code >= 400:
            raise HTTPException(status_code=502, detail=f"LLM upstream error: {resp.status_code}")
        data = resp.json()
        text = (
            data.get("choices", [{}])[0]
            .get("message", {})
            .get("content", "No response generated.")
        )
        return ChatResponse(reply=text, provider="openai-compatible", citations=[])
