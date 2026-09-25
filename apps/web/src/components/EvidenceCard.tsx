import React from 'react';
import { Evidence } from '@shieldai/types';
import { FileText, Cpu, AlertCircle } from 'lucide-react';

interface EvidenceCardProps {
  index: number;
  evidence: Evidence;
}

export const EvidenceCard: React.FC<EvidenceCardProps> = ({ index, evidence }) => {
  const getSeverityBadge = () => {
    switch (evidence.severity) {
      case 'CRITICAL':
        return 'bg-rose-900/50 text-rose-300 border-rose-600/50';
      case 'HIGH':
        return 'bg-orange-900/50 text-orange-300 border-orange-600/50';
      case 'MEDIUM':
        return 'bg-amber-900/50 text-amber-300 border-amber-600/50';
      case 'LOW':
      default:
        return 'bg-emerald-900/50 text-emerald-300 border-emerald-600/50';
    }
  };

  const getSourceIcon = () => {
    switch (evidence.source) {
      case 'DNS_LOOKUP':
      case 'TLS_CHECK':
        return <Cpu className="w-4 h-4 text-cyan-400" />;
      case 'OCR':
        return <FileText className="w-4 h-4 text-purple-400" />;
      default:
        return <AlertCircle className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="cyber-card rounded-lg p-4 border transition-all duration-200 hover:border-cyan-500/40">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/60">
            #{String(index + 1).padStart(2, '0')}
          </span>
          <h4 className="font-semibold text-slate-100 text-sm tracking-wide">
            {evidence.title}
          </h4>
        </div>
        <span
          className={`text-xs font-mono font-semibold px-2 py-0.5 rounded border uppercase ${getSeverityBadge()}`}
        >
          {evidence.severity}
        </span>
      </div>

      <p className="mt-2 text-xs text-slate-300 leading-relaxed">
        {evidence.description}
      </p>

      {evidence.supportingText && (
        <div className="mt-3 bg-slate-900/80 rounded border border-slate-800 p-2.5">
          <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">
            Supporting Evidence Text:
          </div>
          <p className="text-xs font-mono text-amber-300/90 italic bg-slate-950/50 p-2 rounded border border-amber-950/30">
            "{evidence.supportingText}"
          </p>
        </div>
      )}

      <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
        <span className="flex items-center gap-1.5">
          {getSourceIcon()}
          Source: {evidence.source}
        </span>
        <span>Confidence: {(evidence.confidence * 100).toFixed(0)}%</span>
      </div>
    </div>
  );
};
