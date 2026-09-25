import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Search, User } from 'lucide-react';
import { ApiStatusIndicator } from './ApiStatusIndicator';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-[#070b14]/90 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                SHIELD<span className="text-cyan-400">AI</span>
              </span>
              <span className="text-[10px] font-mono tracking-widest text-slate-400 block -mt-1 uppercase">
                TruthLens Engine
              </span>
            </div>
          </Link>
        </div>

        {/* Global Action & Status */}
        <div className="flex items-center gap-4">
          <ApiStatusIndicator />

          <Link
            to="/investigate"
            className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-semibold px-4 py-2 rounded-lg text-xs font-mono tracking-wide transition-all shadow-md shadow-cyan-500/20 active:scale-95"
          >
            <Search className="w-3.5 h-3.5 stroke-[2.5]" />
            NEW INVESTIGATION
          </Link>

          {/* User badge */}
          <div className="flex items-center gap-2 pl-3 border-l border-slate-800 text-slate-300">
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-mono text-cyan-400">
              <User className="w-4 h-4 text-slate-300" />
            </div>
            <div className="hidden md:block text-left">
              <div className="text-xs font-semibold text-slate-200">Rookie Detective</div>
              <div className="text-[10px] font-mono text-slate-500">Free Tier</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
