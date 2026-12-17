import type { ErrorRequestHandler } from 'express';
import type { Logger } from 'pino';
import { ZodError } from 'zod';
import { AppError } from '../errors.js';
import type { ErrorResponseBody } from '../types/api-response.js';

function isJsonSyntaxError(err: unknown): err is SyntaxError & { status?: number } {
  return err instanceof SyntaxError && 'body' in err;
}

/**
 * Creates the Express centralized error-handling middleware.
 */
export function createErrorHandler(logger: Logger): ErrorRequestHandler {
  return (err: unknown, req, res, next) => {
    if (res.headersSent) {
      next(err);
      return;
    }

    if (err instanceof AppError) {
      if (err.statusCode >= 500) {
        logger.error({ err, path: req.originalUrl, method: req.method }, err.message);
      } else {
        logger.warn(
          { code: err.code, statusCode: err.statusCode, path: req.originalUrl, method: req.method },
          err.message,
        );
      }

      const body: ErrorResponseBody = {
        error: {
          code: err.code,
          message: err.message,
          ...(err.details !== undefined ? { details: err.details } : {}),
        },
      };
      res.status(err.statusCode).json(body);
      return;
    }

    if (err instanceof ZodError) {
      const details = err.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      }));
      logger.warn({ path: req.originalUrl, method: req.method, details }, 'Validation failed');

      const body: ErrorResponseBody = {
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Request validation failed',
          details,
        },
      };
      res.status(400).json(body);
      return;
    }

    if (isJsonSyntaxError(err)) {
      logger.warn({ path: req.originalUrl, method: req.method }, 'Malformed JSON payload');
      const body: ErrorResponseBody = {
        error: {
          code: 'INVALID_JSON',
          message: 'Malformed JSON request body',
        },
      };
      res.status(400).json(body);
      return;
    }

    logger.error({ err, path: req.originalUrl, method: req.method }, 'Unhandled internal error');
    const body: ErrorResponseBody = {
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An unexpected error occurred',
      },
    };
    res.status(500).json(body);
  };
}
