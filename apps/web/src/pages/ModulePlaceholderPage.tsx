import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Construction } from 'lucide-react';

interface ModulePlaceholderPageProps {
  title: string;
  description: string;
  phase: string;
  features: string[];
}

export const ModulePlaceholderPage: React.FC<ModulePlaceholderPageProps> = ({
  title,
  description,
  phase,
  features,
}) => {
  return (
    <div className="max-w-2xl mx-auto py-8 space-y-6">
      <div className="cyber-card rounded-xl p-8 border border-slate-800 text-center space-y-4">
        <div className="w-12 h-12 rounded-xl bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 flex items-center justify-center mx-auto">
          <Construction className="w-6 h-6" />
        </div>

        <span className="inline-block text-[11px] font-mono text-cyan-400 bg-cyan-950 px-3 py-1 rounded border border-cyan-800 uppercase tracking-wider">
          {phase} Module Architecture
        </span>

        <h1 className="text-2xl font-bold text-white tracking-tight">{title}</h1>
        <p className="text-xs text-slate-400 leading-relaxed max-w-lg mx-auto font-mono">
          {description}
        </p>

        <div className="bg-slate-900/80 rounded-lg p-4 border border-slate-800 text-left text-xs font-mono space-y-2 mt-4">
          <div className="text-slate-300 font-bold uppercase tracking-wider text-[11px]">
            Planned Feature Capabilities:
          </div>
          <ul className="space-y-1.5 text-slate-400">
            {features.map((f, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4">
          <Link
            to="/investigate"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold px-5 py-2.5 rounded-lg text-xs font-mono tracking-wider transition-all"
          >
            Launch TruthLens Investigation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
