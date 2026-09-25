import React from 'react';
import { RiskLevel } from '@shieldai/types';
import { ShieldCheck, AlertTriangle, AlertOctagon, ShieldAlert } from 'lucide-react';

interface RiskBadgeProps {
  level: RiskLevel;
  score?: number;
  size?: 'sm' | 'md' | 'lg';
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({ level, score, size = 'md' }) => {
  const getBadgeDetails = () => {
    switch (level) {
      case 'LOW_RISK':
        return {
          label: 'Low Risk',
          icon: <ShieldCheck className="w-4 h-4 text-emerald-400" />,
          bgColor: 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300',
          dotColor: 'bg-emerald-400',
        };
      case 'CAUTION':
        return {
          label: 'Caution',
          icon: <AlertTriangle className="w-4 h-4 text-amber-400" />,
          bgColor: 'bg-amber-950/60 border-amber-500/40 text-amber-300',
          dotColor: 'bg-amber-400',
        };
      case 'SUSPICIOUS':
        return {
          label: 'Suspicious',
          icon: <ShieldAlert className="w-4 h-4 text-orange-400" />,
          bgColor: 'bg-orange-950/60 border-orange-500/40 text-orange-300',
          dotColor: 'bg-orange-400',
        };
      case 'HIGH_RISK':
        return {
          label: 'High Risk',
          icon: <AlertOctagon className="w-4 h-4 text-rose-400" />,
          bgColor: 'bg-rose-950/60 border-rose-500/40 text-rose-300',
          dotColor: 'bg-rose-400 animate-pulse',
        };
      default:
        return {
          label: 'Unknown',
          icon: <ShieldCheck className="w-4 h-4 text-slate-400" />,
          bgColor: 'bg-slate-900 border-slate-700 text-slate-300',
          dotColor: 'bg-slate-400',
        };
    }
  };

  const { label, icon, bgColor, dotColor } = getBadgeDetails();

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base font-semibold',
  }[size];

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border font-mono ${bgColor} ${sizeClasses}`}
      role="status"
      aria-label={`Risk Level: ${label}${score !== undefined ? `, Score: ${score}/100` : ''}`}
    >
      <span className={`w-2 h-2 rounded-full ${dotColor}`} aria-hidden="true" />
      {icon}
      <span>{label}</span>
      {score !== undefined && (
        <span className="opacity-90 pl-1 border-l border-current/30 font-bold">
          {score}/100
        </span>
      )}
    </div>
  );
};
