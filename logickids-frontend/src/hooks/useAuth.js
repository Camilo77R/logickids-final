/**
 * useAuth
 * ==================================================
 * Ventanilla de acceso al estado global del tutor/padre.
 *
 * POR QUÉ:
 * Mantener el hook separado del provider evita mezclar
 * la definición del contexto con su consumo y reduce
 * advertencias del tooling de React.
 */

import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  }

  return context;
};
