import React from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, Zap } from 'lucide-react';
import { RiskBadge } from '../components/RiskBadge';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col">
      {/* Top Banner */}
      <div className="w-full bg-gradient-to-r from-cyan-950/40 via-blue-950/20 to-purple-950/40 border-b border-cyan-500/20 px-4 py-2 text-center text-xs font-mono text-cyan-300">
        🛡️ TruthLens Engine Architecture Online — Evidence-First Digital Protection
      </div>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-16 max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/50 text-cyan-300 text-xs font-mono mb-6 cyber-glow">
          <Zap className="w-3.5 h-3.5 text-cyan-400" />
          <span>Next-Generation Digital Investigator</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-4xl">
          Don't just get a verdict. <br />
          <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500 bg-clip-text text-transparent">
            Uncover the evidence and know why.
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
          ShieldAI uses the deterministic TruthLens investigation engine to inspect suspicious
          messages, website URLs, recruitment offers, contracts, and subscription traps.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
          <Link
            to="/investigate"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold px-6 py-3 rounded-lg text-sm font-mono tracking-wide transition-all shadow-lg shadow-cyan-500/25 active:scale-95"
          >
            <Search className="w-4 h-4 stroke-[2.5]" />
            START AN INVESTIGATION
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/dashboard"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold px-6 py-3 rounded-lg text-sm font-mono tracking-wide transition-all"
          >
            EXPLORE DASHBOARD
          </Link>
        </div>

        {/* Example Investigation Case File Preview */}
        <div className="mt-16 w-full max-w-3xl text-left">
          <div className="cyber-card rounded-xl p-6 border border-cyan-500/30 cyber-glow">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold bg-cyan-950 text-cyan-400 border border-cyan-800 px-2.5 py-1 rounded">
                  CASE #0001 PREVIEW
                </span>
                <span className="text-xs text-slate-400 font-mono">Scam Shield / WhatsApp Offer</span>
              </div>
              <RiskBadge level="HIGH_RISK" score={87} size="sm" />
            </div>

            <div className="grid sm:grid-cols-2 gap-3 mb-4 text-xs font-mono">
              <div className="bg-slate-900/90 p-3 rounded border border-slate-800">
                <span className="text-cyan-400 font-bold">Evidence #1:</span> Upfront Payment
                <p className="text-slate-400 text-[11px] mt-0.5">Demanded ₹2,999 registration fee</p>
              </div>
              <div className="bg-slate-900/90 p-3 rounded border border-slate-800">
                <span className="text-amber-400 font-bold">Evidence #2:</span> Artificial Urgency
                <p className="text-slate-400 text-[11px] mt-0.5">15-minute expiration countdown</p>
              </div>
              <div className="bg-slate-900/90 p-3 rounded border border-slate-800">
                <span className="text-cyan-400 font-bold">Evidence #3:</span> Suspicious Domain
                <p className="text-slate-400 text-[11px] mt-0.5">Newly registered domain disguise</p>
              </div>
              <div className="bg-slate-900/90 p-3 rounded border border-slate-800">
                <span className="text-slate-400 font-bold">Evidence #4:</span> Missing Legal Entity
                <p className="text-slate-400 text-[11px] mt-0.5">No registered corporate presence</p>
              </div>
            </div>

            <div className="bg-slate-950/80 p-3 rounded border border-slate-800/80 text-xs font-mono text-slate-300">
              <span className="text-cyan-400 font-semibold">TruthLens Explanation:</span> The combination of upfront payment demands, artificial urgency, and domain anomalies indicates an elevated risk pattern. Recommended action: Do not pay, verify directly with official sources.
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-6 text-center text-xs font-mono text-slate-500">
        ShieldAI &copy; 2026. Built with TruthLens Engine Architecture.
      </footer>
    </div>
  );
};
