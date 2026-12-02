import os
from typing import Literal

import httpx

OPENAI_ENDPOINT = "https://api.openai.com/v1/chat/completions"
OPENROUTER_ENDPOINT = "https://openrouter.ai/api/v1/chat/completions"
OPENROUTER_FREE_MODELS = [
    "google/gemma-2-9b-it:free",
    "liquid/lfm-2.5-2.6b:free",
]
DEFAULT_OPENAI_MODEL = "gpt-4o-mini"
DEFAULT_GEMINI_MODEL = "gemini-2.5-flash"
# These models reject any temperature other than the API default.
TEMPERATURE_LOCKED_MODELS = ("gpt-6-luna",)

Provider = Literal["openai", "gemini", "openrouter"]
ChatMessage = dict[str, str]


class OracleConfigError(Exception):
    pass


def _read_api_key(value: str | None, placeholders: list[str]) -> str | None:
    api_key = (value or "").strip()
    if not api_key or api_key in placeholders:
        return None
    return api_key


def get_openai_api_key() -> str | None:
    return _read_api_key(os.getenv("OPENAI_API_KEY"), ["MY_OPENAI_API_KEY"])


def get_gemini_api_key() -> str | None:
    return _read_api_key(
        os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY"),
        ["MY_GEMINI_API_KEY", "MY_GOOGLE_API_KEY"],
    )


def get_openrouter_api_key() -> str | None:
    return _read_api_key(os.getenv("OPENROUTER_API_KEY"), ["MY_OPENROUTER_API_KEY"])


def _key_for_provider(provider: Provider) -> str | None:
    if provider == "openai":
        return get_openai_api_key()
    if provider == "gemini":
        return get_gemini_api_key()
    return get_openrouter_api_key()


def resolve_provider() -> tuple[Provider, str]:
    requested = (os.getenv("AI_PROVIDER") or "").strip().lower()
    if requested:
        if requested not in ("openai", "gemini", "openrouter"):
            raise OracleConfigError("AI_PROVIDER chỉ nhận openai, gemini hoặc openrouter.")
        api_key = _key_for_provider(requested)  # type: ignore[arg-type]
        if not api_key:
            env_name = {
                "openai": "OPENAI_API_KEY",
                "gemini": "GEMINI_API_KEY",
                "openrouter": "OPENROUTER_API_KEY",
            }[requested]
            raise OracleConfigError(f"AI_PROVIDER={requested} nhưng chưa có {env_name}.")
        return requested, api_key  # type: ignore[return-value]

    for provider in ("openai", "gemini", "openrouter"):
        api_key = _key_for_provider(provider)  # type: ignore[arg-type]
        if api_key:
            return provider, api_key  # type: ignore[return-value]

    raise OracleConfigError(
        "Chưa cấu hình OPENAI_API_KEY, GEMINI_API_KEY hoặc OPENROUTER_API_KEY."
    )


def active_provider_label() -> str:
    requested = (os.getenv("AI_PROVIDER") or "").strip().lower()
    return requested or "tự chọn"


def model_locks_temperature(model: str) -> bool:
    name = model.strip().lower()
    return any(name == locked or name.startswith(f"{locked}-") for locked in TEMPERATURE_LOCKED_MODELS)


async def _call_chat_completions(
    client: httpx.AsyncClient,
    *,
    endpoint: str,
    api_key: str,
    models: list[str],
    messages: list[ChatMessage],
    temperature: float,
    provider_label: str,
    extra_headers: dict[str, str] | None = None,
) -> str:
    last_error = f"Không thể kết nối {provider_label}."
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
        **(extra_headers or {}),
    }

    for model in models:
        payload: dict = {"model": model, "messages": messages}
        if not model_locks_temperature(model):
            payload["temperature"] = temperature
        response = await client.post(
            endpoint,
            headers=headers,
            json=payload,
        )
        try:
            data = response.json()
        except ValueError:
            data = {}

        if response.is_success:
            text = (
                ((data.get("choices") or [{}])[0].get("message") or {}).get("content") or ""
            ).strip()
            if text:
                return text
            last_error = f"Model {model} không trả về nội dung."
            continue

        detail = (data.get("error") or {}).get("message") or (
            f"{provider_label} lỗi HTTP {response.status_code} ({model})"
        )
        last_error = detail
        if response.status_code in (401, 403):
            raise RuntimeError(f"{provider_label}: API key không hợp lệ hoặc bị từ chối. {detail}")

    raise RuntimeError(last_error)


async def _call_gemini(
    client: httpx.AsyncClient,
    api_key: str,
    messages: list[ChatMessage],
    temperature: float,
) -> str:
    model = (os.getenv("GEMINI_MODEL") or DEFAULT_GEMINI_MODEL).strip()
    contents = [
        {
            "role": "model" if message["role"] == "assistant" else "user",
            "parts": [{"text": message["content"]}],
        }
        for message in messages
        if message["role"] != "system"
    ]
    system_text = "\n".join(
        message["content"] for message in messages if message["role"] == "system"
    )
    payload: dict = {
        "contents": contents,
        "generationConfig": {"temperature": temperature},
    }
    if system_text:
        payload["systemInstruction"] = {"parts": [{"text": system_text}]}

    response = await client.post(
        f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
        headers={"Content-Type": "application/json", "x-goog-api-key": api_key},
        json=payload,
    )
    try:
        data = response.json()
    except ValueError:
        data = {}

    if not response.is_success:
        detail = (data.get("error") or {}).get("message") or f"Gemini lỗi HTTP {response.status_code}"
        if response.status_code in (401, 403):
            raise RuntimeError(f"Gemini: API key không hợp lệ hoặc bị từ chối. {detail}")
        raise RuntimeError(detail)

    parts = (((data.get("candidates") or [{}])[0].get("content") or {}).get("parts") or [])
    text = "".join(part.get("text") or "" for part in parts).strip()
    if not text:
        raise RuntimeError(f"Model {model} không trả về nội dung.")
    return text


async def complete_oracle(messages: list[ChatMessage], temperature: float) -> str:
    provider, api_key = resolve_provider()
    async with httpx.AsyncClient(timeout=60) as client:
        if provider == "openai":
            model = (os.getenv("OPENAI_MODEL") or DEFAULT_OPENAI_MODEL).strip()
            return await _call_chat_completions(
                client,
                endpoint=OPENAI_ENDPOINT,
                api_key=api_key,
                models=[model],
                messages=messages,
                temperature=temperature,
                provider_label="OpenAI",
            )

        if provider == "gemini":
            return await _call_gemini(client, api_key, messages, temperature)

        preferred = (os.getenv("OPENROUTER_MODEL") or "").strip()
        models = (
            [preferred, *[model for model in OPENROUTER_FREE_MODELS if model != preferred]]
            if preferred
            else list(OPENROUTER_FREE_MODELS)
        )
        referer = os.getenv("APP_URL") or "http://localhost:3000"
        return await _call_chat_completions(
            client,
            endpoint=OPENROUTER_ENDPOINT,
            api_key=api_key,
            models=models,
            messages=messages,
            temperature=temperature,
            provider_label="OpenRouter",
            extra_headers={"HTTP-Referer": referer, "X-Title": "Tarot Arcana"},
        )


def extract_json_object(raw_text: str) -> dict:
    stripped = raw_text.strip()
    if stripped.lower().startswith("```json"):
        stripped = stripped[7:]
    elif stripped.startswith("```"):
        stripped = stripped[3:]
    if stripped.endswith("```"):
        stripped = stripped[:-3]
    stripped = stripped.strip()

    first = stripped.find("{")
    last = stripped.rfind("}")
    if first == -1 or last == -1 or last <= first:
        raise ValueError("Phản hồi từ AI Oracle không đúng định dạng JSON.")
    import json

    return json.loads(stripped[first : last + 1])
