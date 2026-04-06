/**
 * AuthContext — Estado global de autenticación del tutor/padre.
 * ==============================================================
 * Provee:
 *   user         — Objeto del usuario autenticado (null si no hay sesión)
 *   token        — JWT almacenado en localStorage
 *   isLoading    — true mientras verifica sesión al cargar la app
 *   isAuthenticated — true si hay sesión activa
 *   login(data)  — Guarda token y user tras login exitoso
 *   logout()     — Limpia token y redirige al login
 *   updateUser() — Actualiza datos del usuario en contexto
 *
 * Uso:
 *   const { user, login, logout } = useAuth();
 */

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

// Creamos el contexto con valor por defecto null
const AuthContext = createContext(null);

/**
 * AuthProvider — Envuelve la app y provee el estado de autenticación.
 * Se encarga de rehidratar la sesión desde localStorage al cargar.
 */
export const AuthProvider = ({ children }) => {
  // Intentar rehidratar desde localStorage
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('lk_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem('lk_token'));
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Al montar: verificar que el token almacenado sigue siendo válido
   * haciendo un GET /auth/me. Si falla, limpiamos la sesión.
   */
  useEffect(() => {
    const verifySession = async () => {
      const storedToken = localStorage.getItem('lk_token');

      if (!storedToken) {
        setIsLoading(false);
        return;
      }

      try {
        const res = await api.get('/auth/me');
        setUser(res.data.data.user);
      } catch {
        // Token inválido o expirado — limpiar sesión
        localStorage.removeItem('lk_token');
        localStorage.removeItem('lk_user');
        setUser(null);
        setToken(null);
      } finally {
        setIsLoading(false);
      }
    };

    verifySession();
  }, []);

  /**
   * Guardar sesión tras login o registro exitoso.
   * @param {{ user: object, token: string }} sessionData
   */
  const login = useCallback((sessionData) => {
    const { user: newUser, token: newToken } = sessionData;

    // Persistir en localStorage
    localStorage.setItem('lk_token', newToken);
    localStorage.setItem('lk_user', JSON.stringify(newUser));

    setUser(newUser);
    setToken(newToken);
  }, []);

  /**
   * Cerrar sesión — limpia estado y localStorage.
   */
  const logout = useCallback(() => {
    localStorage.removeItem('lk_token');
    localStorage.removeItem('lk_user');
    setUser(null);
    setToken(null);
  }, []);

  /**
   * Actualizar datos del usuario en contexto (tras editar perfil).
   * @param {object} updatedUser
   */
  const updateUser = useCallback((updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('lk_user', JSON.stringify(updatedUser));
  }, []);

  const value = {
    user,
    token,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Hook para consumir el AuthContext.
 * Lanza error si se usa fuera de AuthProvider.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  }
  return context;
};
