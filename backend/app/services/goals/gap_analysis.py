import json
from sqlalchemy.orm import Session
from app.models.goal import Goal
from app.services.ai.ollama_client import OllamaClient
from app.services.memory.vector_store import MemoryStore
from app.schemas.analysis import ProfileSubmit, GapReport

class GapAnalyzer:
    def __init__(self, db: Session):
        self.db = db
        self.ai_client = OllamaClient()
        self.memory_store = MemoryStore()

    async def analyze_gap(self, profile: ProfileSubmit) -> GapReport:
        goal = self.db.query(Goal).filter(Goal.id == profile.goal_id).first()
        if not goal:
            raise ValueError("Goal not found")

        # Fetch relevant context from memory
        memory_results = self.memory_store.search_memory(f"Skills for {goal.title}", n_results=3)
        context = " ".join([m["text"] for m in memory_results])

        system_prompt = """You are the HumanOS Reality Gap Evaluator, an expert career and life coach engine.
Your job is to objectively analyze the delta between a user's current profile and their stated goal.
You must return your response in strictly valid JSON format.
First, output your 'evaluation_reasoning' to explain what the goal requires vs what the user currently has.
Then, provide a 'gap_score' from 0 to 100 (100 means completely missing requirements, 0 means fully ready).
List the exact 'missing_skills' as an array of strings.
Finally, provide concise 'recommendations'.

JSON Schema:
{
    "evaluation_reasoning": "Detailed analysis...",
    "gap_score": 75,
    "missing_skills": ["Skill A", "Skill B"],
    "recommendations": "Short advice text"
}"""

        user_prompt = f"""Goal: {goal.title} - {goal.description}

User Profile:
Skills: {", ".join(profile.current_skills)}
Experience: {profile.experience_summary}

Additional Context from Memory:
{context}"""

        response_text = await self.ai_client.chat(
            system_prompt=system_prompt,
            user_prompt=user_prompt,
            require_json=True,
            temperature=0.3
        )

        try:
            analysis_data = json.loads(response_text)
        except json.JSONDecodeError:
            raise ValueError("Failed to parse AI JSON response. Raw response: " + response_text)

        return GapReport(
            goal_id=goal.id,
            gap_score=analysis_data.get("gap_score", 50),
            missing_skills=analysis_data.get("missing_skills", []),
            recommendations=analysis_data.get("recommendations", "")
        )
