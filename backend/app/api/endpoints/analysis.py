from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.schemas.analysis import ProfileSubmit, GapReport
from app.services.goals.gap_analysis import GapAnalyzer

router = APIRouter()

@router.post("/gap", response_model=GapReport)
async def generate_gap_report(profile: ProfileSubmit, db: Session = Depends(get_db)):
    analyzer = GapAnalyzer(db)
    try:
        report = await analyzer.analyze_gap(profile)
        return report
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

import fitz # PyMuPDF
from fastapi import UploadFile, File
from app.services.ai.ollama_client import OllamaClient

@router.post("/parse-resume")
async def parse_resume(file: UploadFile = File(...)):
    if not file.filename.lower().endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")
    
    try:
        content = await file.read()
        doc = fitz.open(stream=content, filetype="pdf")
        text = ""
        for page in doc:
            text += page.get_text() + "\n"
            
        client = OllamaClient()
        system_prompt = "You are an expert AI assistant helping to build a professional user profile."
        user_prompt = f"Parse the following raw resume text and summarize it into a concise, professional 'Current Reality' profile describing the person's current skills, years of experience, and background. Return ONLY the summarized text in plain text, no pleasantries, no json formatting.\n\nResume Text:\n{text[:15000]}"
        
        ai_response = await client.chat(
            system_prompt=system_prompt,
            user_prompt=user_prompt,
            require_json=False,
            temperature=0.3
        )
        
        if ai_response:
            return {"text": ai_response.strip()}
        else:
            return {"text": f"[AI Summarization Failed - Showing Raw Text]\n\n{text.strip()}"}
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to parse PDF: {str(e)}")
