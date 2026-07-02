import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Loader2, FileText, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { getComplianceSummary } from '../services/api';
import type { DetectionItem, RiskScore } from '../types';

interface ComplianceSummaryProps {
  documentId: string;
  detections: DetectionItem[];
  riskAssessment: RiskScore;
}

const ComplianceSummary: React.FC<ComplianceSummaryProps> = ({ documentId, detections, riskAssessment }) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['complianceSummary', documentId],
    queryFn: () => getComplianceSummary(documentId, detections, riskAssessment),
    enabled: !!documentId,
    staleTime: Infinity,
  });

  if (isLoading) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center min-h-[300px]">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-4" />
        <p className="text-slate-600 font-medium">Generating AI Compliance Report...</p>
        <p className="text-sm text-slate-400 mt-2 text-center max-w-md">
          Our AI is analyzing the detected sensitive data to formulate a comprehensive security and compliance executive summary.
        </p>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-200 bg-red-50 text-red-600 min-h-[200px] flex items-center justify-center">
        Failed to generate compliance report. Please try again later.
      </div>
    );
  }

  const sections = [
    { title: "Executive Summary", content: data.executive_summary, icon: <FileText className="w-5 h-5 text-blue-500" /> },
    { title: "Compliance Observations", content: data.compliance_observations, icon: <Info className="w-5 h-5 text-indigo-500" /> },
    { title: "Security Findings", content: data.security_findings, icon: <AlertTriangle className="w-5 h-5 text-amber-500" /> },
    { title: "Possible Regulatory Concerns", content: data.possible_regulatory_concerns, icon: <AlertTriangle className="w-5 h-5 text-red-500" /> },
    { title: "Potential Business Impact", content: data.potential_business_impact, icon: <Info className="w-5 h-5 text-slate-500" /> },
    { title: "Recommended Remediation", content: data.recommended_remediation_steps, icon: <CheckCircle className="w-5 h-5 text-green-500" /> },
    { title: "Overall Risk Explanation", content: data.overall_risk_explanation, icon: <ShieldIcon /> }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50">
        <h2 className="text-xl font-semibold text-slate-800 flex items-center">
          <FileText className="w-5 h-5 mr-2 text-blue-600" />
          AI Compliance Report
        </h2>
        <p className="text-sm text-slate-500 mt-1">Automatically generated summary for auditors and security teams.</p>
      </div>
      
      <div className="p-6 space-y-8">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-2">
            <h3 className="text-md font-semibold text-slate-800 flex items-center">
              <span className="mr-2">{section.icon}</span>
              {section.title}
            </h3>
            <div className="text-slate-600 text-sm leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
              {section.content}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
);

export default ComplianceSummary;
