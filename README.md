# 🧬 CancerBot AI

An advanced futuristic Oncology AI Assistant built using:

- LangChain
- LangGraph
- FAISS Vector Database
- HuggingFace Embeddings
- FastAPI
- Adaptive RAG
- Corrective RAG
- Conversational Memory
- Medical Guardrails
- Responsive Modern Frontend

---

# 📸 Frontend Preview

## 🏠 Home Dashboard

![CancerBot Home](frontend/assets/home.png)

---
## 💬 Chat Interface

![CancerBot Chat](frontend/assets/chat.png)

---

# 🚀 Features

## ✅ AI Powered Oncology Assistant

CancerBot helps users explore:

- Cancer Symptoms
- Cancer Types
- Treatments
- Research
- Emergency Warnings
- AI Oncology Insights

---

# ✨ Advanced Features

## 🧠 Adaptive RAG

Retrieves context-aware oncology information dynamically.

---

## 🔍 Hybrid Retrieval

Combines:

- Vector Search
- Web Search
- Memory Retrieval

for accurate responses.

---

## 🛡 Medical Guardrails

Protects against:

- hallucinations
- unsafe medical outputs
- prompt injection

---

## 💬 Conversational Memory

Remembers previous conversation context.

---

## 🌐 Responsive Modern UI

- Fully responsive
- Mobile drawer sidebar
- Dynamic panels
- Glassmorphism design
- Futuristic neon UI
- Interactive cards

---

# 📁 Project Structure

```bash
CANCER_BOT/
│
├── data/
│   ├── Skin-Cancer.pdf
│   ├── Tumor_Blood_Vessels.pdf
│   ├── understanding-liver-cancer.pdf
│
├── frontend/
│   ├── assets/
│   │   └── home-preview.png
│   │
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── graph/
│   ├── rag_graph.py
│
├── guardrails/
│   ├── hallucination_guard.py
│   ├── escalation_guard.py
│   ├── injection_guard.py
│
├── tools/
│   ├── calculator_tool.py
│   ├── duckduckgo_tool.py
│
├── utils/
│   ├── embeddings.py
│   ├── llm.py
│   ├── pdf_loader.py
│
├── memory/
│   ├── conversation_memory.py
│
├── backend_api.py
├── main.py
├── requirements.txt
└── README.md
```

---

# ⚙️ Installation

## 1️⃣ Clone Project

```bash
git clone https://github.com/Lagnadeep-samal/cancer_Bot_updated.git
```

---

## 2️⃣ Open Project

```bash
cd cancer_bot
```

---

## 3️⃣ Create Virtual Environment

```bash
python -m venv .venv
```

---

## 4️⃣ Activate Virtual Environment

### Windows

```bash
.venv\Scripts\activate
```

### Linux / Mac

```bash
source .venv/bin/activate
```

---

## 5️⃣ Install Dependencies

```bash
pip install -r requirements.txt
```

---

# 🧠 Build Vector Database

Run:

```bash
python main.py
```

This will:

- Load PDFs
- Generate embeddings
- Create FAISS vector database

---

# 🚀 Start Backend Server

Run:

```bash
uvicorn backend_api:app --reload
```

Server starts at:

```bash
http://127.0.0.1:8000
```

---

# 🌐 Run Frontend

Open:

```bash
frontend/index.html
```

in browser.

---

# 💬 Example Questions

Ask:

- What are symptoms of lung cancer?
- Explain chemotherapy
- What is immunotherapy?
- Explain liver cancer
- What causes blood in stool?
- Latest research in oncology

---

# 🎨 Frontend Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Responsive Grid Layout
- Glassmorphism UI
- Neon Glow Effects

---

# 🛡 Safety Features

CancerBot includes:

- Prompt Injection Detection
- Hallucination Guard
- Emergency Escalation
- Medical Disclaimer
- Safe Response Generation

---

# 📱 Responsive Design

Supports:

- Desktop
- Tablet
- Mobile
- Collapsible Sidebar
- Mobile Drawer Navigation

---

# 🔮 Future Improvements

Planned upgrades:

- Voice Assistant
- AI Streaming Responses
- Authentication System
- Chat History
- Dark/Light Themes
- OCR Medical Reports
- Medical Image Analysis
- Doctor Recommendation System
- Real-time Research Feed
- Multi-language Support

---

# 👨‍💻 Developed By

Lagnadeep Samal

---

# ⚠ Disclaimer

This AI assistant provides informational and educational support only.

It is NOT a replacement for professional medical advice, diagnosis, or treatment.

Always consult qualified healthcare professionals for medical concerns.

---

# ⭐ Tech Stack

| Technology | Usage |
|---|---|
| LangChain | LLM Orchestration |
| LangGraph | Agent Workflow |
| FAISS | Vector Storage |
| FastAPI | Backend API |
| HuggingFace | Embeddings |
| JavaScript | Frontend Logic |
| CSS | UI Styling |

---

# 📜 License

MIT License