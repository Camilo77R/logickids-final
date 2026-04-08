/**
 * Rutas de Estadísticas
 * GET /api/stats/child/:id         — Stats individuales
 * GET /api/stats/group/:groupId    — Stats del grupo
 */

import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.js';
import { childStats, groupStats, dashboardAlerts } from '../controllers/stats.controller.js';

const router = Router();
router.use(requireAuth);

router.get('/alerts', dashboardAlerts);
router.get('/child/:id', childStats);
router.get('/group/:groupId', groupStats);

export default router;
