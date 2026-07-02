export interface DetectionItem {
  value: string;
  category: string;
  confidence: number;
  line_number?: number;
}

export interface RiskScore {
  score: number;
  classification: string;
}

export interface UploadResponse {
  filename: string;
  extracted_text_length: number;
  detections: DetectionItem[];
  risk_assessment: RiskScore;
}

export interface SummaryResponse {
  executive_summary: string;
  compliance_observations: string;
  security_findings: string;
  possible_regulatory_concerns: string;
  potential_business_impact: string;
  recommended_remediation_steps: string;
  overall_risk_explanation: string;
}

export interface ChatResponse {
  answer: string;
  sources: string[];
}
