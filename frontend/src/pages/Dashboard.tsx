import React, { useState } from 'react';
import { ShieldCheck, FileText, Database, ShieldAlert } from 'lucide-react';
import UploadCard from '../components/UploadCard';
import RiskScoreCard from '../components/RiskScoreCard';
import DetectedDataTable from '../components/DetectedDataTable';
import ComplianceSummary from '../components/ComplianceSummary';
import ChatInterface from '../components/ChatInterface';
import type { UploadResponse } from '../types';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'upload' | 'analysis' | 'chat'>('upload');
  const [documentData, setDocumentData] = useState<UploadResponse | null>(null);

  const handleUploadSuccess = (data: UploadResponse) => {
    setDocumentData(data);
    setActiveTab('analysis'); // Automatically switch to analysis tab
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center space-x-3">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="font-bold text-lg leading-tight tracking-tight text-slate-900">
            Compliance<br/><span className="text-blue-600">Assistant</span>
          </h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <NavItem 
            icon={<FileText className="w-5 h-5" />} 
            label="Upload Document" 
            active={activeTab === 'upload'} 
            onClick={() => setActiveTab('upload')} 
          />
          <NavItem 
            icon={<ShieldAlert className="w-5 h-5" />} 
            label="Analysis & Risk" 
            active={activeTab === 'analysis'} 
            onClick={() => setActiveTab('analysis')}
            disabled={!documentData} 
          />
          <NavItem 
            icon={<Database className="w-5 h-5" />} 
            label="Document Chat" 
            active={activeTab === 'chat'} 
            onClick={() => setActiveTab('chat')}
            disabled={!documentData} 
          />
        </nav>
        
        <div className="p-4 m-4 bg-slate-50 rounded-xl border border-slate-200">
          <p className="text-xs text-slate-500 text-center font-medium">Enterprise Security & Compliance Platform</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-slate-200 sticky top-0 z-10 px-8 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold capitalize">
            {activeTab === 'upload' && 'Document Upload'}
            {activeTab === 'analysis' && 'Risk & Compliance Analysis'}
            {activeTab === 'chat' && 'AI Document Assistant'}
          </h2>
          {documentData && (
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-slate-500">Active Document:</span>
              <span className="font-mono font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                {documentData.filename.split('-')[0]}...
              </span>
            </div>
          )}
        </header>
        
        <div className="p-8 max-w-6xl mx-auto space-y-8">
          {activeTab === 'upload' && (
            <div className="max-w-2xl mx-auto mt-10">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">Secure Document Scanner</h3>
                <p className="text-slate-500 text-lg">Upload your files to instantly detect sensitive information, classify risks, and generate AI compliance reports.</p>
              </div>
              <UploadCard onUploadSuccess={handleUploadSuccess} />
            </div>
          )}

          {activeTab === 'analysis' && documentData && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                  <RiskScoreCard risk={documentData.risk_assessment} />
                </div>
                <div className="lg:col-span-2">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-full">
                    <h3 className="text-lg font-semibold mb-4">Document Meta</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-50 rounded-xl">
                        <div className="text-xs text-slate-500 uppercase font-semibold tracking-wider mb-1">Extracted Text Length</div>
                        <div className="text-2xl font-semibold">{documentData.extracted_text_length} chars</div>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-xl">
                        <div className="text-xs text-slate-500 uppercase font-semibold tracking-wider mb-1">Total Detections</div>
                        <div className="text-2xl font-semibold">{documentData.detections.length}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <DetectedDataTable detections={documentData.detections} />
              
              <ComplianceSummary 
                documentId={documentData.filename} 
                detections={documentData.detections}
                riskAssessment={documentData.risk_assessment}
              />
            </div>
          )}

          {activeTab === 'chat' && documentData && (
            <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
              <ChatInterface documentId={documentData.filename} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, disabled, onClick }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-medium text-sm
        ${active 
          ? 'bg-blue-50 text-blue-700' 
          : disabled 
            ? 'text-slate-400 cursor-not-allowed opacity-50' 
            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
        }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
};

export default Dashboard;
