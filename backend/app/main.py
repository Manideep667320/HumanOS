from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel

from app.db.session import engine, get_db
from app.db.base_class import Base
# Import models to ensure they are registered with SQLAlchemy metadata
import app.models 
from app.services.ai.ollama_client import OllamaClient

from app.api.api import api_router

# Create database tables
Base.metadata.create_all(bind=engine)

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="HumanOS API", description="AI-native operating system API", version="1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

app.include_router(api_router, prefix="/api")

@app.get("/")
def read_root():
    return {"message": "Welcome to HumanOS API"}

class PromptRequest(BaseModel):
    prompt: str

@app.post("/test-ai")
async def test_ai(request: PromptRequest):
    client = OllamaClient()
    response = await client.generate(request.prompt)
    return {"response": response}
