/**
 * Axios Instance — Kids App
 * =====================================
 * Este cliente no usa JWT, ya que los niños inician sesión 
 * usando su código de acceso único.
 */

import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
