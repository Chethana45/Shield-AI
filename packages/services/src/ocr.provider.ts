export interface OCRExtractionResult {
  text: string;
  confidence: number;
  detectedLanguage?: string;
  pageCount?: number;
  metadata?: Record<string, unknown>;
}

export interface OCRProvider {
  name: string;
  extractTextFromImage(imageBuffer: Buffer, mimeType: string): Promise<OCRExtractionResult>;
  extractTextFromPdf(pdfBuffer: Buffer): Promise<OCRExtractionResult>;
}
