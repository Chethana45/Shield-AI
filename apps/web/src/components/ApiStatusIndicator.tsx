import React, { useEffect, useState } from 'react';
import { ApiClient } from '../services/api';
import { HealthStatus } from '@shieldai/types';
import { AlertCircle, RefreshCw } from 'lucide-react';

export const ApiStatusIndicator: React.FC = () => {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const checkStatus = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await ApiClient.getHealth();
      setHealth(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Backend unreachable';
      setError(msg);
      setHealth(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkStatus();
    const interval = setInterval(checkStatus, 30000); // 30s heartbeat
    return () => clearInterval(interval);
  }, []);

  if (loading && !health) {
    return (
      <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-900/60 px-3 py-1.5 rounded-full border border-slate-800">
        <RefreshCw className="w-3 h-3 animate-spin text-cyan-400" />
        <span>Connecting API...</span>
      </div>
    );
  }

  if (error || !health) {
    return (
      <button
        onClick={checkStatus}
        title={`API connection error: ${error}. Click to retry.`}
        className="flex items-center gap-2 text-xs font-mono text-rose-400 bg-rose-950/40 px-3 py-1.5 rounded-full border border-rose-800/60 hover:bg-rose-900/40 transition-colors"
      >
        <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
        <span>API Offline</span>
      </button>
    );
  }

  return (
    <div
      className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 px-3 py-1.5 rounded-full border border-emerald-800/60"
      title={`ShieldAI Engine v${health.version} | DB: ${health.checks.database} | Uptime: ${health.uptimeSeconds}s`}
    >
      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
      <span className="hidden sm:inline">Engine Online</span>
      <span className="sm:hidden">Online</span>
      <span className="text-[10px] text-emerald-500/80 border-l border-emerald-800/60 pl-1.5 font-bold">
        v{health.version}
      </span>
    </div>
  );
};
