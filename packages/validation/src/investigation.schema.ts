import { z } from 'zod';

export const createInvestigationSchema = z.object({
  type: z.enum([
    'SCAM_SHIELD',
    'WEBSITE_ANALYZER',
    'CONTRACT_LENS',
    'JOB_SHIELD',
    'SUBSCRIPTION_SHIELD',
    'GENERAL_INVESTIGATION',
  ]),
  title: z.string().min(1).max(200).optional(),
  sourceType: z.enum(['TEXT', 'IMAGE', 'PDF', 'URL', 'DOCUMENT']),
  rawText: z.string().max(50000, 'Input text cannot exceed 50,000 characters').optional(),
  url: z.string().url('Invalid URL format').max(2048).optional(),
  fileId: z.string().uuid().optional(),
  explainMode: z.boolean().default(false),
}).refine(
  data => {
    if (data.sourceType === 'TEXT' && (!data.rawText || data.rawText.trim().length === 0)) {
      return false;
    }
    if (data.sourceType === 'URL' && (!data.url || data.url.trim().length === 0)) {
      return false;
    }
    return true;
  },
  {
    message: 'Either rawText or url must be provided depending on sourceType',
    path: ['rawText'],
  },
);

export type CreateInvestigationDTO = z.infer<typeof createInvestigationSchema>;

export const queryInvestigationsSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  type: z.enum([
    'SCAM_SHIELD',
    'WEBSITE_ANALYZER',
    'CONTRACT_LENS',
    'JOB_SHIELD',
    'SUBSCRIPTION_SHIELD',
    'GENERAL_INVESTIGATION',
  ]).optional(),
  status: z.enum(['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED']).optional(),
  search: z.string().max(100).optional(),
});

export type QueryInvestigationsDTO = z.infer<typeof queryInvestigationsSchema>;
