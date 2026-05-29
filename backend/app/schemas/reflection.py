from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class ReflectionCreate(BaseModel):
    completed_summary: Optional[str] = None
    blocked_summary: Optional[str] = None
    changed_summary: Optional[str] = None

class ReflectionRead(ReflectionCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
