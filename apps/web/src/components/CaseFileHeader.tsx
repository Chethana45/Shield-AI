import React from 'react';
import { Investigation } from '@shieldai/types';
import { RiskBadge } from './RiskBadge';
import { Clock, FileSearch, Tag } from 'lucide-react';

interface CaseFileHeaderProps {
  investigation: Investigation;
}

export const CaseFileHeader: React.FC<CaseFileHeaderProps> = ({ investigation }) => {
  return (
    <div className="cyber-card rounded-xl p-6 border border-cyan-500/20 cyber-glow relative overflow-hidden">
      {/* Tactical top stripe */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600" />

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-bold bg-cyan-950/90 text-cyan-300 px-3 py-1 rounded-md border border-cyan-700/60 flex items-center gap-1.5 shadow-sm">
              <FileSearch className="w-4 h-4 text-cyan-400" />
              {investigation.caseNumber}
            </span>
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded border border-slate-700 flex items-center gap-1">
              <Tag className="w-3 h-3 text-slate-400" />
              {investigation.type.replace(/_/g, ' ')}
            </span>
          </div>

          <h1 className="mt-2 text-xl md:text-2xl font-bold text-white tracking-tight">
            {investigation.title}
          </h1>

          <div className="mt-2 flex items-center gap-4 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              Opened: {new Date(investigation.createdAt).toLocaleString()}
            </span>
            <span>Status: <strong className="text-slate-200">{investigation.status}</strong></span>
          </div>
        </div>

        {investigation.riskScore && (
          <div className="flex flex-col items-start lg:items-end gap-1">
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
              TruthLens Risk Assessment
            </div>
            <RiskBadge
              level={investigation.riskScore.level}
              score={investigation.riskScore.score}
              size="lg"
            />
          </div>
        )}
      </div>
    </div>
  );
};
