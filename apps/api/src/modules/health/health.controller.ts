import type { Request, Response } from 'express';

/**
 * Returns general service health metadata.
 */
export function getHealth(_req: Request, res: Response): void {
  res.status(200).json({
    status: 'ok',
    service: 'talentbridge-api',
    version: 'v1',
    timestamp: new Date().toISOString(),
  });
}

/**
 * Returns process liveness status.
 */
export function getLiveness(_req: Request, res: Response): void {
  res.status(200).json({
    status: 'ok',
  });
}

/**
 * Returns readiness status. Database connectivity is not yet wired in Milestone 1,
 * so this endpoint intentionally reports not_ready until Milestone 2 adds Prisma checks.
 */
export function getReadiness(_req: Request, res: Response): void {
  res.status(503).json({
    status: 'not_ready',
    checks: {
      database: 'not_configured',
    },
  });
}
