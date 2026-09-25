import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Search, Sparkles } from 'lucide-react';
import { InvestigationType } from '@shieldai/types';

export const InvestigatePage: React.FC = () => {
  const navigate = useNavigate();
  const [investigationType, setInvestigationType] =
    useState<InvestigationType>('SCAM_SHIELD');
  const [sourceType, setSourceType] = useState<'TEXT' | 'URL' | 'IMAGE' | 'PDF'>('TEXT');
  const [rawText, setRawText] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [explainMode, setExplainMode] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For Phase 1 architecture verification, navigate to the sample preview case
    navigate('/investigation/case-0001');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          New Investigation
        </h1>
        <p className="text-xs font-mono text-slate-400 mt-1">
          TruthLens Evidence Extraction & Risk Scoring Engine
        </p>
      </div>

      <form onSubmit={handleSubmit} className="cyber-card rounded-xl p-6 border border-slate-800 space-y-6">
        {/* Module Selection */}
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 font-semibold">
            Select Investigation Target
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
            {[
              { type: 'SCAM_SHIELD', label: 'Scam Shield' },
              { type: 'WEBSITE_ANALYZER', label: 'Website Risk' },
              { type: 'CONTRACT_LENS', label: 'Contract Lens' },
              { type: 'JOB_SHIELD', label: 'Job Shield' },
              { type: 'SUBSCRIPTION_SHIELD', label: 'Subscriptions' },
              { type: 'GENERAL_INVESTIGATION', label: 'General' },
            ].map(item => (
              <button
                type="button"
                key={item.type}
                onClick={() => setInvestigationType(item.type as InvestigationType)}
                className={`px-3 py-2 rounded-lg border text-left transition-all ${
                  investigationType === item.type
                    ? 'bg-cyan-500/10 border-cyan-500 text-cyan-300 shadow-sm'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Type Selector */}
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 font-semibold">
            Input Format
          </label>
          <div className="flex gap-2 text-xs font-mono">
            {(['TEXT', 'URL', 'IMAGE', 'PDF'] as const).map(fmt => (
              <button
                type="button"
                key={fmt}
                onClick={() => setSourceType(fmt)}
                className={`px-4 py-1.5 rounded-lg border transition-all ${
                  sourceType === fmt
                    ? 'bg-slate-800 border-slate-600 text-white'
                    : 'bg-slate-900/60 border-slate-800 text-slate-500 hover:text-slate-300'
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>

        {/* Content Input */}
        {sourceType === 'TEXT' && (
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 font-semibold">
              Suspicious Text / Message Content
            </label>
            <textarea
              rows={5}
              value={rawText}
              onChange={e => setRawText(e.target.value)}
              placeholder="Paste WhatsApp message, SMS, email body, or job offer text here..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        )}

        {sourceType === 'URL' && (
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 font-semibold">
              Target URL (SSRF Protected)
            </label>
            <input
              type="url"
              value={urlInput}
              onChange={e => setUrlInput(e.target.value)}
              placeholder="https://example.com/suspicious-offer"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        )}

        {(sourceType === 'IMAGE' || sourceType === 'PDF') && (
          <div className="border-2 border-dashed border-slate-800 hover:border-slate-700 rounded-xl p-8 text-center bg-slate-950/50 cursor-pointer">
            <Upload className="w-8 h-8 text-slate-500 mx-auto mb-2" />
            <div className="text-xs font-mono text-slate-300">
              Drag and drop {sourceType.toLowerCase()} file here, or browse
            </div>
            <div className="text-[11px] font-mono text-slate-500 mt-1">
              Supports PNG, JPG, WEBP, PDF (Max 10MB)
            </div>
          </div>
        )}

        {/* Explain Mode Toggle */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/60 border border-slate-800">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <div>
              <div className="text-xs font-semibold text-slate-200">
                Explain Mode ("Like I'm 15")
              </div>
              <div className="text-[11px] text-slate-400">
                Generate simple, plain-language translations for complicated terms
              </div>
            </div>
          </div>
          <input
            type="checkbox"
            checked={explainMode}
            onChange={e => setExplainMode(e.target.checked)}
            className="w-4 h-4 accent-cyan-400 rounded cursor-pointer"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold py-3 rounded-lg text-xs font-mono tracking-wider uppercase transition-all shadow-md shadow-cyan-500/20 active:scale-[0.99] flex items-center justify-center gap-2"
        >
          <Search className="w-4 h-4 stroke-[2.5]" />
          Execute TruthLens Investigation
        </button>
      </form>
    </div>
  );
};
