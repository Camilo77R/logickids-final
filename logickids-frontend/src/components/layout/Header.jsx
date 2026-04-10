/**
 * Header — Barra superior del portal del tutor.
 * ===============================================
 * Muestra: título de la página actual + campana de notificaciones.
 * Se mantiene fijo al hacer scroll para tener contexto siempre visible.
 */

import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, X, Check, CheckCheck } from 'lucide-react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import api from '../../api/axios';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';
import { getApiErrorMessage } from '../../utils/apiError';

// Mapa de rutas → títulos de página
const PAGE_TITLES = {
  '/dashboard':    'Dashboard',
  '/grupo':        'Mi grupo',
  '/estadisticas': 'Estadísticas grupales',
  '/perfil':       'Mi perfil',
};

// Mapa de tipos de notificación → emojis
const NOTIF_ICONS = {
  achievement_unlocked: '🏆',
  session_completed:    '🎮',
  limit_reached:        '⏰',
};

export default function Header() {
  const location = useLocation();
  const { user } = useAuth();

  // Determinar el título según la ruta actual
  const pageTitle = PAGE_TITLES[location.pathname] || 'LogicKids';

  // ── Estado de notificaciones ─────────────────────────────
  const [showNotifs, setShowNotifs] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loadingNotifs, setLoadingNotifs] = useState(false);

  // Cargar notificaciones
  const fetchNotifications = async () => {
    setLoadingNotifs(true);
    try {
      const res = await api.get('/notifications');
      setNotifications(res.data.data.notifications || []);
      setUnreadCount(res.data.data.unread_count || 0);
    } catch (err) {
      console.error('No se pudieron cargar las notificaciones:', err);
    } finally {
      setLoadingNotifs(false);
    }
  };

  // Cargar al montar
  useEffect(() => {
    fetchNotifications();
    // Refrescar cada 2 minutos
    const interval = setInterval(fetchNotifications, 120_000);
    return () => clearInterval(interval);
  }, []);

  // Marcar como leída
  const markRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
      );
      setUnreadCount((c) => Math.max(0, c - 1));
    } catch (err) {
      toast.error(getApiErrorMessage(err, 'No se pudo marcar la notificación como leída.'));
    }
  };

  // Marcar todas como leídas
  const markAllRead = async () => {
    try {
      await api.patch('/notifications/read-all');
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
      setUnreadCount(0);
    } catch (err) {
      toast.error(getApiErrorMessage(err, 'No se pudieron marcar todas las notificaciones.'));
    }
  };

  // Formatear fecha relativa
  const timeAgo = (dateStr) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60_000);
    if (mins < 1) return 'ahora';
    if (mins < 60) return `hace ${mins}m`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `hace ${hours}h`;
    return `hace ${Math.floor(hours / 24)}d`;
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 'var(--sidebar-width)',
        right: 0,
        height: 'var(--header-height)',
        background: 'rgba(6, 11, 24, 0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 2rem',
        zIndex: 40,
      }}
    >
      {/* Título de página */}
      <div>
        <h1 style={{
          fontSize: 'var(--text-lg)',
          fontWeight: 700,
          color: 'var(--text-primary)',
        }}>
          {pageTitle}
        </h1>
        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
          Hola, {user?.full_name?.split(' ')[0] || 'Tutor'} 👋
        </p>
      </div>

      {/* Campana de notificaciones */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setShowNotifs((s) => !s)}
          style={{
            position: 'relative',
            width: 40,
            height: 40,
            borderRadius: 'var(--radius-md)',
            background: showNotifs ? 'var(--color-primary-subtle)' : 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          aria-label="Notificaciones"
        >
          <Bell size={16} color={showNotifs ? 'var(--color-primary-light)' : 'var(--text-secondary)'} />
          {unreadCount > 0 && (
            <span style={{
              position: 'absolute',
              top: -4,
              right: -4,
              background: 'var(--color-danger)',
              color: 'white',
              borderRadius: '50%',
              width: 18,
              height: 18,
              fontSize: '0.6rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid var(--color-bg)',
            }}>
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </button>

        {/* Panel de notificaciones */}
        <AnimatePresence>
          {showNotifs && (
            <>
              {/* Click fuera para cerrar */}
              <div
                style={{ position: 'fixed', inset: 0, zIndex: 99 }}
                onClick={() => setShowNotifs(false)}
              />
              <Motion.div
                key="notif-panel"
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.18 }}
                style={{
                  position: 'absolute',
                  top: '110%',
                  right: 0,
                  width: 360,
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-xl)',
                  boxShadow: 'var(--shadow-lg)',
                  zIndex: 100,
                  overflow: 'hidden',
                }}
              >
                {/* Header del panel */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1rem 1.25rem',
                  borderBottom: '1px solid var(--color-border)',
                }}>
                  <span style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>
                    Actividad reciente
                    {unreadCount > 0 && (
                      <span className="badge badge-primary" style={{ marginLeft: '0.5rem' }}>
                        {unreadCount} nueva{unreadCount > 1 ? 's' : ''}
                      </span>
                    )}
                  </span>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllRead}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--color-primary-light)',
                          fontSize: 'var(--text-xs)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                        }}
                      >
                        <CheckCheck size={12} />
                        Leer todas
                      </button>
                    )}
                    <button
                      onClick={() => setShowNotifs(false)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>

                {/* Lista de notificaciones */}
                <div style={{ maxHeight: 340, overflowY: 'auto' }}>
                  {loadingNotifs ? (
                    <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: 'var(--text-sm)' }}>
                      Cargando...
                    </div>
                  ) : notifications.length === 0 ? (
                    <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: 'var(--text-sm)' }}>
                      No hay actividad reciente
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => !notif.is_read && markRead(notif.id)}
                        style={{
                          display: 'flex',
                          gap: '0.75rem',
                          padding: '0.875rem 1.25rem',
                          borderBottom: '1px solid var(--color-border)',
                          background: notif.is_read ? 'transparent' : 'var(--color-primary-subtle)',
                          cursor: notif.is_read ? 'default' : 'pointer',
                          transition: 'background 0.15s',
                        }}
                      >
                        <span style={{ fontSize: '1.25rem', flexShrink: 0 }}>
                          {NOTIF_ICONS[notif.type] || '📌'}
                        </span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p style={{
                            fontSize: 'var(--text-xs)',
                            color: notif.is_read ? 'var(--text-secondary)' : 'var(--text-primary)',
                            lineHeight: 1.4,
                          }}>
                            {notif.message}
                          </p>
                          <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                            {timeAgo(notif.created_at)}
                          </p>
                        </div>
                        {!notif.is_read && (
                          <div className="notif-dot" style={{ marginTop: '0.25rem', flexShrink: 0 }} />
                        )}
                      </div>
                    ))
                  )}
                </div>
              </Motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
