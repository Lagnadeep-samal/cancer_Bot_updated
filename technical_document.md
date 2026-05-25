# Technical Documentation

# 🧬 CancerBot AI — Technical Documentation

---

# 1. Project Overview

CancerBot AI is an advanced oncology-focused AI assistant that combines:

- Retrieval-Augmented Generation (RAG)
- Hybrid Retrieval
- Conversational Memory
- Medical Guardrails
- Modern Responsive Frontend
- LangGraph Agentic Workflows

The system is designed to provide intelligent oncology-related responses using local medical documents and adaptive AI retrieval techniques.

---

# 2. System Architecture

## Frontend Layer

Technologies Used:

- HTML5
- CSS3
- Vanilla JavaScript

Frontend Features:

- Responsive Dashboard UI
- Mobile Drawer Sidebar
- Dynamic Panels
- Markdown Rendering
- Typing Animation
- Sidebar Search
- Interactive Oncology Cards
- Glassmorphism + Futuristic UI

---

## Backend Layer

Framework:

- FastAPI

Responsibilities:

- API handling
- Query processing
- LLM interaction
- Retrieval orchestration
- Response generation

---

## AI Layer

Technologies:

- LangChain
- LangGraph
- HuggingFace Embeddings

Responsibilities:

- Adaptive RAG
- Corrective RAG
- Query Routing
- Agent Workflows
- Memory Integration

---

## Retrieval Layer

Components:

- FAISS Vector Store
- Hybrid Retrieval
- Semantic Search

Purpose:

Retrieve relevant oncology knowledge from uploaded medical PDFs.

---

# 3. Workflow Pipeline

```text
User Query
     ↓
Frontend Interface
     ↓
FastAPI Backend
     ↓
Guardrail Validation
     ↓
LangGraph Router
     ↓
Hybrid Retrieval / Web Search
     ↓
LLM Response Generation
     ↓
Markdown Formatting
     ↓
Streaming Response to Frontend
```

---

# 4. Frontend Design

## UI Components

### Sidebar

Contains:

- Symptoms Checker
- Cancer Types
- Treatments
- Latest Research
- Emergency Warning
- AI Features
- Medical Disclaimer

---

### Search System

Features:

- Sidebar instant search
- Enter-key support
- Dynamic query injection

---

### Chat Interface

Features:

- User/Bot chat bubbles
- Markdown rendering
- Typing animation
- Responsive layout
- Neon futuristic design

---

# 5. Responsive Design

The frontend supports:

| Device | Support |
|---|---|
| Desktop | ✅ |
| Tablet | ✅ |
| Mobile | ✅ |

Implemented using:

- CSS Grid
- Flexbox
- Media Queries
- Mobile Drawer Sidebar

---

# 6. AI Components

## Adaptive RAG

Determines whether:

- internal retrieval is sufficient
OR
- external web augmentation is required

---

## Corrective RAG

Improves retrieval quality by:

- refining context
- improving retrieved chunks
- reducing hallucinations

---

## Conversational Memory

Maintains:

- previous interactions
- contextual continuity
- conversation summaries

---

# 7. Guardrails

Implemented Guardrails:

| Guardrail | Purpose |
|---|---|
| Hallucination Guard | Detects unsupported outputs |
| Injection Guard | Prevents prompt injection |
| Escalation Guard | Handles emergency medical cases |
| Toxicity Guard | Filters unsafe responses |
| PII Guard | Prevents sensitive leakage |

---

# 8. Embedding System

Embedding Model:

```text
BAAI/bge-small-en-v1.5
```

Purpose:

Convert medical documents into vector embeddings.

---

# 9. Vector Database

Technology:

```text
FAISS
```

Purpose:

- semantic similarity search
- fast retrieval
- local vector indexing

Generated Files:

```text
index.faiss
index.pkl
```

---

# 10. PDF Processing Pipeline

Workflow:

```text
Medical PDFs
    ↓
PyPDFDirectoryLoader
    ↓
Text Chunking
    ↓
Embedding Generation
    ↓
FAISS Index Storage
```

---

# 11. Backend API Endpoints

## POST /chat

Purpose:

Processes user oncology queries.

Input:

```json
{
  "question": "What are symptoms of lung cancer?"
}
```

Output:

```json
{
  "answer": "Generated oncology response"
}
```

---

# 12. Markdown Rendering

Frontend uses:

```html
marked.js
```

Purpose:

- render headings
- bullet points
- formatted AI responses

---

# 13. Typing Animation

Implemented using:

- async JavaScript
- typewriter effect
- incremental rendering

Purpose:

Create realistic AI streaming experience.

---

# 14. Current Features

## Implemented

- Adaptive RAG
- Corrective RAG
- Hybrid Retrieval
- Conversational Memory
- Dynamic Dashboard
- Mobile Responsive UI
- Markdown Rendering
- Sidebar Search
- Interactive Panels
- Typing Animation
- FAISS Retrieval

---

# 15. Limitations

Current limitations include:

- Local FAISS database only
- No cloud deployment
- No authentication system
- No persistent database
- No production monitoring
- Limited scalability

---

# 16. Future Improvements

Planned Upgrades:

## AI Enhancements

- GPT-4 integration
- Multi-agent workflows
- Real-time streaming LLMs

---

## Frontend Enhancements

- Framer Motion animations
- 3D UI elements
- Voice assistant
- Dark/light themes

---

## Backend Enhancements

- PostgreSQL integration
- Redis caching
- JWT authentication
- User accounts
- Chat history persistence

---

## Medical Features

- OCR medical report analysis
- Medical image diagnosis
- Drug interaction checker
- Doctor recommendation system

---

# 17. Security Considerations

Implemented:

- Input validation
- Prompt filtering
- Medical disclaimer
- Error handling

Planned:

- Rate limiting
- JWT authentication
- HTTPS deployment
- API throttling

---

# 18. Performance Optimization

Optimizations used:

- Local vector indexing
- Efficient retrieval
- Lightweight frontend
- Chunked embeddings

---

# 19. Technologies Used

| Technology | Purpose |
|---|---|
| LangChain | LLM orchestration |
| LangGraph | Agent workflows |
| FastAPI | Backend API |
| FAISS | Vector retrieval |
| HuggingFace | Embeddings |
| HTML/CSS/JS | Frontend |
| Python | Backend logic |

---

# 20. Conclusion

CancerBot AI demonstrates an advanced implementation of:

- Agentic RAG Systems
- Oncology-focused AI Retrieval
- Modern Frontend Engineering
- AI Safety Guardrails
- Responsive Medical Dashboard Design

The project serves as both:

- an educational AI system
AND
- a scalable foundation for future medical AI assistants.

---

# ⚠ Medical Disclaimer

CancerBot AI provides informational support only.

It is NOT intended to replace:

- professional medical advice
- diagnosis
- treatment

Users should always consult licensed healthcare professionals.

---

# 👨‍💻 Developed By

Lagnadeep Samal

---

# 📜 License

MIT License