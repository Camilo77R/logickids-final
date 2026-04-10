/**
 * Instancia de Axios para el Portal del Tutor.
 * ===============================================
 * - Base URL apunta al backend Express en localhost:3001
 * - Interceptor de request: adjunta JWT automáticamente de localStorage
 * - Interceptor de response: maneja expiración de sesión (401)
 *
 * Uso:
 *   import api from '../api/axios';
 *   const res = await api.get('/children');
 */

import axios from 'axios';

// URL base del backend — se puede sobrescribir con variable de entorno de Vite
const BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:3001/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10 segundos máximo por request
  headers: {
    'Content-Type': 'application/json',
  },
});

// ── Interceptor de REQUEST ────────────────────────────────────
// Agrega el token JWT en cada request automáticamente
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('lk_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Interceptor de RESPONSE ───────────────────────────────────
// Si el servidor responde 401 (token expirado/inválido),
// limpiamos el storage y redirigimos al login.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const hasTutorSession = Boolean(localStorage.getItem('lk_token'));
    const isKidsRoute = window.location.pathname.startsWith('/jugar');

    if (error.response?.status === 401 && hasTutorSession && !isKidsRoute) {
      // Limpiar sesión local
      localStorage.removeItem('lk_token');
      localStorage.removeItem('lk_user');
      // Redirigir al login (sin usar React Router — funciona desde cualquier contexto)
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
