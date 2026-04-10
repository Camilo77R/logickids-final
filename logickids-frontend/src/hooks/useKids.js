/**
 * useKids
 * ==================================================
 * Ventanilla de acceso a la sesión infantil.
 *
 * POR QUÉ:
 * El provider administra el estado; este hook solo lo consume.
 * Esa separación hace el código más legible y más fácil de mantener.
 */

import { useContext } from 'react';
import { KidsContext } from '../context/KidsContext';

export const useKids = () => {
  const context = useContext(KidsContext);

  if (!context) {
    throw new Error('useKids debe usarse dentro de un <KidsProvider>');
  }

  return context;
};
