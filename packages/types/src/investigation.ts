import { Evidence } from './evidence';
import { RiskScore } from './risk';

export type InvestigationType =
  | 'SCAM_SHIELD'
  | 'WEBSITE_ANALYZER'
  | 'CONTRACT_LENS'
  | 'JOB_SHIELD'
  | 'SUBSCRIPTION_SHIELD'
  | 'GENERAL_INVESTIGATION';

export type InvestigationStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';

export type InputSourceType = 'TEXT' | 'IMAGE' | 'PDF' | 'URL' | 'DOCUMENT';

export interface InvestigationInput {
  sourceType: InputSourceType;
  rawText?: string;
  url?: string;
  fileId?: string;
  fileName?: string;
  metadata?: Record<string, unknown>;
}

export interface InvestigationReport {
  id: string;
  investigationId: string;
  summary: string;
  executiveBrief: string;
  facts: string[];
  inferences: string[];
  uncertainties: string[];
  recommendedActions: string[];
  explainModeText?: string; // Plain language simplification
  disclaimer: string;
  generatedAt: string;
}

export interface Investigation {
  id: string;
  caseNumber: string; // e.g. "CASE #0001"
  userId: string;
  type: InvestigationType;
  title: string;
  status: InvestigationStatus;
  input: InvestigationInput;
  evidence: Evidence[];
  riskScore?: RiskScore;
  report?: InvestigationReport;
  createdAt: string;
  updatedAt: string;
}
