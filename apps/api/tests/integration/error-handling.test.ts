import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { createApp } from '../../src/app.js';
import { BadRequestError } from '../../src/common/errors.js';
import { parseEnv } from '../../src/config/env.js';

const testEnv = parseEnv({ NODE_ENV: 'test', LOG_LEVEL: 'silent' });

describe('Error handling and 404 middleware', () => {
  const app = createApp({
    env: testEnv,
    configureRoutes: (router) => {
      router.get('/test/app-error', () => {
        throw new BadRequestError('Custom bad request', { field: 'name' });
      });

      router.get('/test/zod-error', () => {
        z.object({ email: z.string().email() }).parse({ email: 'not-an-email' });
      });

      router.get('/test/unexpected-error', () => {
        throw new Error('Sensitive internal failure');
      });

      router.post('/test/json-echo', (req, res) => {
        res.status(200).json({ received: req.body as unknown });
      });
    },
  });

  it('returns 404 JSON for unknown routes', async () => {
    const response = await request(app).get('/api/v1/does-not-exist');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      error: {
        code: 'NOT_FOUND',
        message: 'Route not found: GET /api/v1/does-not-exist',
      },
    });
  });

  it('formats AppError instances consistently', async () => {
    const response = await request(app).get('/api/v1/test/app-error');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: {
        code: 'BAD_REQUEST',
        message: 'Custom bad request',
        details: { field: 'name' },
      },
    });
  });

  it('formats ZodError instances as 400 VALIDATION_ERROR', async () => {
    const response = await request(app).get('/api/v1/test/zod-error');

    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Request validation failed',
      },
    });
  });

  it('returns 400 INVALID_JSON for malformed JSON payloads', async () => {
    const response = await request(app)
      .post('/api/v1/test/json-echo')
      .set('Content-Type', 'application/json')
      .send('{"broken":');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: {
        code: 'INVALID_JSON',
        message: 'Malformed JSON request body',
      },
    });
  });

  it('hides internal error details on unexpected 500 errors', async () => {
    const response = await request(app).get('/api/v1/test/unexpected-error');

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An unexpected error occurred',
      },
    });
  });
});
