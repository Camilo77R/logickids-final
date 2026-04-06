/**
 * KidsContext — Estado global del niño en la app.
 * ==================================================
 * Maneja el almacenamiento del código y datos del niño,
 * similar a la sesión, pero simplificado.
 */

import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const KidsContext = createContext(null);

export const KidsProvider = ({ children }) => {
  const [childData, setChildData] = useState(() => {
    try {
      const stored = localStorage.getItem('lk_child');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [isLoading, setIsLoading] = useState(true);

  // Al cargar, intentar recuperar sesión.
  useEffect(() => {
    const refreshData = async () => {
      const code = localStorage.getItem('lk_access_code');
      if (!code) {
        setIsLoading(false);
        return;
      }
      try {
        const res = await api.post('/children/login', { access_code: code });
        const { child } = res.data.data;
        setChildData(child);
        localStorage.setItem('lk_child', JSON.stringify(child));
      } catch (err) {
        localStorage.removeItem('lk_access_code');
        localStorage.removeItem('lk_child');
        setChildData(null);
      } finally {
        setIsLoading(false);
      }
    };
    refreshData();
  }, []);

  const loginChild = (child) => {
    setChildData(child);
    localStorage.setItem('lk_access_code', child.access_code);
    localStorage.setItem('lk_child', JSON.stringify(child));
  };

  const logoutChild = () => {
    setChildData(null);
    localStorage.removeItem('lk_access_code');
    localStorage.removeItem('lk_child');
  };

  const value = {
    child: childData,
    isAuthenticated: !!childData,
    isLoading,
    loginChild,
    logoutChild,
  };

  return <KidsContext.Provider value={value}>{children}</KidsContext.Provider>;
};

export const useKids = () => {
  const context = useContext(KidsContext);
  if (!context) throw new Error('useKids debe usarse dentro de <KidsProvider>');
  return context;
};
