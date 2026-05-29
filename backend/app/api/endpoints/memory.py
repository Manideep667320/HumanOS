from fastapi import APIRouter
from typing import List

from app.schemas.memory import MemoryCreate, MemoryRead
from app.services.memory.vector_store import MemoryStore

router = APIRouter()
memory_store = MemoryStore()

@router.post("/add")
def add_memory(memory_in: MemoryCreate):
    doc_id = memory_store.add_memory(memory_in.text, memory_in.metadata)
    return {"status": "success", "doc_id": doc_id}

@router.get("/search", response_model=List[MemoryRead])
def search_memory(query: str, n_results: int = 5):
    results = memory_store.search_memory(query, n_results)
    return results
