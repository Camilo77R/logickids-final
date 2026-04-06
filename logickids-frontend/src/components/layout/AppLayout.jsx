/**
 * AppLayout — Layout principal del portal del tutor.
 * ====================================================
 * Sidebar fijo a la izquierda + Header + contenido principal.
 * Todas las páginas privadas usan este layout.
 */

import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function AppLayout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar fijo */}
      <Sidebar />

      {/* Área principal */}
      <div
        style={{
          marginLeft: 'var(--sidebar-width)',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          background: 'var(--color-bg)',
        }}
      >
        <Header />
        <main
          style={{
            flex: 1,
            padding: '2rem',
            paddingTop: 'calc(var(--header-height) + 2rem)',
            maxWidth: '1400px',
            width: '100%',
            margin: '0 auto',
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
