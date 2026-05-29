from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base_class import Base

class Goal(Base):
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(String, nullable=True)
    status = Column(String, default="active") # active, completed, paused
    
    # Hierarchy
    parent_id = Column(Integer, ForeignKey("goal.id"), nullable=True)
    
    # Timeline
    deadline = Column(DateTime, nullable=True)
    created_at = Column(DateTime, server_default=func.now())
    
    # Relationships
    sub_goals = relationship("Goal", backref="parent", remote_side=[id])
    tasks = relationship("Task", back_populates="goal")
