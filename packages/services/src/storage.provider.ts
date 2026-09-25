export interface UploadResult {
  fileId: string;
  storageKey: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
}

export interface StorageProvider {
  name: string;
  uploadFile(
    fileBuffer: Buffer,
    fileName: string,
    mimeType: string,
    userId: string,
  ): Promise<UploadResult>;
  getFile(storageKey: string): Promise<Buffer>;
  deleteFile(storageKey: string): Promise<void>;
  generateSignedDownloadUrl(storageKey: string, expiresInSeconds?: number): Promise<string>;
}
