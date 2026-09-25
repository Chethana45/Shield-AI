import { InputSourceType, InvestigationInput } from '@shieldai/types';

export interface ProcessedContent {
  sourceType: InputSourceType;
  normalizedText: string;
  wordCount: number;
  characterCount: number;
  extractedUrls: string[];
  extractedEmails: string[];
  extractedPhones: string[];
  hasSuspiciousUnicode: boolean;
  metadata: Record<string, unknown>;
}

export interface InputProcessor {
  process(input: InvestigationInput): Promise<ProcessedContent>;
}
