/**
 * App.jsx — Configuración Unificada del Router (Tutor + Niños)
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import { AuthProvider } from './context/AuthContext';
import { KidsProvider } from './context/KidsContext';
import { useAuth } from './hooks/useAuth';

// Layouts
import AppLayout from './components/layout/AppLayout';
import KidsLayout from './components/layout/KidsLayout';

// Páginas del Tutor (Públicas)
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';

// Páginas del Tutor (Privadas)
import Dashboard from './pages/Dashboard';
import MyGroup from './pages/MyGroup';
import ChildStats from './pages/ChildStats';
import GroupStats from './pages/GroupStats';
import Profile from './pages/Profile';

// Páginas de los Niños
import CodeEntry from './pages/kids/CodeEntry';
import KidsDashboard from './pages/kids/KidsDashboard';
import Achievements from './pages/kids/Achievements';
import KidsProfile from './pages/kids/KidsProfile';

/**
 * Wrapper para rutas privadas (Tutor)
 */
function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

/**
 * Wrapper para rutas públicas (Tutor)
 */
function PublicRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) return null;
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return children;
}

function RoutesConfig() {
  return (
    <Routes>
      {/* ============================== */}
      {/* PORTAL DEL TUTOR / ADULTOS     */}
      {/* ============================== */}
      
      {/* Públicas */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

      {/* Privadas */}
      <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/grupo" element={<MyGroup />} />
        <Route path="/grupo/:id" element={<ChildStats />} />
        <Route path="/estadisticas" element={<GroupStats />} />
        <Route path="/perfil" element={<Profile />} />
      </Route>


      {/* ============================== */}
      {/* PORTAL INTERACTIVO DE NIÑOS    */}
      {/* ============================== */}
      
      {/* Acceso público para niño (ingresar código) */}
      <Route path="/jugar" element={<CodeEntry />} />

      {/* Acceso privado para niño (su panel protegido) */}
      <Route element={<KidsLayout />}>
         <Route path="/jugar/dashboard" element={<KidsDashboard />} />
         <Route path="/jugar/logros" element={<Achievements />} />
         <Route path="/jugar/perfil" element={<KidsProfile />} />
      </Route>


      {/* Fallback general */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <KidsProvider>
        <BrowserRouter>
          <RoutesConfig />
          {/* Toaster unificado (adapta colores según componente que lo llama, el scope previene choques) */}
          <Toaster position="bottom-right" />
        </BrowserRouter>
      </KidsProvider>
    </AuthProvider>
  );
}
