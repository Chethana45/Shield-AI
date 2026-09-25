import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldAlert,
  FileCheck2,
  Briefcase,
  Globe,
  CreditCard,
  Search,
  TrendingUp,
  ArrowUpRight,
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const stats = [
    { label: 'Investigations Run', value: '14', change: '+3 this week' },
    { label: 'High Risks Caught', value: '6', change: '100% verified' },
    { label: 'Threat Protection Rank', value: 'Rookie Detective', change: '65 pts to Level 2' },
    { label: 'Accuracy Calibration', value: '98.4%', change: 'Deterministic' },
  ];

  const modules = [
    {
      title: 'Scam Shield',
      desc: 'Analyze WhatsApp, SMS, phishing emails, pasted text & screenshots.',
      icon: ShieldAlert,
      path: '/scam-shield',
      status: 'Ready',
      glow: 'hover:border-cyan-500/50',
    },
    {
      title: 'Contract Lens',
      desc: 'Spot hidden fees, lock-in terms, auto-renewals & plain-language translation.',
      icon: FileCheck2,
      path: '/contract-lens',
      status: 'Phase 2',
      glow: 'hover:border-purple-500/50',
    },
    {
      title: 'Job Shield',
      desc: 'Inspect recruitment scams, fake offers, training fee demands & identity checks.',
      icon: Briefcase,
      path: '/job-shield',
      status: 'Phase 2',
      glow: 'hover:border-amber-500/50',
    },
    {
      title: 'Website Risk Analyzer',
      desc: 'SSRF-protected technical & content signal scanner for suspicious URLs.',
      icon: Globe,
      path: '/website-analyzer',
      status: 'Phase 2',
      glow: 'hover:border-blue-500/50',
    },
    {
      title: 'Subscription Shield',
      desc: 'Evaluate dark-pattern cancellations, auto-billing, and trial traps.',
      icon: CreditCard,
      path: '/subscription-shield',
      status: 'Phase 3',
      glow: 'hover:border-emerald-500/50',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Dashboard Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Detective Command Center
          </h1>
          <p className="text-xs font-mono text-slate-400 mt-1">
            TruthLens Evidence & Threat Protection Overview
          </p>
        </div>

        <Link
          to="/investigate"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold px-4 py-2.5 rounded-lg text-xs font-mono tracking-wide transition-all shadow-md shadow-cyan-500/20 active:scale-95"
        >
          <Search className="w-4 h-4 stroke-[2.5]" />
          LAUNCH NEW INVESTIGATION
        </Link>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, idx) => (
          <div key={idx} className="cyber-card rounded-xl p-5 border border-slate-800">
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
              {s.label}
            </div>
            <div className="text-2xl font-bold text-white mt-1.5 font-mono">{s.value}</div>
            <div className="text-[11px] font-mono text-cyan-400/90 mt-2 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {s.change}
            </div>
          </div>
        ))}
      </div>

      {/* Investigation Modules */}
      <div>
        <h2 className="text-sm font-mono uppercase tracking-wider text-slate-400 mb-4 font-semibold">
          Protection Modules
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((m, idx) => {
            const Icon = m.icon;
            return (
              <Link
                key={idx}
                to={m.path}
                className={`cyber-card rounded-xl p-5 border border-slate-800 transition-all flex flex-col justify-between group ${m.glow}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-slate-700 bg-slate-900 text-slate-400">
                      {m.status}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-100 group-hover:text-cyan-300 transition-colors flex items-center gap-1">
                    {m.title}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{m.desc}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 text-[11px] font-mono text-cyan-400 flex items-center justify-between">
                  <span>Explore Module</span>
                  <span>&rarr;</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};
