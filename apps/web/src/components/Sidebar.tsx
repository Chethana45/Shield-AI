import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ShieldAlert,
  FileCheck2,
  Briefcase,
  Globe,
  CreditCard,
  History,
  Award,
  Settings,
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Scam Shield', path: '/scam-shield', icon: ShieldAlert, badge: 'Core' },
    { label: 'Contract Lens', path: '/contract-lens', icon: FileCheck2 },
    { label: 'Job Shield', path: '/job-shield', icon: Briefcase },
    { label: 'Website Analyzer', path: '/website-analyzer', icon: Globe },
    { label: 'Subscription Shield', path: '/subscription-shield', icon: CreditCard },
  ];

  const secondaryItems = [
    { label: 'Investigation History', path: '/history', icon: History },
    { label: 'Achievements', path: '/achievements', icon: Award },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-mono font-medium transition-all ${
      isActive
        ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 shadow-sm'
        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
    }`;

  return (
    <aside className="w-64 border-r border-slate-800 bg-[#070b14] flex flex-col justify-between p-4 min-h-[calc(100vh-4rem)]">
      <div className="space-y-6">
        <div>
          <div className="px-3 text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2 font-semibold">
            TruthLens Modules
          </div>
          <nav className="space-y-1">
            {navItems.map(item => {
              const Icon = item.icon;
              return (
                <NavLink key={item.path} to={item.path} className={getNavLinkClass}>
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] bg-cyan-950 text-cyan-400 border border-cyan-800 px-1.5 py-0.5 rounded">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div>
          <div className="px-3 text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2 font-semibold">
            Detective Hub
          </div>
          <nav className="space-y-1">
            {secondaryItems.map(item => {
              const Icon = item.icon;
              return (
                <NavLink key={item.path} to={item.path} className={getNavLinkClass}>
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Philosophy banner */}
      <div className="cyber-card rounded-lg p-3 border border-slate-800 text-[11px] font-mono text-slate-400 space-y-1">
        <div className="text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1">
          <span>⚖️</span> TruthLens Law
        </div>
        <p className="text-[10px] text-slate-400 leading-snug">
          "Don't just give a verdict. Show the evidence and explain why."
        </p>
      </div>
    </aside>
  );
};
