/**
 * Dashboard Page — Vista principal del tutor tras el login.
 * ===========================================================
 * Muestra: stats rápidas, actividad reciente, accesos directos.
 * Primera pantalla que ve el tutor — debe impresionar.
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users, BarChart3, Clock, Star, TrendingUp,
  ArrowRight, Plus, Gamepad2, Trophy,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

// Colores de avatar por defecto para demo
const AVATAR_COLORS = ['#6366F1', '#10B981', '#F59E0B', '#EF4444', '#A78BFA', '#38BDF8'];

export default function Dashboard() {
  const { user } = useAuth();
  const [children, setChildren] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const res = await api.get('/children');
        setChildren(res.data.data.children || []);
      } catch {
        // silencioso
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  // Calcular stat rápida: total niños activos
  const totalChildren = children.length;
  const firstName = user?.full_name?.split(' ')[0] || 'Tutor';
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Buenos días' : hour < 18 ? 'Buenas tardes' : 'Buenas noches';

  // Construir stats cards
  const QUICK_STATS = [
    {
      icon: Users,
      color: 'var(--color-primary)',
      bg: 'var(--color-primary-subtle)',
      label: 'Estudiantes',
      value: totalChildren,
      sub: 'en tu grupo',
    },
    {
      icon: Star,
      color: 'var(--color-warning)',
      bg: 'var(--color-warning-bg)',
      label: 'Logros totales',
      value: '—',
      sub: 'acumulados',
    },
    {
      icon: Clock,
      color: 'var(--color-success)',
      bg: 'var(--color-success-bg)',
      label: 'Tiempo esta semana',
      value: '—',
      sub: 'minutos jugados',
    },
    {
      icon: TrendingUp,
      color: 'var(--color-info)',
      bg: 'var(--color-info-bg)',
      label: 'Precisión promedio',
      value: '—',
      sub: 'del grupo',
    },
  ];

  return (
    <div className="fade-in">
      {/* ── Saludo ─────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ marginBottom: '2rem' }}
      >
        <h2 style={{
          fontSize: 'clamp(1.5rem, 3vw, 2rem)',
          fontWeight: 800,
          letterSpacing: '-0.02em',
          marginBottom: '0.25rem',
        }}>
          {greeting}, {firstName} 👋
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
          {new Date().toLocaleDateString('es-CO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </motion.div>

      {/* ── Quick Stats ─────────────────────────────────────── */}
      <div className="grid-stats" style={{ marginBottom: '2rem' }}>
        {QUICK_STATS.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.07 }}
            className="stat-card"
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.75rem',
            }}>
              <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {stat.label}
              </div>
              <div style={{
                width: 32,
                height: 32,
                borderRadius: 'var(--radius-md)',
                background: stat.bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <stat.icon size={15} color={stat.color} />
              </div>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, lineHeight: 1, color: 'var(--text-primary)' }}>
              {isLoading ? (
                <div className="skeleton" style={{ width: 60, height: 32 }} />
              ) : stat.value}
            </div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              {stat.sub}
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Panel principal: Niños + Acciones ──────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem', alignItems: 'start' }}>

        {/* Mi grupo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="card"
          style={{ padding: 0, overflow: 'hidden' }}
        >
          {/* Header de la card */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1.25rem 1.5rem',
            borderBottom: '1px solid var(--color-border)',
          }}>
            <div>
              <h3 style={{ fontWeight: 700, fontSize: 'var(--text-base)' }}>
                {user?.role === 'tutor' ? 'Mi grupo' : 'Mis hijos'}
              </h3>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                {totalChildren} estudiante{totalChildren !== 1 ? 's' : ''}
              </p>
            </div>
            <Link to="/grupo" className="btn btn-ghost btn-sm">
              Ver todos <ArrowRight size={12} />
            </Link>
          </div>

          {/* Lista de niños */}
          <div style={{ padding: '0.5rem 0' }}>
            {isLoading ? (
              [1, 2, 3].map((k) => (
                <div key={k} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.875rem 1.5rem' }}>
                  <div className="skeleton" style={{ width: 36, height: 36, borderRadius: '50%' }} />
                  <div style={{ flex: 1 }}>
                    <div className="skeleton" style={{ width: 120, height: 14, marginBottom: 6 }} />
                    <div className="skeleton" style={{ width: 80, height: 11 }} />
                  </div>
                </div>
              ))
            ) : children.length === 0 ? (
              <div style={{
                padding: '3rem',
                textAlign: 'center',
                color: 'var(--text-muted)',
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>👥</div>
                <p style={{ fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                  Aún no tienes estudiantes
                </p>
                <p style={{ fontSize: 'var(--text-xs)', marginBottom: '1.25rem' }}>
                  Agrega tu primer niño y compártele su código
                </p>
                <Link to="/grupo" className="btn btn-primary btn-sm">
                  <Plus size={14} /> Agregar niño
                </Link>
              </div>
            ) : (
              children.slice(0, 6).map((child) => (
                <Link
                  key={child.id}
                  to={`/grupo/${child.id}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.875rem',
                    padding: '0.75rem 1.5rem',
                    textDecoration: 'none',
                    borderBottom: '1px solid var(--color-border)',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-surface-2)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  {/* Avatar con color */}
                  <div
                    className="avatar-chip"
                    style={{
                      background: child.avatar_color || '#6366F1',
                      color: 'white',
                    }}
                  >
                    {child.name.charAt(0).toUpperCase()}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>
                      {child.name}
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                      {child.age} años · Límite {child.daily_limit_minutes} min/día
                    </div>
                  </div>
                  <ArrowRight size={14} color="var(--text-muted)" />
                </Link>
              ))
            )}
          </div>
        </motion.div>

        {/* Panel derecho: accesos rápidos */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Acciones rápidas */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="card"
          >
            <h3 style={{ fontWeight: 700, fontSize: 'var(--text-sm)', marginBottom: '1rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Acciones rápidas
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[
                { icon: Plus, label: 'Agregar nuevo niño', to: '/grupo', color: 'var(--color-primary)' },
                { icon: BarChart3, label: 'Ver estadísticas del grupo', to: '/estadisticas', color: 'var(--color-success)' },
                { icon: Trophy, label: 'Logros del grupo', to: '/estadisticas', color: 'var(--color-warning)' },
              ].map(({ icon: Icon, label, to, color }) => (
                <Link
                  key={label}
                  to={to}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-lg)',
                    background: 'var(--color-surface-2)',
                    border: '1px solid var(--color-border)',
                    textDecoration: 'none',
                    transition: 'all 0.15s',
                    color: 'var(--text-secondary)',
                    fontSize: 'var(--text-sm)',
                    fontWeight: 500,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                >
                  <Icon size={15} color={color} />
                  {label}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Mini-info del proyecto */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.35 }}
            style={{
              padding: '1.25rem',
              borderRadius: 'var(--radius-xl)',
              background: 'linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(167,139,250,0.08) 100%)',
              border: '1px solid rgba(99,102,241,0.2)',
            }}
          >
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🎮</div>
            <h4 style={{ fontWeight: 700, fontSize: 'var(--text-sm)', marginBottom: '0.4rem' }}>
              LogicKids App
            </h4>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '0.75rem' }}>
              Los niños ingresan a la app móvil con su código único. Los logros y sesiones aparecen aquí en tiempo real.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--color-success)', animation: 'pulse-glow 2s infinite' }} />
              <span style={{ fontSize: '0.7rem', color: 'var(--color-success)', fontWeight: 600 }}>
                Sistema activo
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
