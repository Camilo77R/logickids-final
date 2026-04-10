/**
 * KidsContext.jsx
 * ==================================================
 * Contexto de Sesión Simplificada para Niños.
 * Permite mantener al niño "logueado" con su código access_code,
 * separado del login del Tutor (que usa JWT).
 * 
 * Código Limpio y comentado para programadores junior.
 */

import { createContext, useCallback, useState, useEffect } from 'react';
import api from '../api/axios';

// 1. Iniciamos el contexto vacío
const KidsContext = createContext(null);

export const KidsProvider = ({ children }) => {
  // 2. Estado para el niño actual, intentando recuperarlo de localStorage por defecto.
  const [childData, setChildData] = useState(() => {
    try {
      const stored = localStorage.getItem('lk_child');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [isLoading, setIsLoading] = useState(true);

  /**
   * Refresca el estado real del niño desde la base de datos.
   *
   * POR QUÉ:
   * El dashboard infantil debe seguir visible aunque el aula esté cerrada.
   * Lo único que cambia es si el botón de jugar se habilita o no.
   */
  const refreshChildSession = useCallback(async () => {
    const code = localStorage.getItem('lk_access_code');
    if (!code) {
      setChildData(null);
      return null;
    }

    const res = await api.post('/children/login', { access_code: code });
    const { child } = res.data.data;

    setChildData(child);
    localStorage.setItem('lk_child', JSON.stringify(child));

    return child;
  }, []);

  // 3. Efecto para validar el código en el backend de nuevo cuando la app arranca
  useEffect(() => {
    const refreshData = async () => {
      if (!localStorage.getItem('lk_access_code')) {
        setIsLoading(false);
        return;
      }

      try {
        await refreshChildSession();
      } catch {
        // Si el código ya no es válido, borramos sesiones fantasmas
        localStorage.removeItem('lk_access_code');
        localStorage.removeItem('lk_child');
        setChildData(null);
      } finally {
        setIsLoading(false);
      }
    };
    refreshData();
  }, [refreshChildSession]);

  useEffect(() => {
    if (!childData?.access_code) return undefined;

    const intervalId = window.setInterval(() => {
      refreshChildSession().catch(() => {
        // Si falla el polling, mantenemos el último estado válido
        // para no sacar al niño del dashboard por un error transitorio.
      });
    }, 15000);

    return () => window.clearInterval(intervalId);
  }, [childData?.access_code, refreshChildSession]);

  // 4. Función para iniciar sesión (guardar código y datos)
  const loginChild = useCallback((child) => {
    setChildData(child);
    localStorage.setItem('lk_access_code', child.access_code);
    localStorage.setItem('lk_child', JSON.stringify(child));
  }, []);

  // 5. Función para cerrar sesión (salir de la vista de niños)
  const logoutChild = useCallback(() => {
    setChildData(null);
    localStorage.removeItem('lk_access_code');
    localStorage.removeItem('lk_child');
  }, []);

  // Valores expuestos a los componentes
  const value = {
    child: childData,
    isAuthenticated: !!childData,
    isLoading,
    loginChild,
    logoutChild,
    refreshChildSession,
  };

  return <KidsContext.Provider value={value}>{children}</KidsContext.Provider>;
};

export { KidsContext };
