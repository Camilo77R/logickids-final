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
import { createRateLimit } from '../middlewares/rateLimit.js';

const router = Router();

const authLoginRateLimit = createRateLimit({
  keyPrefix: 'auth-login',
  windowMs: 60_000,
  maxRequests: 10,
  message: 'Demasiados intentos de inicio de sesión. Espera un momento antes de volver a intentar.',
});

const authRegisterRateLimit = createRateLimit({
  keyPrefix: 'auth-register',
  windowMs: 60_000,
  maxRequests: 5,
  message: 'Demasiados intentos de registro. Espera un momento antes de volver a intentar.',
});

router.post('/register', authRegisterRateLimit, register);
router.post('/login', authLoginRateLimit, login);
router.get('/me', requireAuth, getMe);
router.put('/me', requireAuth, updateMe);

export default router;
