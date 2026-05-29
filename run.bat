@echo off
title HumanOS Start Script
echo ===================================================
echo Booting HumanOS Core...
echo ===================================================
echo.

echo [1/2] Starting FastAPI Backend Engine...
start "HumanOS Backend" cmd /k "cd backend && call venv\Scripts\activate && uvicorn app.main:app --reload --host 127.0.0.1 --port 8000"

echo [2/2] Starting React Frontend...
start "HumanOS Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ===================================================
echo HumanOS Initialization Complete!
echo Backend API: http://localhost:8000/docs
echo Frontend UI: http://localhost:5173
echo Ensure Ollama is running in the background.
echo ===================================================
