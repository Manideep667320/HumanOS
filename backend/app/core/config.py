from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "HumanOS"
    SQLALCHEMY_DATABASE_URI: str = "sqlite:///./humanos.db"
    
    # Ollama settings
    OLLAMA_BASE_URL: str = "http://localhost:11434"
    OLLAMA_MODEL: str = "gemma" # Assuming default gemma tag, user can override via .env

    class Config:
        env_file = ".env"

settings = Settings()
