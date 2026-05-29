import json
from sqlalchemy.orm import Session
from app.models.goal import Goal
from app.models.task import Task
from app.services.ai.ollama_client import OllamaClient

class LifePlanner:
    def __init__(self, db: Session):
        self.db = db
        self.ai_client = OllamaClient()

    async def generate_roadmap(self, goal_id: int) -> list[Task]:
        goal = self.db.query(Goal).filter(Goal.id == goal_id).first()
        if not goal:
            raise ValueError(f"Goal with id {goal_id} not found")

        system_prompt = """You are the HumanOS AI Life Planner, a strict, analytical execution engine. 
Your job is to deeply analyze the user's goal and decompose it into 3 to 5 highly actionable, granular tasks.
You must return your response in strictly valid JSON format.
You must first output your 'reasoning' detailing how you approached breaking down the goal.
Then, output a list of 'tasks'. Each task must have a 'title', a short 'description', and a 'leverage_score' (1-100) indicating how critical it is to the goal.

JSON Schema:
{
    "reasoning": "Step-by-step thinking process here...",
    "tasks": [
        {
            "title": "Task title",
            "description": "Task description",
            "leverage_score": 85
        }
    ]
}"""

        user_prompt = f"Goal Title: {goal.title}\nGoal Description: {goal.description}\n\nPlease generate the tasks for this goal."
        
        response_text = await self.ai_client.chat(
            system_prompt=system_prompt, 
            user_prompt=user_prompt, 
            require_json=True,
            temperature=0.5
        )
        
        try:
            data = json.loads(response_text)
            tasks_data = data.get("tasks", [])
        except json.JSONDecodeError:
            raise ValueError("Failed to parse AI JSON response. Raw response: " + response_text)

        created_tasks = []
        for t_data in tasks_data:
            new_task = Task(
                goal_id=goal.id,
                title=t_data.get("title"),
                description=t_data.get("description"),
                leverage_score=t_data.get("leverage_score", 50)
            )
            self.db.add(new_task)
            created_tasks.append(new_task)
        
        self.db.commit()
        
        for t in created_tasks:
            self.db.refresh(t)
            
        return created_tasks
