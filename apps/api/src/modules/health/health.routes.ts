import { Router } from 'express';
import { getHealth, getLiveness, getReadiness } from './health.controller.js';

export function createHealthRouter(): Router {
  const router = Router();

  router.get('/', getHealth);
  router.get('/live', getLiveness);
  router.get('/ready', getReadiness);

  return router;
}
