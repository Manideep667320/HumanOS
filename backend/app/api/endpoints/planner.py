from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.db.session import get_db
from app.schemas.task import TaskRead
from app.services.planning.planner import LifePlanner

router = APIRouter()

@router.post("/generate/{goal_id}", response_model=List[TaskRead])
async def generate_roadmap_for_goal(goal_id: int, db: Session = Depends(get_db)):
    planner = LifePlanner(db)
    try:
        tasks = await planner.generate_roadmap(goal_id)
        return tasks
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")
