/**
 * Children Controller — CRUD de niños.
 * ========================================
 * Maneja las requests HTTP y delega al children.service.
 */

import {
  createChildSchema,
  updateChildSchema,
  childLoginSchema,
  childProfileUpdateSchema,
} from '../schemas/children.schema.js';

import {
  getChildrenByUser,
  createChild,
  updateChild,
  deleteChild,
  getChildCode,
  findChildByCode,
  toggleChildSession,
  updateChildAvatarByCode,
  toggleAllChildrenSessions,
} from '../services/children.service.js';
import { assertBooleanField } from '../utils/validation.js';

/**
 * GET /api/children
 * Lista todos los niños del tutor autenticado.
 */
export const listChildren = async (req, res, next) => {
  try {
    const children = await getChildrenByUser(req.user.id);

    res.json({
      success: true,
      data: { children, total: children.length },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/children
 * Agrega un nuevo niño al grupo del tutor.
 * El access_code se genera automáticamente en PostgreSQL via trigger.
 */
export const addChild = async (req, res, next) => {
  try {
    const validatedData = createChildSchema.parse(req.body);
    const child = await createChild(req.user.id, validatedData);

    res.status(201).json({
      success: true,
      message: `¡${child.name} agregado exitosamente!`,
      data: { child },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/children/:id
 * Actualiza nombre, edad o límite diario de un niño.
 */
export const editChild = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validatedData = updateChildSchema.parse(req.body);

    const child = await updateChild(id, req.user.id, validatedData);

    res.json({
      success: true,
      message: 'Datos actualizados',
      data: { child },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/children/:id
 * Eliminación suave (is_active = false).
 * Los datos históricos se conservan.
 */
export const removeChild = async (req, res, next) => {
  try {
    const { id } = req.params;
    await deleteChild(id, req.user.id);

    res.json({
      success: true,
      message: 'Niño eliminado del grupo',
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/children/:id/code
 * Retorna el access_code del niño (para el sistema show/hide del tutor).
 */
export const revealChildCode = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { access_code } = await getChildCode(id, req.user.id);

    res.json({
      success: true,
      data: { access_code },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/children/login
 * Login del niño desde la app móvil usando su código.
 * No requiere autenticación de tutor — es el endpoint público del niño.
 */
export const childLogin = async (req, res, next) => {
  try {
    const { access_code } = childLoginSchema.parse(req.body);
    const child = await findChildByCode(access_code);
    const classroomMessage = child.is_session_active
      ? `¡Hola ${child.name}! El aula está abierta y ya puedes jugar.`
      : `¡Hola ${child.name}! Ya entraste a tu dashboard, pero debes esperar a que tu tutor abra el aula.`;

    res.json({
      success: true,
      message: classroomMessage,
      data: { child },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * PATCH /api/children/profile
 * Actualiza una personalización simple del niño usando su access_code.
 */
export const updateChildProfile = async (req, res, next) => {
  try {
    const { access_code, avatar_color } = childProfileUpdateSchema.parse(req.body);
    const child = await updateChildAvatarByCode(access_code, avatar_color);

    res.json({
      success: true,
      message: 'Color del avatar actualizado',
      data: { child },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/children/:id/session
 * Abre o cierra la sesión de un niño (supervisión del tutor).
 */
export const updateSessionStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { active } = req.body; // boolean
    assertBooleanField(active, 'active');

    const child = await toggleChildSession(id, req.user.id, active);

    res.json({
      success: true,
      message: active ? 'Sesión abierta. ¡El niño ya puede jugar!' : 'Sesión cerrada.',
      data: { child },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/children/session/bulk
 * Abre o cierra la sesión de todos los niños del tutor autenticado.
 */
export const updateAllSessionsStatus = async (req, res, next) => {
  try {
    const { active } = req.body;
    assertBooleanField(active, 'active');

    const result = await toggleAllChildrenSessions(req.user.id, active);

    res.json({
      success: true,
      message: active
        ? 'Sesiones abiertas para todo el grupo'
        : 'Sesiones cerradas para todo el grupo',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};
