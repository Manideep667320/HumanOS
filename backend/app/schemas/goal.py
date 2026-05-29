from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class GoalBase(BaseModel):
    title: str
    description: Optional[str] = None
    status: Optional[str] = "active"
    deadline: Optional[datetime] = None
    parent_id: Optional[int] = None

class GoalCreate(GoalBase):
    pass

class GoalRead(GoalBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
