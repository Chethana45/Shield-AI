import { Evidence, InvestigationReport, RiskScore } from '@shieldai/types';
import { ProcessedContent } from './processor';

export interface ReasoningInput {
  content: ProcessedContent;
  evidence: Evidence[];
  riskScore: RiskScore;
  explainMode?: boolean;
}

export interface AIReasoningEngine {
  generateReport(input: ReasoningInput): Promise<Omit<InvestigationReport, 'id' | 'investigationId' | 'generatedAt'>>;
}
