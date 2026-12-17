import 'dotenv/config';
import { createApp } from './app.js';
import { getEnv } from './config/env.js';
import { createLogger } from './infrastructure/logging/logger.js';

const env = getEnv();
const logger = createLogger(env);
const app = createApp({ env, logger });

const server = app.listen(env.PORT, env.HOST, () => {
  logger.info({ host: env.HOST, port: env.PORT, env: env.NODE_ENV }, 'TalentBridge API listening');
});

function shutdown(signal: string): void {
  logger.info({ signal }, 'Shutdown signal received, closing HTTP server');
  server.close((err) => {
    if (err) {
      logger.error({ err }, 'Error while closing HTTP server');
      process.exit(1);
    }
    logger.info('HTTP server closed cleanly');
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
