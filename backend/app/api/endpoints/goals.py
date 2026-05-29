from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.db.session import get_db
from app.models.goal import Goal
from app.schemas.goal import GoalCreate, GoalRead
from app.schemas.task import TaskRead

router = APIRouter()

@router.post("/", response_model=GoalRead)
def create_goal(goal_in: GoalCreate, db: Session = Depends(get_db)):
    db_goal = Goal(**goal_in.dict())
    db.add(db_goal)
    db.commit()
    db.refresh(db_goal)
    return db_goal

@router.get("/", response_model=List[GoalRead])
def read_goals(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    goals = db.query(Goal).filter(Goal.parent_id == None).offset(skip).limit(limit).all()
    return goals

@router.get("/{goal_id}", response_model=GoalRead)
def read_goal(goal_id: int, db: Session = Depends(get_db)):
    goal = db.query(Goal).filter(Goal.id == goal_id).first()
    if not goal:
        raise HTTPException(status_code=404, detail="Goal not found")
    return goal

@router.get("/{goal_id}/tasks", response_model=List[TaskRead])
def read_goal_tasks(goal_id: int, db: Session = Depends(get_db)):
    goal = db.query(Goal).filter(Goal.id == goal_id).first()
    if not goal:
        raise HTTPException(status_code=404, detail="Goal not found")
    return goal.tasks
