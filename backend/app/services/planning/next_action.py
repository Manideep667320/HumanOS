import json
from sqlalchemy.orm import Session
from app.models.goal import Goal
from app.models.task import Task
from app.services.ai.ollama_client import OllamaClient
from app.services.memory.vector_store import MemoryStore

class NextActionEngine:
    def __init__(self, db: Session):
        self.db = db
        self.ai_client = OllamaClient()
        self.memory_store = MemoryStore()

    async def get_next_best_action(self, goal_id: int):
        goal = self.db.query(Goal).filter(Goal.id == goal_id).first()
        if not goal:
            raise ValueError("Goal not found")

        tasks = self.db.query(Task).filter(Task.goal_id == goal_id, Task.is_completed == False).all()
        if not tasks:
            return {"message": "No active tasks for this goal."}

        memory_results = self.memory_store.search_memory(f"Progress and blockers for {goal.title}", n_results=2)
        context = " ".join([m["text"] for m in memory_results])

        tasks_list = "\n".join([f"ID {t.id}: {t.title} (Leverage: {t.leverage_score})" for t in tasks])

        system_prompt = """You are the HumanOS Next Best Action Engine, an elite prioritization system.
Your job is to identify the single most impactful task the user must do right now to advance their goal.
You must return your response in strictly valid JSON format.
First, output a 'reasoning' field explaining why this specific task is the bottleneck or highest leverage action.
Then, output the 'task_id' as an integer.

JSON Schema:
{
    "reasoning": "This task unblocks the critical path because...",
    "task_id": 123
}"""

        user_prompt = f"""Ultimate Goal: {goal.title}

Recent Context/Blockers:
{context}

Active Tasks:
{tasks_list}

Select the single task that has the highest leverage."""

        response_text = await self.ai_client.chat(
            system_prompt=system_prompt,
            user_prompt=user_prompt,
            require_json=True,
            temperature=0.2
        )

        try:
            action_data = json.loads(response_text)
        except json.JSONDecodeError:
            raise ValueError("Failed to parse AI JSON response. Raw response: " + response_text)

        task_id = action_data.get("task_id")
        reasoning = action_data.get("reasoning", "")
        
        selected_task = next((t for t in tasks if t.id == task_id), None)
        
        return {
            "task": selected_task,
            "reasoning": reasoning
        }
