# Project Document

# Project Name

CancerBot AI

---

# What We Built

CancerBot AI is an advanced AI-powered oncology assistant designed to provide intelligent medical information support using Retrieval-Augmented Generation (RAG), hybrid retrieval, conversational memory, and responsive AI interfaces.

The system combines:

- Retrieval-Augmented Generation (RAG)
- Adaptive RAG
- Corrective RAG
- Hybrid Retrieval
- Conversational AI
- Streaming-style AI responses
- Oncology-focused knowledge retrieval
- Modern responsive dashboard UI

into a unified intelligent oncology support platform.

---

# Vision

The vision of CancerBot AI is to create a futuristic oncology-focused AI assistant capable of delivering contextual, intelligent, and safe medical information support using modern AI workflows and retrieval systems.

The project also serves as:

- an educational AI system
- a research-oriented healthcare AI prototype
- a modern full-stack GenAI implementation

---

# Target Users

- Medical students
- Healthcare researchers
- Oncology learners
- AI researchers
- Educational institutions
- Patients seeking general educational information
- Developers learning GenAI systems

---

# Core Problems Solved

1. Difficulty accessing organized oncology information
2. Non-contextual chatbot responses
3. Hallucinated medical AI answers
4. Poor medical chatbot user experience
5. Lack of interactive oncology learning systems
6. Limited AI-powered educational healthcare assistants
7. Complex medical information retrieval

---

# Key Features

## AI Features

- Intelligent oncology chatbot
- Adaptive RAG workflow
- Corrective RAG pipeline
- Hybrid retrieval system
- Conversational memory
- Semantic medical search
- Streaming-style responses
- Markdown AI responses
- Dynamic AI routing

---

## Frontend Features

- Futuristic neon UI
- Glassmorphism dashboard
- Responsive design
- Mobile drawer sidebar
- Interactive oncology cards
- Dynamic content panels
- Typing animation effect
- Sidebar instant search
- Animated hover effects
- AI dashboard experience

---

## Oncology Features

- Symptoms exploration
- Cancer types information
- Treatment explanations
- Latest oncology research
- Emergency warning system
- Medical disclaimer support

---

# Technical Architecture

## Frontend Layer

Technologies:

- HTML5
- CSS3
- Vanilla JavaScript

Responsibilities:

- Dynamic UI rendering
- User interaction
- Markdown rendering
- Responsive dashboard behavior
- Mobile navigation
- Typing animations

---

## Backend Layer

Technology:

- FastAPI

Responsibilities:

- API endpoints
- Query processing
- Retrieval orchestration
- AI response handling
- Guardrail execution

---

## AI Layer

Technologies:

- LangChain
- LangGraph
- HuggingFace Embeddings

Responsibilities:

- Adaptive RAG
- Corrective RAG
- Retrieval routing
- Memory handling
- Agentic workflows

---

## Retrieval Layer

Technologies:

- FAISS Vector Database
- BM25 Retrieval
- Semantic Search

Purpose:

Retrieve relevant oncology information from uploaded medical PDFs.

---

# Workflow Overview

```text
User Query
     ↓
Frontend Dashboard
     ↓
FastAPI Backend
     ↓
Guardrails Validation
     ↓
LangGraph Router
     ↓
Hybrid Retrieval
     ↓
LLM Generation
     ↓
Markdown Formatting
     ↓
Streaming Response
```

---

# Key Product Decisions

## Why RAG?

RAG enables CancerBot AI to answer using oncology-specific documents instead of relying only on the LLM.

This reduces hallucinations and improves contextual relevance.

---

## Why Adaptive RAG?

Adaptive RAG allows the system to dynamically determine whether internal retrieval is sufficient or additional retrieval logic is required.

---

## Why Corrective RAG?

Corrective RAG improves:

- retrieval quality
- contextual grounding
- response reliability

by refining low-quality retrieved results.

---

## Why Hybrid Retrieval?

Combining vector search and keyword retrieval improves:

- semantic understanding
- keyword matching
- retrieval accuracy

---

## Why LangGraph?

LangGraph enables advanced AI routing between:

- retrieval workflows
- conversational workflows
- correction workflows
- response generation pipelines

---

## Why FastAPI?

FastAPI provides:

- fast backend development
- lightweight APIs
- async request handling
- frontend integration simplicity

---

# Guardrails & Safety

CancerBot AI includes multiple safety systems.

## Implemented Guardrails

- Hallucination Guard
- Injection Guard
- Escalation Guard
- Medical Disclaimer System
- Safe Response Generation

---

# UI/UX Design Philosophy

The frontend was designed to feel:

- futuristic
- modern
- cinematic
- AI-native
- responsive
- interactive

Inspired by:

- OpenAI
- Perplexity
- modern SaaS dashboards
- AI startup interfaces

---

# Responsive Design

Supported Devices:

| Device | Support |
|---|---|
| Desktop | ✅ |
| Tablet | ✅ |
| Mobile | ✅ |

Features:

- Responsive grids
- Mobile drawer sidebar
- Flexible layouts
- Dynamic scaling

---

# Scope

## Included

- Oncology AI assistant
- RAG pipeline
- Hybrid retrieval
- Conversational memory
- Dynamic frontend
- Markdown rendering
- Typing animation
- Responsive dashboard
- FAISS vector search

---

## Not Included

- Real medical diagnosis
- Authentication system
- Production deployment pipeline
- Cloud infrastructure
- Persistent database
- Real-time doctor integration
- Payment systems

---

# Tradeoffs

We prioritized:

- faster development
- modern UI/UX
- AI experimentation
- educational value
- responsive experience
- modular architecture

instead of:

- enterprise scalability
- production infrastructure
- advanced cloud orchestration
- complex backend systems

---

# Current Limitations

Current limitations include:

- local vector storage only
- no user authentication
- no production deployment
- limited dataset size
- no persistent chat history
- no medical image processing

---

# Future Improvements

## AI Enhancements

- Multi-agent workflows
- GPT-4 integration
- Real-time streaming models
- Better retrieval optimization

---

## Frontend Enhancements

- Framer Motion animations
- 3D UI elements
- Voice assistant
- Dark/light themes
- Chat history sidebar

---

## Medical Enhancements

- OCR report analysis
- Medical image interpretation
- Drug interaction analysis
- Doctor recommendation system
- Clinical research integration

---

## Backend Enhancements

- PostgreSQL integration
- Redis caching
- Authentication system
- Cloud deployment
- API rate limiting

---

# Performance Optimization

Implemented optimizations:

- FAISS indexing
- semantic chunk retrieval
- lightweight frontend architecture
- responsive rendering
- optimized retrieval flow

---

# Technologies Used

| Technology | Purpose |
|---|---|
| LangChain | LLM orchestration |
| LangGraph | Workflow routing |
| FastAPI | Backend API |
| FAISS | Vector storage |
| HuggingFace | Embeddings |
| HTML/CSS/JS | Frontend |
| Python | Backend logic |

---

# Product Outcome

CancerBot AI demonstrates:

- modern GenAI engineering
- advanced RAG systems
- responsive AI dashboards
- AI safety integration
- healthcare-focused retrieval systems

The project serves as a strong foundation for future AI-powered healthcare assistants.

---

# Medical Disclaimer

CancerBot AI provides informational and educational support only.

It is NOT intended to replace:

- professional medical advice
- diagnosis
- treatment

Always consult qualified healthcare professionals for medical concerns.

---

# Developed By

Lagnadeep Samal

---

# License

MIT License