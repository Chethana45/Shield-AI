import { Evidence, InvestigationType } from '@shieldai/types';
import { ProcessedContent } from './processor';

export interface EvidenceEngine {
  name: string;
  extractEvidence(
    content: ProcessedContent,
    investigationType: InvestigationType,
  ): Promise<Evidence[]>;
}
