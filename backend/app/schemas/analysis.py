from pydantic import BaseModel
from typing import List, Optional

class ProfileSubmit(BaseModel):
    goal_id: int
    current_skills: List[str]
    experience_summary: str

class GapReport(BaseModel):
    goal_id: int
    gap_score: int
    missing_skills: List[str]
    recommendations: str
