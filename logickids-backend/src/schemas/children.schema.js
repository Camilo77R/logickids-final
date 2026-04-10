/**
 * Schemas de validación para Niños (children).
 * ===============================================
 * Validaciones para crear y actualizar perfiles de niños.
 *
 * Reglas de negocio importantes:
 *   - Edad permitida en DB: 5-13 (rango amplio por niños adelantados/atrasados)
 *   - Rango objetivo del proyecto: 7-10
 *   - El frontend muestra advertencia suave si está fuera de 7-10
 *   - El schema de backend permite 5-13 sin bloquear
 *   - daily_limit_minutes: 5-120 minutos
 */

import { z } from 'zod';

// ── Crear niño ────────────────────────────────────────────────
export const createChildSchema = z.object({
  name: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'El nombre no puede superar 100 caracteres')
    .trim(),

  age: z
    .number()
    .int('La edad debe ser un número entero')
    .min(5, 'La edad mínima es 5 años')
    .max(13, 'La edad máxima es 13 años'),

  // Color hex del avatar — el niño lo personaliza desde la app
  avatar_color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'El color del avatar debe ser un hex válido (ej: #3B82F6)')
    .default('#3B82F6'),

  // Límite diario en minutos — el tutor/padre lo configura
  daily_limit_minutes: z
    .number()
    .int()
    .min(5, 'El límite mínimo es 5 minutos')
    .max(120, 'El límite máximo es 120 minutos')
    .default(30),

  // group_id — si no se pasa, se usa el grupo por defecto del tutor
  group_id: z.uuid('group_id debe ser un UUID válido').optional(),
});

// ── Actualizar niño (todos los campos son opcionales) ─────────
export const updateChildSchema = z.object({
  name: z
    .string()
    .min(2)
    .max(100)
    .trim()
    .optional(),

  age: z
    .number()
    .int()
    .min(5)
    .max(13)
    .optional(),

  avatar_color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/)
    .optional(),

  daily_limit_minutes: z
    .number()
    .int()
    .min(5)
    .max(120)
    .optional(),
});

// ── Login de niño (por código) ────────────────────────────────
export const childLoginSchema = z.object({
  access_code: z
    .string()
    .length(6, 'El código debe tener exactamente 6 caracteres')
    .toUpperCase()
    .trim(),
});

// ── Actualización pública simple del niño (perfil en app kids) ────────────
export const childProfileUpdateSchema = z.object({
  access_code: z
    .string()
    .length(6, 'El código debe tener exactamente 6 caracteres')
    .toUpperCase()
    .trim(),

  avatar_color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'El color del avatar debe ser un hex válido (ej: #3B82F6)'),
});
