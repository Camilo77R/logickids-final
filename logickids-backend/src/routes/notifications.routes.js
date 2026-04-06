/**
 * Rutas de Notificaciones
 * GET   /api/notifications           — Feed de actividad
 * PATCH /api/notifications/read-all  — Marcar todas como leídas
 * PATCH /api/notifications/:id/read  — Marcar una como leída
 */

import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.js';
import {
  getNotifications,
  markAsRead,
  markAllAsRead,
} from '../controllers/notifications.controller.js';

const router = Router();
router.use(requireAuth);

router.get('/', getNotifications);
router.patch('/read-all', markAllAsRead);
router.patch('/:id/read', markAsRead);

export default router;
