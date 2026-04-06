/**
 * Auth Controller — Maneja requests/responses de autenticación.
 * ==============================================================
 * Los controladores son finos: validan input con Zod,
 * llaman al servicio y formatean la respuesta.
 * Toda la lógica de negocio vive en auth.service.js.
 */

import { registerSchema, loginSchema } from '../schemas/auth.schema.js';
import {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
} from '../services/auth.service.js';

/**
 * POST /api/auth/register
 * Registra un nuevo tutor o padre y retorna JWT inmediatamente.
 * (No redirige a login — la sesión queda activa tras el registro)
 */
export const register = async (req, res, next) => {
  try {
    // Validar body con Zod (lanza ZodError si falla → capturado por errorHandler)
    const validatedData = registerSchema.parse(req.body);

    const { user, token } = await registerUser(validatedData);

    res.status(201).json({
      success: true,
      message: '¡Cuenta creada exitosamente!',
      data: { user, token },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/auth/login
 * Autentica usuario y retorna JWT.
 */
export const login = async (req, res, next) => {
  try {
    const validatedData = loginSchema.parse(req.body);

    const { user, token } = await loginUser(validatedData);

    res.json({
      success: true,
      message: 'Inicio de sesión exitoso',
      data: { user, token },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/auth/me
 * Retorna el perfil del usuario autenticado.
 * Útil para que el frontend rehidrate el estado de sesión.
 * Requiere: requireAuth middleware
 */
export const getMe = async (req, res, next) => {
  try {
    const user = await getUserProfile(req.user.id);

    res.json({
      success: true,
      data: { user },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/auth/me
 * Actualiza perfil del usuario autenticado (nombre, institución).
 * Requiere: requireAuth middleware
 */
export const updateMe = async (req, res, next) => {
  try {
    const { full_name, institution } = req.body;

    const user = await updateUserProfile(req.user.id, { full_name, institution });

    res.json({
      success: true,
      message: 'Perfil actualizado',
      data: { user },
    });
  } catch (err) {
    next(err);
  }
};
