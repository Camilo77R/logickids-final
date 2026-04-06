/**
 * Cliente de Supabase (Singleton).
 * ==================================
 * Usamos la SERVICE ROLE KEY en el backend — tiene acceso
 * completo a la DB saltando las políticas RLS.
 *
 * ⚠️  Esta key NUNCA debe ir al frontend ni al cliente.
 *
 * Se crea una sola instancia y se reutiliza en toda la app
 * para no abrir múltiples conexiones innecesariamente.
 */

import { createClient } from '@supabase/supabase-js';
import { env } from './env.js';

export const supabase = createClient(
  env.SUPABASE_URL,
  env.SUPABASE_SERVICE_KEY,
  {
    auth: {
      // En el backend no necesitamos que Supabase maneje sesiones
      // — eso lo hacemos nosotros con JWT propio.
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);
