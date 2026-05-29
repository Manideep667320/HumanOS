from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.reflection import Reflection
from app.schemas.reflection import ReflectionCreate, ReflectionRead
from app.services.memory.vector_store import MemoryStore

router = APIRouter()
memory_store = MemoryStore()

@router.post("/daily", response_model=ReflectionRead)
def submit_daily_reflection(reflection_in: ReflectionCreate, db: Session = Depends(get_db)):
    # Save to SQLite
    db_reflection = Reflection(**reflection_in.dict())
    db.add(db_reflection)
    db.commit()
    db.refresh(db_reflection)
    
    # Save to ChromaDB (Memory Layer)
    memory_text = f"Daily Reflection. Completed: {reflection_in.completed_summary}. Blocked: {reflection_in.blocked_summary}. Changed: {reflection_in.changed_summary}."
    memory_store.add_memory(
        text=memory_text,
        metadata={"type": "daily_reflection", "reflection_id": db_reflection.id}
    )
    
    # Note: In a full implementation, this could also trigger an async background task to run the LifePlanner and recalibrate tasks
    
    return db_reflection
