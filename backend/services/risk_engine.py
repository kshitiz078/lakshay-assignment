from typing import List
from models.schemas import DetectionItem, RiskScore

RISK_WEIGHTS = {
    "Email": 1,
    "Phone Number": 1,
    "PAN Number": 3,
    "Aadhaar Number": 4,
    "Credit Card Number": 5,
    "Password": 5,
    "API Key": 5,
    "Confidential Business Information": 4,
    "IFSC Code": 1,
    "Bank Account Number": 3,
    "Employee ID": 1
}

def calculate_risk_score(detections: List[DetectionItem]) -> RiskScore:
    """
    Calculates the overall risk score based on detected items.
    """
    total_score = 0
    
    for item in detections:
        weight = RISK_WEIGHTS.get(item.category, 1)
        total_score += weight
        
    classification = "Low Risk"
    if total_score >= 16:
        classification = "High Risk"
    elif total_score >= 6:
        classification = "Medium Risk"
        
    return RiskScore(
        score=total_score,
        classification=classification
    )
