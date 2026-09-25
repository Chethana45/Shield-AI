import dotenv from 'dotenv';
import path from 'path';
import { envSchema, EnvConfig } from '@shieldai/validation';

// Load .env from root or local workspace
dotenv.config({ path: path.resolve(__dirname, '../../../../.env') });
dotenv.config();

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ Invalid environment variables configuration:');
  console.error(JSON.stringify(parsed.error.format(), null, 2));
  process.exit(1);
}

export const env: EnvConfig = parsed.data;
