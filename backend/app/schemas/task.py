from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    is_completed: bool = False
    leverage_score: Optional[float] = 0.0
    scheduled_date: Optional[datetime] = None

class TaskCreate(TaskBase):
    goal_id: int

class TaskRead(TaskBase):
    id: int
    goal_id: int
    created_at: datetime

    class Config:
        from_attributes = True
