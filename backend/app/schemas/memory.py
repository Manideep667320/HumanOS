from pydantic import BaseModel
from typing import Optional, Dict, Any, List

class MemoryCreate(BaseModel):
    text: str
    metadata: Optional[Dict[str, Any]] = None

class MemoryRead(BaseModel):
    text: str
    metadata: Optional[Dict[str, Any]] = None
