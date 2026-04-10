/**
 * LogicKids Backend — Entry Point
 * =================================
 * Configura Express, middlewares globales (CORS, JSON)
 * y monta todas las rutas de la API en /api/*.
 *
 * Puerto: process.env.PORT || 3001
 */

import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import { env } from './config/env.js';
import { errorHandler } from './middlewares/errorHandler.js';

// ── Rutas ────────────────────────────────────────────────────
import authRoutes from './routes/auth.routes.js';
import childrenRoutes from './routes/children.routes.js';
import groupsRoutes from './routes/groups.routes.js';
import statsRoutes from './routes/stats.routes.js';
import notificationsRoutes from './routes/notifications.routes.js';

const app = express();

// ── Middlewares globales ──────────────────────────────────────

// CORS: permite peticiones desde los frontends configurados
const allowedOrigins = env.CORS_ORIGIN.split(',').map((o) => o.trim());
app.use(
  cors({
    origin: (origin, callback) => {
      // Permite curl/Postman (sin origin) en desarrollo
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS bloqueado para: ${origin}`));
      }
    },
    credentials: true,
  })
);

app.use(express.json()); // Parsear body JSON
app.use(express.urlencoded({ extended: true }));

// ── Health check (para verificar que el servidor está vivo) ───
app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    message: 'Servicio disponible',
    data: {
      status: 'ok',
      version: '0.1.0',
      timestamp: new Date().toISOString(),
    },
  });
});

// ── Rutas de la API ───────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/children', childrenRoutes);
app.use('/api/groups', groupsRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/notifications', notificationsRoutes);

// ── 404 para rutas no encontradas ────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Ruta no encontrada' });
});

// ── Manejador global de errores (siempre al final) ────────────
app.use(errorHandler);

// ── Arrancar servidor ─────────────────────────────────────────
app.listen(env.PORT, '0.0.0.0', () => {
  console.log(`\n✅  LogicKids API lista en http://127.0.0.1:${env.PORT}`);
  console.log(`    Entorno  : ${env.NODE_ENV}`);
  console.log(`    CORS     : ${env.CORS_ORIGIN}\n`);
});

export default app;
