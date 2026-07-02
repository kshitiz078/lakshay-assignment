from pydantic import BaseModel
from typing import List, Optional

class DetectionItem(BaseModel):
    value: str
    category: str
    confidence: float
    line_number: Optional[int] = None

class RiskScore(BaseModel):
    score: int
    classification: str

class UploadResponse(BaseModel):
    filename: str
    extracted_text_length: int
    detections: List[DetectionItem]
    risk_assessment: RiskScore

class ChatRequest(BaseModel):
    question: str
    document_id: str

class ChatResponse(BaseModel):
    answer: str
    sources: List[str]

class SummaryResponse(BaseModel):
    executive_summary: str
    compliance_observations: str
    security_findings: str
    possible_regulatory_concerns: str
    potential_business_impact: str
    recommended_remediation_steps: str
    overall_risk_explanation: str
