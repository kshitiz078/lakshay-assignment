# Sensitive Data Detection & Compliance Assistant

An AI-powered web application that allows users to upload documents, detect sensitive information, classify security risks, generate AI-powered compliance summaries, and ask questions about the uploaded documents via a RAG-powered chatbot.

## Features

- **Document Processing**: Supports PDF, TXT, and CSV file uploads.
- **Sensitive Data Detection**: Uses a hybrid approach of RegEx and heuristic rules to find patterns such as Aadhaar, PAN, Emails, Phone numbers, API keys, Passwords, etc.
- **Configurable Risk Scoring**: Classifies document risk into Low, Medium, and High based on the weighted sum of detected items.
- **AI Compliance Summary**: Automatically generates a professional Executive Summary, Compliance Observations, Security Findings, and Remediation Steps using OpenAI's `gpt-4o`.
- **RAG-based Document Chat**: Index document contents into a ChromaDB vector store, enabling context-aware Q&A using LangChain.
- **Modern Dashboard**: A highly responsive, premium UI built with React, Vite, and Tailwind CSS.

## Architecture

```mermaid
graph TD
    User([User]) --> |Uploads PDF/CSV/TXT| Frontend
    Frontend[React + Vite App] <--> |REST API| Backend[FastAPI Server]
    
    Backend --> |Extracts Text| DocProcessor[Document Processor]
    DocProcessor --> |Lines of Text| Detector[Regex & AI Detector]
    Detector --> |Detections| RiskEngine[Risk Engine]
    
    DocProcessor --> |Document Text| RAG[LangChain RAG]
    RAG <--> |Embeddings| ChromaDB[(Chroma DB)]
    RAG <--> |Prompt| OpenAI[OpenAI API]
    
    Backend --> |Summary Request| AI_Summary[AI Summary Service]
    AI_Summary <--> |JSON format| OpenAI
    
    Backend --> |Response| Frontend
```

## Setup & Installation

### Prerequisites
- Python 3.9+
- Node.js 18+
- Docker (optional)

### Environment Variables
Copy `.env.example` to `.env` in the root folder and populate the variables:
```
OPENAI_API_KEY=your_openai_api_key_here
CHROMA_DB_PATH=./chroma_db
UPLOAD_DIR=./uploads
CORS_ORIGINS=http://localhost:5173
```

### Running Locally (Without Docker)

#### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Running with Docker Compose
```bash
docker-compose up --build
```
Access the application at `http://localhost:5173`.

## Methodology

### Sensitive Data Detection
- **RegEx Approach**: High-confidence detection using standard patterns for explicit items like PAN, Aadhaar, Credit Cards, and Emails. Heuristics are used to reduce false positives (e.g. checking string length).
- **AI Validation (Future Scope)**: Using LLMs to detect nuanced fields such as "Confidential Business Information" through zero-shot classification.

### Risk Scoring
Risk is calculated as the sum of weighted severities:
- `Email/Phone`: +1
- `PAN/Aadhaar`: +3 / +4
- `API Key/Password/Credit Card`: +5
**Classification thresholds**:
- **0–5**: Low Risk
- **6–15**: Medium Risk
- **16+**: High Risk

## Challenges & Future Improvements
- **Document Redaction**: Masking identified text bounds visually in PDFs.
- **OCR Support**: Incorporating Tesseract to read images or scanned PDFs.
- **Async Processing**: Offloading RAG vectorization to Celery/Redis background workers to handle extremely large documents without blocking the main upload thread.
