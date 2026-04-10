/**
 * Rutas de Niños (Children)
 * POST   /api/children/login    — Login del niño por código (público)
 * PATCH  /api/children/profile  — Actualizar perfil básico del niño por código (público)
 * GET    /api/children          — Listar niños del tutor (protegida)
 * POST   /api/children          — Agregar niño (protegida)
 * PUT    /api/children/:id      — Actualizar niño (protegida)
 * DELETE /api/children/:id      — Eliminar niño (protegida)
 * GET    /api/children/:id/code — Ver código del niño (protegida)
 */

import { Router } from 'express';
import {
  listChildren,
  addChild,
  editChild,
  removeChild,
  revealChildCode,
  childLogin,
  updateSessionStatus,
  updateChildProfile,
  updateAllSessionsStatus,
} from '../controllers/children.controller.js';
import { requireAuth } from '../middlewares/auth.js';
import { createRateLimit } from '../middlewares/rateLimit.js';

const router = Router();

const childLoginRateLimit = createRateLimit({
  keyPrefix: 'child-login',
  windowMs: 60_000,
  maxRequests: 10,
  message: 'Demasiados intentos de ingreso. Espera un momento antes de volver a intentar.',
});

const childProfileRateLimit = createRateLimit({
  keyPrefix: 'child-profile',
  windowMs: 60_000,
  maxRequests: 20,
  message: 'Demasiados intentos seguidos. Espera un momento antes de volver a cambiar el perfil.',
});

// Ruta pública: el niño ingresa con su código desde la app
router.post('/login', childLoginRateLimit, childLogin);
router.patch('/profile', childProfileRateLimit, updateChildProfile);

// Rutas protegidas (requieren JWT del tutor/padre)
router.use(requireAuth);

router.get('/', listChildren);
router.post('/', addChild);
router.post('/session/bulk', updateAllSessionsStatus);
router.put('/:id', editChild);
router.delete('/:id', removeChild);
router.get('/:id/code', revealChildCode);
router.post('/:id/session', updateSessionStatus);

export default router;
