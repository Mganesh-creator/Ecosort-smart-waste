# EcoSort AI – Smart Waste Segregation Assistant

AI-powered web app that classifies waste from a photo, gives disposal/recycling guidance,
answers sustainability questions via a RAG chatbot, and tracks your activity on a dashboard.

Built for the **IBM SkillsBuild AI for Sustainability Internship**.
Aligned with **SDG 12** (Responsible Consumption & Production) and **SDG 13** (Climate Action).

---

## Project structure

```
ecosort-ai/
├── backend/     Node.js + Express API, MongoDB models, AI/RAG services
└── frontend/    React + Vite + Tailwind UI
```

## Quick start

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env       # fill in MONGO_URI, JWT_SECRET, HF_API_TOKEN
npm run seed:vectorstore   # builds the chatbot's knowledge base (one-time)
npm run dev                # http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev                # http://localhost:5173
```

The frontend's `.env` already points at `http://localhost:5000/api/v1` — change
`VITE_API_URL` if your backend runs elsewhere.

## Required environment variables (backend/.env)

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Any long random string |
| `HF_API_TOKEN` | Free token from https://huggingface.co/settings/tokens |
| `HF_IMAGE_MODEL` | A Hugging Face image-classification model id |
| `HF_LLM_MODEL` | A Hugging Face text-generation model id (chatbot) |
| `HF_EMBEDDING_MODEL` | Embedding model for the RAG vector store |
| `LLM_PROVIDER` | `huggingface` (default) or `watsonx` |

## Tech stack

- **Frontend:** React, Vite, Tailwind CSS, React Router, Recharts
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT auth
- **AI:** Hugging Face Inference API (image classification + LLM), LangChain, HNSWLib (local vector store for RAG)
- **Deployment:** Vercel (frontend) + Render (backend)

## Verified working

Both `backend` and `frontend` have been installed and built/booted in a clean
environment as part of producing this project — not just written, but run.
See the chat for the specific issues found and fixed during that process.
