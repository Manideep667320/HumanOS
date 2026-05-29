from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func
from app.db.base_class import Base

class Reflection(Base):
    id = Column(Integer, primary_key=True, index=True)
    completed_summary = Column(String, nullable=True)
    blocked_summary = Column(String, nullable=True)
    changed_summary = Column(String, nullable=True)
    
    created_at = Column(DateTime, server_default=func.now())
