# HumanOS 🧠

**The AI-Native Operating System for Human Potential.**

HumanOS is a localized, intelligence-first execution environment designed to continuously align your daily actions with your long-term goals. Instead of a traditional task manager that relies on manual input and organizing, HumanOS leverages an advanced AI inference engine to actively plan, prioritize, and course-correct your trajectory based on your daily reflections and reality gaps.

---

## 🏗️ Architecture & Tech Stack

HumanOS is built entirely for local, private execution, ensuring your personal data and thoughts never leave your machine.

*   **Frontend UI:** React, Vite, TypeScript, TailwindCSS
    *   *Aesthetics:* Cinematic Utility (Deep space themes, glassmorphism, glowing micro-animations).
*   **Backend API:** FastAPI (Python)
*   **Relational Storage:** SQLite (for structured goals, tasks, and system state)
*   **Vector Memory Layer:** ChromaDB (for semantic RAG embeddings of reflections and archives)
*   **AI Engine:** Local Ollama running **Gemma 4**

---

## 🤖 Deep Dive: Gemma 4 Integration

HumanOS treats the LLM not as a chatbot, but as the core logical processor of the operating system. We utilize **Gemma 4** (via Ollama) as our central reasoning engine.

Here are the specific, advanced features of Gemma 4 that power the OS:

### 1. Guaranteed Structured Outputs (JSON Mode)
Gemma 4 is integrated using strict JSON schema enforcement via Ollama's `format: "json"` chat API. Every engine in the backend (Planner, Gap Analysis, Next Action) forces Gemma 4 to respond in deterministic, parseable JSON. 
*   *Why this matters:* It allows the React frontend to reliably render UI components (like the Priority Cards and Gap Analysis charts) without fragile regex parsing of raw text.

### 2. Multi-Persona System Prompts
We use Gemma 4's strong system prompt obedience to instantiate different sub-agents:
*   **Nexus Intelligence:** Evaluates active tasks and determines the absolute highest leverage action for the day.
*   **Life Planner:** Takes a monolithic goal and breaks it down into a phased, sequential dependency graph of tasks.
*   **Gap Analyzer:** Compares a user's current raw skills against the state required to achieve a goal.

### 3. Forced Chain-of-Thought (CoT) Reasoning
Gemma 4's capabilities are maximized by forcing it to "think" before acting. Every API schema requires Gemma 4 to output a `reasoning` string *before* outputting its final decision.
*   *Example:* When determining the Next Best Action, Gemma 4 must first articulate *why* one task has higher leverage than another before returning the `selected_task_id`. This drastically reduces hallucinations and improves strategic decision-making.

### 4. Retrieval-Augmented Generation (RAG) Context Window
HumanOS features a "Neural Link" memory layer backed by ChromaDB. When Gemma 4 is asked to prioritize your day, the backend first performs a semantic search of your past daily reflections. These retrieved memories are injected directly into Gemma 4's context window, allowing the model to understand your recent blockers, past momentum, and personal velocity before making a recommendation.

---

## 🚀 Getting Started

### Prerequisites
1.  **Node.js & npm**
2.  **Python 3.10+**
3.  **Ollama** (Ensure Ollama is installed and running `gemma4` or an equivalent model locally).

### Quick Start (Windows)
We have provided a unified startup script to launch both the FastAPI backend and the React frontend simultaneously.

1.  Open your terminal in the root `humanos` directory.
2.  Execute the boot script:
    ```cmd
    run.bat
    ```
3.  Two terminal windows will open:
    *   **Backend:** Running on `http://localhost:8000`
    *   **Frontend:** Running on `http://localhost:5173`
4.  Navigate to `http://localhost:5173` in your browser.

---

## 🧭 User Workflow

1.  **Initialize (Settings):** Define your primary goal and upload your current skills. Gemma 4 will calculate your "Reality Gap".
2.  **Compute (Planner):** Trigger the Life Planner to generate a dependency-mapped task roadmap.
3.  **Execute (Dashboard):** Open the Mission Control dashboard daily. Let the Strategic Advisor analyze your tasks and tell you exactly what to focus on.
4.  **Reflect (Neural Link):** Log your daily accomplishments and blockers. This feeds the ChromaDB vector engine to make tomorrow's planning smarter.
