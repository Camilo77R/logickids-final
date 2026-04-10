/**
 * Schemas de validación para Autenticación.
 * ============================================
 * Usamos Zod v4 para validar los bodies de las requests
 * antes de que lleguen al controlador.
 *
 * Exporta:
 *   registerSchema — Validación para POST /api/auth/register
 *   loginSchema    — Validación para POST /api/auth/login
 */

import { z } from 'zod';

// ── Registro público: tutor o padre ───────────────────────────
// La DB oficial también soporta `admin`, pero ese rol es institucional.
// No se crea desde el registro público.
export const registerSchema = z.object({
  full_name: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'El nombre no puede superar 100 caracteres')
    .trim(),

  email: z
    .string()
    .email('Ingresa un correo electrónico válido')
    .toLowerCase()
    .trim(),

  password: z
    .string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .max(100),

  role: z
    .enum(['tutor', 'parent'], {
      error: 'El rol debe ser "tutor" o "parent"',
    })
    .default('tutor'),

  // Institución educativa — requerida para tutores, opcional para padres
  institution: z
    .string()
    .max(150)
    .trim()
    .optional()
    .nullable(),
});

// ── Login ─────────────────────────────────────────────────────
export const loginSchema = z.object({
  email: z
    .string()
    .email('Ingresa un correo electrónico válido')
    .toLowerCase()
    .trim(),

  password: z
    .string()
    .min(1, 'La contraseña es requerida'),
});
