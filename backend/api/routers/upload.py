import os
import uuid
import shutil
from fastapi import APIRouter, UploadFile, File, HTTPException
from models.schemas import UploadResponse
from services.document_processor import extract_text_with_lines
from detectors.regex_detector import detect_sensitive_data
from services.risk_engine import calculate_risk_score
from ai.rag_service import index_document

router = APIRouter()

UPLOAD_DIR = os.getenv("UPLOAD_DIR", "./uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/", response_model=UploadResponse)
async def upload_document(file: UploadFile = File(...)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file uploaded")
        
    ext = file.filename.split('.')[-1].lower()
    if ext not in ['pdf', 'csv', 'txt']:
        raise HTTPException(status_code=400, detail="Unsupported file format. Use PDF, CSV, or TXT.")
        
    document_id = str(uuid.uuid4())
    file_path = os.path.join(UPLOAD_DIR, f"{document_id}.{ext}")
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    # 1. Extract text with lines
    lines = extract_text_with_lines(file_path, ext)
    if not lines:
        raise HTTPException(status_code=500, detail="Failed to extract text from document.")
        
    # 2. Detect sensitive data
    detections = detect_sensitive_data(lines)
    
    # 3. Calculate Risk
    risk = calculate_risk_score(detections)
    
    # 4. Index in Vector Store for QA and AI summary (Async would be better but keeping simple)
    index_document(document_id, lines)
    
    # Calculate length for stats
    total_length = sum(len(text) for _, text in lines)
    
    return UploadResponse(
        filename=document_id,  # return the generated ID so frontend can use it
        extracted_text_length=total_length,
        detections=detections,
        risk_assessment=risk
    )
