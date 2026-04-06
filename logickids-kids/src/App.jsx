/**
 * App.jsx — Configuración del Router de la App para Niños.
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import { KidsProvider, useKids } from './context/KidsContext';

// Páginas
import CodeEntry from './pages/CodeEntry';
import KidsDashboard from './pages/KidsDashboard';
import Achievements from './pages/Achievements';
import KidsProfile from './pages/KidsProfile';

function PrivateRoute({ children }) {
  const { isAuthenticated, isLoading } = useKids();
  if (isLoading) return null;
  if (!isAuthenticated) return <Navigate to="/" replace />;
  return children;
}

function PublicRoute({ children }) {
  const { isAuthenticated, isLoading } = useKids();
  if (isLoading) return null;
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return children;
}

function RoutesConfig() {
  return (
    <Routes>
      <Route path="/" element={<PublicRoute><CodeEntry /></PublicRoute>} />
      
      <Route path="/dashboard" element={<PrivateRoute><KidsDashboard /></PrivateRoute>} />
      <Route path="/logros" element={<PrivateRoute><Achievements /></PrivateRoute>} />
      <Route path="/perfil" element={<PrivateRoute><KidsProfile /></PrivateRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <KidsProvider>
      <BrowserRouter>
        <RoutesConfig />
        <Toaster
          position="top-center"
          toastOptions={{
             style: {
               background: 'var(--surface-glass-solid)',
               color: 'var(--color-bg-start)',
               borderRadius: 'var(--radius-pill)',
               fontWeight: 800,
               fontSize: '1.1rem',
             },
             success: {
               iconTheme: { primary: 'var(--color-success)', secondary: '#fff' },
             },
             error: {
               iconTheme: { primary: 'var(--color-danger)', secondary: '#fff' },
             },
          }}
        />
      </BrowserRouter>
    </KidsProvider>
  );
}
