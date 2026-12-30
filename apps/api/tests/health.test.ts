import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app';
import { prisma } from '../src/db/prisma';

describe('Health Endpoints', () => {
  const app = createApp();

  beforeEach(() => {
    vi.spyOn(prisma, '$queryRaw').mockResolvedValue([1]);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('GET /health returns health status payload', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('success', true);
    expect(res.body.data).toHaveProperty('status', 'healthy');
    expect(res.body.data).toHaveProperty('version', '0.1.0');
    expect(res.body.data).toHaveProperty('checks');
    expect(res.body.data.checks).toHaveProperty('database', 'connected');
    expect(res.headers).toHaveProperty('x-request-id');
  });

  it('GET /api/v1/health returns versioned health status payload', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('success', true);
    expect(res.body.data).toHaveProperty('environment');
  });

  it('GET /health reports degraded status when database check fails', async () => {
    vi.spyOn(prisma, '$queryRaw').mockRejectedValueOnce(new Error('Connection refused'));
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('success', true);
    expect(res.body.data).toHaveProperty('status', 'degraded');
    expect(res.body.data.checks).toHaveProperty('database', 'disconnected');
  });

  it('GET /api/v1/non-existent returns 404 with structured error', async () => {
    const res = await request(app).get('/api/v1/non-existent');
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('success', false);
    expect(res.body.error).toHaveProperty('code', 'NOT_FOUND');
  });
});
