import httpx
import json
from typing import List, Dict, Any, Optional
from app.core.config import settings

class OllamaClient:
    def __init__(self):
        self.base_url = settings.OLLAMA_BASE_URL
        self.model = settings.OLLAMA_MODEL

    async def chat(self, system_prompt: str, user_prompt: str, require_json: bool = True, temperature: float = 0.7) -> str:
        """
        Sends a chat request to Ollama with separated system and user roles.
        If require_json is True, enforces JSON format output.
        """
        url = f"{self.base_url}/api/chat"
        
        messages = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt}
        ]
        
        payload: Dict[str, Any] = {
            "model": self.model,
            "messages": messages,
            "stream": False,
            "options": {
                "temperature": temperature
            }
        }
        
        if require_json:
            payload["format"] = "json"
            
        async with httpx.AsyncClient() as client:
            try:
                response = await client.post(url, json=payload, timeout=120.0)
                response.raise_for_status()
                data = response.json()
                return data.get("message", {}).get("content", "")
            except Exception as e:
                print(f"Error calling Ollama Chat API: {e}")
                return ""
