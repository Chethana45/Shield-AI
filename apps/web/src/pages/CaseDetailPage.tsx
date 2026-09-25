import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CaseFileHeader } from '../components/CaseFileHeader';
import { EvidenceCard } from '../components/EvidenceCard';
import { Investigation } from '@shieldai/types';
import {
  ShieldAlert,
  ArrowLeft,
  Lightbulb,
} from 'lucide-react';

export const CaseDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  // Architectural preview case demonstrating TruthLens detective-style representation
  const sampleCase: Investigation = {
    id: id || 'case-0001',
    caseNumber: 'CASE #0001',
    userId: 'user_1',
    type: 'SCAM_SHIELD',
    title: 'Suspicious WhatsApp Recruitment & Immediate Payment Request',
    status: 'COMPLETED',
    input: {
      sourceType: 'TEXT',
      rawText:
        'Congratulations! You have been shortlisted for Senior Executive at GlobalTech. Please pay ₹2999 registration fee immediately to confirm your seat: https://bit.ly/claim-job-now',
    },
    evidence: [
      {
        id: 'ev_1',
        type: 'upfront_payment',
        category: 'CONTENT',
        severity: 'HIGH',
        title: 'Upfront Registration Payment Demand',
        description:
          'The communication demands a non-refundable financial transfer prior to any interview or formal contract issuance.',
        source: 'TEXT_PARSER',
        confidence: 0.98,
        supportingText: 'Please pay ₹2999 registration fee immediately to confirm your seat',
        detectedAt: new Date().toISOString(),
      },
      {
        id: 'ev_2',
        type: 'urgency',
        category: 'BEHAVIORAL',
        severity: 'MEDIUM',
        title: 'Artificial Urgency Induction',
        description:
          'Psychological pressure applied through urgent confirmation phrasing ("immediately") to prevent due diligence.',
        source: 'TEXT_PARSER',
        confidence: 0.95,
        supportingText: 'immediately to confirm your seat',
        detectedAt: new Date().toISOString(),
      },
      {
        id: 'ev_3',
        type: 'suspicious_url',
        category: 'TECHNICAL',
        severity: 'HIGH',
        title: 'Obfuscated Shortened URL Target',
        description:
          'Target destination masked using public URL shortener to hide underlying domain reputation.',
        source: 'TEXT_PARSER',
        confidence: 0.92,
        supportingText: 'https://bit.ly/claim-job-now',
        detectedAt: new Date().toISOString(),
      },
      {
        id: 'ev_4',
        type: 'missing_company_information',
        category: 'CONTENT',
        severity: 'MEDIUM',
        title: 'Missing Verifiable Company Identity',
        description:
          'Message originates from an unverified mobile sender without corporate domain or verifiable recruiter email.',
        source: 'CONTENT_ANALYSIS',
        confidence: 0.88,
        detectedAt: new Date().toISOString(),
      },
    ],
    riskScore: {
      score: 87,
      level: 'HIGH_RISK',
      confidence: 0.92,
      signals: [
        {
          id: 'sig_1',
          name: 'upfront_payment',
          weight: 25,
          evidenceId: 'ev_1',
          category: 'content',
          description: 'Upfront Registration Payment Demand',
        },
        {
          id: 'sig_2',
          name: 'urgency',
          weight: 15,
          evidenceId: 'ev_2',
          category: 'behavioral',
          description: 'Artificial Urgency Induction',
        },
        {
          id: 'sig_3',
          name: 'suspicious_url',
          weight: 25,
          evidenceId: 'ev_3',
          category: 'technical',
          description: 'Obfuscated Shortened URL Target',
        },
        {
          id: 'sig_4',
          name: 'missing_company_information',
          weight: 15,
          evidenceId: 'ev_4',
          category: 'content',
          description: 'Missing Verifiable Company Identity',
        },
      ],
      calculatedAt: new Date().toISOString(),
      calculationBreakdown: {
        rawSignalTotal: 80,
        normalizedScore: 87,
        thresholdApplied: {
          level: 'HIGH_RISK',
          min: 81,
          max: 100,
        },
      },
    },
    report: {
      id: 'rep_1',
      investigationId: id || 'case-0001',
      summary:
        'High-confidence recruitment impersonation scam exhibiting mandatory upfront payment demands and URL masking.',
      executiveBrief:
        'The combination of upfront financial demands (₹2999) before legitimate interview processes, accompanied by urgency triggers and generic unverified corporate branding, aligns strongly with known recruitment fraud syndicates.',
      facts: [
        'Message requests an upfront payment of ₹2,999.',
        'Message provides a shortened URL link (bit.ly) for claim processing.',
        'Message enforces an immediate timeline requirement.',
      ],
      inferences: [
        'This pattern closely matches common job scam schemes targeting job seekers.',
        'Legitimate employers typically do not require candidates to pay registration fees.',
      ],
      uncertainties: [
        'The underlying identity of the WhatsApp sender could not be independently established.',
      ],
      recommendedActions: [
        'Do not transfer money or provide credit card/banking details.',
        'Do not click the shortened URL or submit credentials.',
        'Verify employment openings only through the company’s official verified careers portal.',
      ],
      explainModeText:
        'Someone is pretending to give you a job so they can trick you into sending them ₹2,999 right away. Real companies will never ask you to pay money to get hired.',
      disclaimer:
        'ShieldAI TruthLens findings are based on structured signal extraction and do not constitute legal advice. Verify independently.',
      generatedAt: new Date().toISOString(),
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return (
    <div className="space-y-6">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-cyan-400 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Dashboard
      </Link>

      {/* Case Header */}
      <CaseFileHeader investigation={sampleCase} />

      {/* Main Case Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Evidence Docket */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-mono uppercase tracking-wider text-slate-300 font-bold flex items-center gap-2">
                <span>📂</span> Evidence Docket ({sampleCase.evidence.length} Signals)
              </h2>
              <span className="text-[11px] font-mono text-slate-500">Deterministic Extraction</span>
            </div>

            <div className="space-y-3">
              {sampleCase.evidence.map((ev, idx) => (
                <EvidenceCard key={ev.id} index={idx} evidence={ev} />
              ))}
            </div>
          </div>

          {/* TruthLens Analysis & Reasoning */}
          {sampleCase.report && (
            <div className="cyber-card rounded-xl p-5 border border-slate-800 space-y-4">
              <h3 className="text-sm font-mono uppercase tracking-wider text-cyan-400 font-bold flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-cyan-400" />
                TruthLens Investigation Brief
              </h3>

              <p className="text-xs text-slate-200 leading-relaxed font-sans">
                {sampleCase.report.executiveBrief}
              </p>

              {/* Explain Mode Box */}
              {sampleCase.report.explainModeText && (
                <div className="bg-cyan-950/40 border border-cyan-500/30 rounded-lg p-4 space-y-1">
                  <div className="text-[11px] font-mono text-cyan-300 font-bold flex items-center gap-1.5 uppercase">
                    <span>✨</span> Explain Mode ("Like I'm 15"):
                  </div>
                  <p className="text-xs text-cyan-100 font-mono leading-relaxed">
                    {sampleCase.report.explainModeText}
                  </p>
                </div>
              )}

              {/* Facts vs Inferences vs Uncertainties */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 text-xs font-mono">
                <div className="bg-slate-900/90 p-3 rounded border border-slate-800">
                  <span className="text-emerald-400 font-bold block mb-1">✓ Verified Facts:</span>
                  <ul className="list-disc list-inside text-slate-400 space-y-1 text-[11px]">
                    {sampleCase.report.facts.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-900/90 p-3 rounded border border-slate-800">
                  <span className="text-amber-400 font-bold block mb-1">⚡ Inferences:</span>
                  <ul className="list-disc list-inside text-slate-400 space-y-1 text-[11px]">
                    {sampleCase.report.inferences.map((inf, i) => (
                      <li key={i}>{inf}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-900/90 p-3 rounded border border-slate-800">
                  <span className="text-slate-400 font-bold block mb-1">❓ Uncertainties:</span>
                  <ul className="list-disc list-inside text-slate-500 space-y-1 text-[11px]">
                    {sampleCase.report.uncertainties.map((u, i) => (
                      <li key={i}>{u}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right 1 Col: Recommended Actions & Case Breakdown */}
        <div className="space-y-6">
          {/* Action Directives */}
          {sampleCase.report && (
            <div className="cyber-card rounded-xl p-5 border border-slate-800 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-400" />
                Recommended Directives
              </h3>
              <ul className="space-y-2">
                {sampleCase.report.recommendedActions.map((action, i) => (
                  <li
                    key={i}
                    className="text-xs text-slate-300 bg-slate-900/80 p-2.5 rounded border border-slate-800 flex items-start gap-2"
                  >
                    <span className="text-cyan-400 font-bold font-mono">0{i + 1}.</span>
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Risk Calculation Matrix */}
          {sampleCase.riskScore && (
            <div className="cyber-card rounded-xl p-5 border border-slate-800 space-y-3 text-xs font-mono">
              <h3 className="uppercase tracking-wider text-slate-400 font-bold">
                Risk Engine Calibration
              </h3>
              <div className="space-y-2">
                {sampleCase.riskScore.signals.map(s => (
                  <div key={s.id} className="flex justify-between text-slate-300 border-b border-slate-800/60 pb-1">
                    <span className="truncate max-w-[170px] text-slate-400">{s.name}</span>
                    <span className="text-cyan-400 font-bold">+{s.weight} pts</span>
                  </div>
                ))}
                <div className="flex justify-between pt-2 text-white font-bold border-t border-slate-700">
                  <span>Normalized Score:</span>
                  <span className="text-rose-400 font-mono">{sampleCase.riskScore.score}/100</span>
                </div>
              </div>
            </div>
          )}

          {/* Legal Disclaimer */}
          <div className="text-[11px] text-slate-500 font-mono leading-relaxed p-3 bg-slate-950/60 rounded border border-slate-900">
            <strong>TruthLens Disclaimer:</strong> {sampleCase.report?.disclaimer}
          </div>
        </div>
      </div>
    </div>
  );
};
