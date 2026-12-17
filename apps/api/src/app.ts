import cors from 'cors';
import express, { Router, type Express } from 'express';
import helmet from 'helmet';
import type { Logger } from 'pino';
import { pinoHttp } from 'pino-http';
import { createErrorHandler } from './common/middleware/error-handler.js';
import { notFoundHandler } from './common/middleware/not-found.js';
import { getEnv, parseCorsOrigins, type Env } from './config/env.js';
import { createLogger } from './infrastructure/logging/logger.js';
import { createHealthRouter } from './modules/health/index.js';

export interface CreateAppOptions {
  env?: Env;
  logger?: Logger;
  configureRoutes?: (apiV1Router: Router) => void;
}

/**
 * Builds and configures the Express 5 application without binding to a network port.
 */
export function createApp(options: CreateAppOptions = {}): Express {
  const env = options.env ?? getEnv();
  const logger = options.logger ?? createLogger(env);
  const allowedOrigins = parseCorsOrigins(env.CORS_ORIGIN);

  const app = express();

  app.disable('x-powered-by');
  app.use(helmet());
  app.use(
    cors({
      origin: allowedOrigins,
      credentials: true,
    }),
  );
  app.use(express.json({ limit: '100kb' }));
  app.use(pinoHttp({ logger }));

  const apiV1Router = Router();
  apiV1Router.use('/health', createHealthRouter());

  if (options.configureRoutes) {
    options.configureRoutes(apiV1Router);
  }

  app.use('/api/v1', apiV1Router);

  app.use(notFoundHandler);
  app.use(createErrorHandler(logger));

  return app;
}
