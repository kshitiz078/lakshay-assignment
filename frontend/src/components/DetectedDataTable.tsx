import React from 'react';
import type { DetectionItem } from '../types';

interface DetectedDataTableProps {
  detections: DetectionItem[];
}

const DetectedDataTable: React.FC<DetectedDataTableProps> = ({ detections }) => {
  if (!detections || detections.length === 0) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-semibold mb-2 text-slate-800">Detected Sensitive Data</h2>
        <div className="py-12 flex items-center justify-center text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
          No sensitive data detected in this document.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-100">
        <h2 className="text-xl font-semibold text-slate-800">Detected Sensitive Data</h2>
        <p className="text-sm text-slate-500 mt-1">Found {detections.length} potential security risks.</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 font-semibold">
              <th className="px-6 py-4">Value</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Confidence</th>
              <th className="px-6 py-4">Line</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {detections.map((item, idx) => (
              <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-mono text-sm text-slate-800">
                  {/* Simple masking for display, leaving last 4 characters visible if long enough */}
                  {item.value.length > 8 
                    ? '*'.repeat(item.value.length - 4) + item.value.slice(-4) 
                    : item.value}
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                    {item.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-full bg-slate-200 rounded-full h-1.5 w-16">
                      <div 
                        className="bg-blue-500 h-1.5 rounded-full" 
                        style={{ width: `${item.confidence * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-slate-500">{Math.round(item.confidence * 100)}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  {item.line_number ? `Line ${item.line_number}` : 'N/A'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DetectedDataTable;
