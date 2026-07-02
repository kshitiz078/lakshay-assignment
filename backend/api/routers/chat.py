from fastapi import APIRouter, HTTPException
from models.schemas import ChatRequest, ChatResponse
from ai.rag_service import ask_question

router = APIRouter()

@router.post("/", response_model=ChatResponse)
async def chat_with_document(request: ChatRequest):
    if not request.document_id or not request.question:
        raise HTTPException(status_code=400, detail="Missing document_id or question")
        
    answer, sources = ask_question(request.document_id, request.question)
    
    return ChatResponse(
        answer=answer,
        sources=sources
    )
