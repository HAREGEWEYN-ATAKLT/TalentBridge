import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../src/app.js';
import { parseEnv } from '../../src/config/env.js';

const testEnv = parseEnv({ NODE_ENV: 'test', LOG_LEVEL: 'silent' });

describe('Health endpoints', () => {
  const app = createApp({ env: testEnv });

  it('GET /api/v1/health returns 200 and service metadata', async () => {
    const response = await request(app).get('/api/v1/health');

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      status: 'ok',
      service: 'talentbridge-api',
      version: 'v1',
    });
    expect(typeof response.body.timestamp).toBe('string');
    expect(response.headers['x-powered-by']).toBeUndefined();
  });

  it('GET /api/v1/health/live returns 200 ok', async () => {
    const response = await request(app).get('/api/v1/health/live');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  it('GET /api/v1/health/ready returns 503 while database is not configured', async () => {
    const response = await request(app).get('/api/v1/health/ready');

    expect(response.status).toBe(503);
    expect(response.body).toEqual({
      status: 'not_ready',
      checks: {
        database: 'not_configured',
      },
    });
  });
});
