/**
 * Rutas de Niños (Children)
 * POST   /api/children/login    — Login del niño por código (público)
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
} from '../controllers/children.controller.js';
import { requireAuth } from '../middlewares/auth.js';

const router = Router();

// Ruta pública: el niño ingresa con su código desde la app
router.post('/login', childLogin);

// Rutas protegidas (requieren JWT del tutor/padre)
router.use(requireAuth);

router.get('/', listChildren);
router.post('/', addChild);
router.put('/:id', editChild);
router.delete('/:id', removeChild);
router.get('/:id/code', revealChildCode);
router.post('/:id/session', updateSessionStatus);

export default router;
