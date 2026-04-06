/**
 * Rutas de Autenticación
 * POST  /api/auth/register  — Registro de tutor/padre
 * POST  /api/auth/login     — Login
 * GET   /api/auth/me        — Perfil del usuario autenticado (protegida)
 * PUT   /api/auth/me        — Actualizar perfil (protegida)
 */

import { Router } from 'express';
import { register, login, getMe, updateMe } from '../controllers/auth.controller.js';
import { requireAuth } from '../middlewares/auth.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', requireAuth, getMe);
router.put('/me', requireAuth, updateMe);

export default router;
