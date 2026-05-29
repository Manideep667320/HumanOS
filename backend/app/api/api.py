from fastapi import APIRouter
from app.api.endpoints import goals, planner, memory, analysis, actions, reflections

api_router = APIRouter()
api_router.include_router(goals.router, prefix="/goals", tags=["goals"])
api_router.include_router(planner.router, prefix="/planner", tags=["planner"])
api_router.include_router(memory.router, prefix="/memory", tags=["memory"])
api_router.include_router(analysis.router, prefix="/analysis", tags=["analysis"])
api_router.include_router(actions.router, prefix="/actions", tags=["actions"])
api_router.include_router(reflections.router, prefix="/reflections", tags=["reflections"])
