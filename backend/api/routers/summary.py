from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List
import os
from models.schemas import DetectionItem, RiskScore, SummaryResponse
from services.document_processor import extract_text_with_lines
from ai.summary_service import generate_compliance_summary

router = APIRouter()

class SummaryRequest(BaseModel):
    document_id: str
    detections: List[DetectionItem]
    risk_assessment: RiskScore

UPLOAD_DIR = os.getenv("UPLOAD_DIR", "./uploads")

@router.post("/", response_model=SummaryResponse)
async def get_summary(request: SummaryRequest):
    # Find the document
    file_path = None
    file_type = None
    for ext in ['pdf', 'csv', 'txt']:
        potential_path = os.path.join(UPLOAD_DIR, f"{request.document_id}.{ext}")
        if os.path.exists(potential_path):
            file_path = potential_path
            file_type = ext
            break
            
    if not file_path:
        raise HTTPException(status_code=404, detail="Document not found on server.")
        
    lines = extract_text_with_lines(file_path, file_type)
    document_text = "\n".join([text for _, text in lines])
    
    summary = generate_compliance_summary(document_text, request.detections, request.risk_assessment)
    return summary
