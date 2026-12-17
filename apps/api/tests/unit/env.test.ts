import { describe, expect, it } from 'vitest';
import { parseCorsOrigins, parseEnv } from '../../src/config/env.js';

describe('parseEnv', () => {
  it('applies default values when optional variables are omitted', () => {
    const env = parseEnv({});

    expect(env).toEqual({
      NODE_ENV: 'development',
      PORT: 4000,
      HOST: '0.0.0.0',
      LOG_LEVEL: 'info',
      CORS_ORIGIN: 'http://localhost:5173',
    });
  });

  it('parses valid explicit environment variables', () => {
    const env = parseEnv({
      NODE_ENV: 'production',
      PORT: '8080',
      HOST: '127.0.0.1',
      LOG_LEVEL: 'warn',
      CORS_ORIGIN: 'https://talentbridge.et, https://admin.talentbridge.et',
    });

    expect(env).toEqual({
      NODE_ENV: 'production',
      PORT: 8080,
      HOST: '127.0.0.1',
      LOG_LEVEL: 'warn',
      CORS_ORIGIN: 'https://talentbridge.et, https://admin.talentbridge.et',
    });
  });

  it('throws on invalid NODE_ENV', () => {
    expect(() => parseEnv({ NODE_ENV: 'staging' })).toThrow(/Invalid environment configuration/);
  });

  it('throws on out-of-range PORT', () => {
    expect(() => parseEnv({ PORT: '70000' })).toThrow(/Invalid environment configuration/);
    expect(() => parseEnv({ PORT: '0' })).toThrow(/Invalid environment configuration/);
  });

  it('throws on empty CORS_ORIGIN', () => {
    expect(() => parseEnv({ CORS_ORIGIN: '   ' })).toThrow(/Invalid environment configuration/);
  });
});

describe('parseCorsOrigins', () => {
  it('splits and trims comma-separated origins', () => {
    expect(parseCorsOrigins('http://localhost:5173, https://app.example.com ')).toEqual([
      'http://localhost:5173',
      'https://app.example.com',
    ]);
  });
});
