from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.services.planning.next_action import NextActionEngine

router = APIRouter()

@router.get("/next/{goal_id}")
async def get_next_action(goal_id: int, db: Session = Depends(get_db)):
    engine = NextActionEngine(db)
    try:
        action = await engine.get_next_best_action(goal_id)
        return action
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")
