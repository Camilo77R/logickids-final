/**
 * Validación de variables de entorno con Zod.
 * =============================================
 * El servidor falla inmediatamente al arrancar si falta
 * alguna variable crítica — mejor un error claro al inicio
 * que un crash misterioso en producción.
 *
 * Exporta `env` tipado para usar en toda la app sin
 * necesidad de acceder a process.env directamente.
 */

import { z } from 'zod';

const envSchema = z.object({
  // Entorno de ejecución
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),

  // Puerto del servidor
  PORT: z.coerce.number().default(3001),

  // ── Supabase ──────────────────────────────────────────────
  SUPABASE_URL: z.url('SUPABASE_URL debe ser una URL válida'),
  SUPABASE_SERVICE_KEY: z.string().min(1, 'SUPABASE_SERVICE_KEY es requerido'),

  // ── JWT ───────────────────────────────────────────────────
  JWT_SECRET: z
    .string()
    .min(32, 'JWT_SECRET debe tener al menos 32 caracteres'),
  JWT_EXPIRES_IN: z.string().default('7d'),

  // ── CORS ──────────────────────────────────────────────────
  // Puede ser una URL o varias separadas por coma:
  // "http://localhost:5173,http://localhost:5174"
  CORS_ORIGIN: z.string().default('http://localhost:5173'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('\n❌  Variables de entorno inválidas o faltantes:\n');
  const errors = parsed.error.flatten().fieldErrors;
  Object.entries(errors).forEach(([field, msgs]) => {
    console.error(`   ${field}: ${msgs.join(', ')}`);
  });
  console.error('\n   Revisa tu archivo .env (copia de .env.example)\n');
  process.exit(1);
}

export const env = parsed.data;
