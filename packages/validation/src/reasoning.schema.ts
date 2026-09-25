import { z } from 'zod';

export const evidenceAnalysisItemSchema = z.object({
  evidence_id: z.string().optional(),
  signal_name: z.string().min(1, 'Signal name is required'),
  analysis: z.string().min(1, 'Analysis is required'),
  why_it_matters: z.string().min(1, 'Why it matters is required'),
});

export const geminiReasoningOutputSchema = z.object({
  summary: z.string().min(1, 'Summary is required'),
  evidence_analysis: z.array(evidenceAnalysisItemSchema).default([]),
  manipulation_tactics: z.array(z.string()).default([]),
  facts: z.array(z.string()).default([]),
  inferences: z.array(z.string()).default([]),
  uncertainties: z.array(z.string()).default([]),
  missing_information: z.array(z.string()).default([]),
  recommended_actions: z.array(z.string()).min(1, 'At least one recommended action is required'),
  simplified_explanation: z.string().optional(),
});

export type EvidenceAnalysisItem = z.infer<typeof evidenceAnalysisItemSchema>;
export type GeminiReasoningOutput = z.infer<typeof geminiReasoningOutputSchema>;
