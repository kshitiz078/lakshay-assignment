import React from 'react';
import { ShieldAlert, ShieldCheck, Shield } from 'lucide-react';
import type { RiskScore } from '../types';
import clsx from 'clsx';

interface RiskScoreCardProps {
  risk: RiskScore;
}

const RiskScoreCard: React.FC<RiskScoreCardProps> = ({ risk }) => {
  const isHigh = risk.classification === 'High Risk';
  const isMedium = risk.classification === 'Medium Risk';
  const isLow = risk.classification === 'Low Risk';
  
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-full flex flex-col justify-between">
      <h2 className="text-xl font-semibold mb-2 text-slate-800">Security Risk Score</h2>
      <p className="text-sm text-slate-500 mb-6">Calculated based on sensitivity of data detected.</p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className={clsx(
            "p-4 rounded-full flex items-center justify-center",
            isHigh && "bg-red-100 text-red-600",
            isMedium && "bg-amber-100 text-amber-600",
            isLow && "bg-green-100 text-green-600"
          )}>
            {isHigh && <ShieldAlert className="w-10 h-10" />}
            {isMedium && <Shield className="w-10 h-10" />}
            {isLow && <ShieldCheck className="w-10 h-10" />}
          </div>
          
          <div>
            <div className="text-4xl font-bold text-slate-900">{risk.score}</div>
            <div className={clsx(
              "font-medium text-sm mt-1 uppercase tracking-wider",
              isHigh && "text-red-600",
              isMedium && "text-amber-600",
              isLow && "text-green-600"
            )}>
              {risk.classification}
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-6 pt-4 border-t border-slate-100">
        <div className="w-full bg-slate-100 rounded-full h-2.5 mb-1 overflow-hidden flex">
          <div className={clsx("h-2.5 rounded-full", isLow ? "bg-green-500 w-full" : "bg-green-500 w-1/3")}></div>
          <div className={clsx("h-2.5 rounded-full", isMedium ? "bg-amber-500 w-full" : "bg-transparent w-1/3")}></div>
          <div className={clsx("h-2.5 rounded-full", isHigh ? "bg-red-500 w-full" : "bg-transparent w-1/3")}></div>
        </div>
        <div className="flex justify-between text-xs text-slate-400 font-medium px-1">
          <span>Low (0-5)</span>
          <span>Medium (6-15)</span>
          <span>High (16+)</span>
        </div>
      </div>
    </div>
  );
};

export default RiskScoreCard;
