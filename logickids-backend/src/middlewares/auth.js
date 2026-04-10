/**
 * Middleware de Autenticación JWT.
 * ==================================
 * requireAuth — Verifica el token Bearer en Authorization header.
 *   Si es válido: adjunta req.user = { id, email, role } y llama next().
 *   Si no: responde 401 inmediatamente.
 *
 * requireRole(...roles) — Factory que crea un middleware que
 *   verifica que req.user.role esté en la lista de roles permitidos.
 *
 * Uso en rutas:
 *   router.get('/perfil', requireAuth, miControlador)
 *   router.delete('/admin', requireAuth, requireRole('tutor'), miControlador)
 */

import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

/**
 * Verifica JWT y adjunta el payload decodificado a req.user.
 */
export const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // El header debe ser: "Authorization: Bearer <token>"
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Token de acceso requerido',
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    // Verifica firma y expiración
    const payload = jwt.verify(token, env.JWT_SECRET);

    // Adjunta datos del usuario a la request para usarlos en controladores
    req.user = {
      id: payload.id,
      email: payload.email,
      role: payload.role,
    };

    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: err.name === 'TokenExpiredError' ? 'Sesión expirada' : 'Token inválido',
    });
  }
};

/**
 * Factory de middleware de roles.
 * Uso: requireRole('tutor') o requireRole('tutor', 'parent')
 *
 * Siempre usar DESPUÉS de requireAuth, ya que depende de req.user.
 */
export const requireRole = (...roles) =>
  (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'No tienes permisos para esta acción',
      });
    }
    next();
  };
