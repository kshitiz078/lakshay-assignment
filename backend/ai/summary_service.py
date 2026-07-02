import json
from langchain_openai import ChatOpenAI
from langchain.prompts import PromptTemplate
from models.schemas import SummaryResponse, DetectionItem, RiskScore
from typing import List

def generate_compliance_summary(
    document_text: str,
    detections: List[DetectionItem],
    risk: RiskScore
) -> SummaryResponse:
    """
    Generates a comprehensive AI compliance report based on the document and detections.
    """
    llm = ChatOpenAI(model="gpt-4o", temperature=0.1, model_kwargs={"response_format": {"type": "json_object"}})
    
    # Truncate document text if it's too long to fit in context
    max_chars = 15000
    truncated_text = document_text[:max_chars]
    
    detection_summary = json.dumps([d.model_dump() for d in detections])
    
    prompt = PromptTemplate(
        template="""You are a senior security and compliance auditor.
        Review the following document extract and the sensitive data detected within it.
        Provide a professional compliance report in JSON format matching the following keys EXACTLY:
        - executive_summary
        - compliance_observations
        - security_findings
        - possible_regulatory_concerns
        - potential_business_impact
        - recommended_remediation_steps
        - overall_risk_explanation
        
        Risk Score: {risk_score}
        Risk Classification: {risk_classification}
        
        Detections:
        {detections}
        
        Document Extract:
        {document}
        
        Return ONLY valid JSON.
        """,
        input_variables=["risk_score", "risk_classification", "detections", "document"]
    )
    
    chain = prompt | llm
    
    response = chain.invoke({
        "risk_score": risk.score,
        "risk_classification": risk.classification,
        "detections": detection_summary,
        "document": truncated_text
    })
    
    content = response.content
    try:
        data = json.loads(content)
        return SummaryResponse(**data)
    except Exception as e:
        print(f"Failed to parse JSON response: {e}")
        return SummaryResponse(
            executive_summary="Failed to generate AI summary.",
            compliance_observations="",
            security_findings="",
            possible_regulatory_concerns="",
            potential_business_impact="",
            recommended_remediation_steps="",
            overall_risk_explanation=""
        )
