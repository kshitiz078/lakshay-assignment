import re
from typing import List, Tuple
from models.schemas import DetectionItem

# Define regex patterns for sensitive data
PATTERNS = {
    "Email": r'[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+',
    "Phone Number": r'(\+?\d{1,3}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}',
    "PAN Number": r'[A-Z]{5}[0-9]{4}[A-Z]{1}',
    "Aadhaar Number": r'\b\d{4}\s?\d{4}\s?\d{4}\b',
    "Credit Card Number": r'\b(?:\d[ -]*?){13,16}\b',
    "IFSC Code": r'^[A-Z]{4}0[A-Z0-9]{6}$',
    "Bank Account Number": r'\b\d{9,18}\b',
    "Employee ID": r'\b(EMP|ID|IDN)[\s\-]?\d{4,8}\b',
    # Simple heuristic for API Keys (AWS, GCP, generic tokens)
    "API Key": r'(?i)(api[_-]?key|access[_-]?token|secret|sk-[a-zA-Z0-9]{48}|AKIA[0-9A-Z]{16})',
    "Password": r'(?i)(password|passwd|pwd)[\s]*[:=][\s]*[^\s]+'
}

def detect_sensitive_data(lines: List[Tuple[int, str]]) -> List[DetectionItem]:
    """
    Scans the extracted text lines using regex to find sensitive information.
    """
    detections = []
    
    for line_no, text in lines:
        for category, pattern in PATTERNS.items():
            matches = re.finditer(pattern, text)
            for match in matches:
                value = match.group(0)
                
                # Filter out obvious false positives for some broad regexes
                if category == "Credit Card Number" and len(value.replace(" ", "").replace("-", "")) < 13:
                    continue
                if category == "Bank Account Number" and len(value) < 9:
                    continue
                
                # Determine confidence based on pattern match
                # Regex matches are typically high confidence for structured data like PAN/Aadhaar
                confidence = 0.85
                if category in ["Email", "PAN Number", "Aadhaar Number", "Credit Card Number"]:
                    confidence = 0.95
                
                detections.append(
                    DetectionItem(
                        value=value,
                        category=category,
                        confidence=confidence,
                        line_number=line_no
                    )
                )
                
    return detections
