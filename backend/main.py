import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from api.routers import upload, chat, summary

# Load environment variables
load_dotenv()

app = FastAPI(
    title="Sensitive Data Detection & Compliance Assistant API",
    description="API for document upload, sensitive data detection, risk scoring, and RAG QA.",
    version="1.0.0"
)

# CORS configuration
origins = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(upload.router, prefix="/api/v1/upload", tags=["Upload"])
app.include_router(chat.router, prefix="/api/v1/chat", tags=["Chat"])
app.include_router(summary.router, prefix="/api/v1/summary", tags=["Summary"])

@app.get("/health")
def health_check():
    return {"status": "ok", "message": "API is running securely."}
