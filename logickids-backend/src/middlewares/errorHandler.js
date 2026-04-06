/**
 * Manejador Global de Errores de Express.
 * ==========================================
 * Captura todos los errores pasados con next(err) en cualquier
 * controlador o middleware, y los convierte en respuestas JSON
 * limpias y consistentes.
 *
 * Formatos de respuesta:
 *   { success: false, message: "mensaje" }               ← error simple
 *   { success: false, message: "msg", details: [...] }   ← error con detalles (Zod)
 *
 * Siempre debe ser el ÚLTIMO middleware en server.js:
 *   app.use(errorHandler)
 */

import { ZodError } from 'zod';

export const errorHandler = (err, req, res, _next) => {
  // Log para debugging en servidor (no se expone al cliente)
  console.error(`[ERROR] ${req.method} ${req.path}`);
  console.error(`        ${err.message || err}`);

  // ── Errores de validación Zod ─────────────────────────────
  // Se lanzan cuando usamos schema.parse() en controladores
  if (err instanceof ZodError) {
    const details = err.errors.map(
      (e) => `${e.path.join('.')}: ${e.message}`
    );
    return res.status(400).json({
      success: false,
      message: 'Datos inválidos en la solicitud',
      details,
    });
  }

  // ── Violación de unicidad en Supabase/PostgreSQL ──────────
  // Código 23505 = unique_violation (ej: email ya registrado)
  if (err.code === '23505') {
    return res.status(409).json({
      success: false,
      message: 'Ya existe un registro con esos datos',
    });
  }

  // ── Error personalizado con status ────────────────────────
  // Útil para lanzar errores desde servicios: const e = new Error('msg'); e.status = 404; throw e;
  const status = err.status || err.statusCode || 500;

  res.status(status).json({
    success: false,
    message: err.message || 'Error interno del servidor',
  });
};
