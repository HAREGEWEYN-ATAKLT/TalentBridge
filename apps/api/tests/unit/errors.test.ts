import { describe, expect, it } from 'vitest';
import {
  AppError,
  BadRequestError,
  ConflictError,
  ForbiddenError,
  NotFoundError,
  UnauthorizedError,
  ValidationError,
} from '../../src/common/errors.js';

describe('AppError hierarchy', () => {
  it('creates operational errors with expected status codes and codes', () => {
    const cases = [
      { err: new BadRequestError('Invalid input'), status: 400, code: 'BAD_REQUEST' },
      { err: new UnauthorizedError(), status: 401, code: 'UNAUTHORIZED' },
      { err: new ForbiddenError(), status: 403, code: 'FORBIDDEN' },
      { err: new NotFoundError(), status: 404, code: 'NOT_FOUND' },
      { err: new ConflictError('Duplicate'), status: 409, code: 'CONFLICT' },
      { err: new ValidationError('Invalid fields', [{ field: 'email' }]), status: 422, code: 'VALIDATION_ERROR' },
    ];

    for (const item of cases) {
      expect(item.err).toBeInstanceOf(AppError);
      expect(item.err.statusCode).toBe(item.status);
      expect(item.err.code).toBe(item.code);
      expect(item.err.isOperational).toBe(true);
    }
  });
});
