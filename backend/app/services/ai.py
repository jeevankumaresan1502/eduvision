import os
from pathlib import Path

import httpx
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parents[2] / ".env")


class AIError(Exception):
    pass


def ask_ai(prompt: str) -> str:
    key = os.getenv("ANTHROPIC_API_KEY")
    if not key:
        raise AIError("AI is not set up. Add ANTHROPIC_API_KEY to backend/.env")
    try:
        res = httpx.post(
            "https://api.anthropic.com/v1/messages",
            headers={"x-api-key": key, "anthropic-version": "2023-06-01"},
            json={"model": os.getenv("AI_MODEL", "claude-haiku-5-5"), "max_tokens": 4000,
                  "messages": [{"role": "user", "content": prompt}]},
            timeout=60,
        )
        res.raise_for_status()
        data = res.json()
    except (httpx.HTTPError, ValueError) as error:
        print("AI request failed:", getattr(getattr(error, "response", None), "text", error))
        raise AIError("The AI service did not respond. Check the backend terminal.")
    text = "".join(b["text"] for b in data["content"] if b["type"] == "text")
    if not text or data.get("stop_reason") == "max_tokens":
        raise AIError("The AI answer was incomplete. Try again.")
    return text
