/**
 * Dashboard Page — Vista principal del tutor tras el login.
 * ===========================================================
 * Muestra: stats rápidas, actividad reciente, accesos directos.
 * Primera pantalla que ve el tutor — debe impresionar.
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import {
  Users, BarChart3, Clock, Star, TrendingUp,
  ArrowRight, Plus, Gamepad2, Trophy, Brain,
  Lightbulb, AlertCircle, CheckCircle2, Hand, UsersRound
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { getApiErrorMessage } from '../utils/apiError';

export default function Dashboard() {
  const { user } = useAuth();
  const [children, setChildren] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [childrenRes, alertsRes] = await Promise.all([
          api.get('/children'),
          api.get('/stats/alerts')
        ]);
        setChildren(childrenRes.data.data.children || []);
        setAlerts(alertsRes.data.data || []);
      } catch (err) {
        toast.error(getApiErrorMessage(err, 'No se pudieron cargar todos los datos del dashboard.'));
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

  // Se reciben del backend: { id, target_type, target_id, skill_tag, message, severity, child_name, group_name }
  const getIconForSeverity = (severity) => {
    switch(severity) {
      case 'high': return AlertCircle;
      case 'medium': return Lightbulb;
      default: return CheckCircle2;
    }
  };

  // Construir stats cards - Enfocadas en LÓGICA
  const QUICK_STATS = [
    {
      icon: Users,
      color: 'var(--color-primary)',
      bg: 'var(--color-primary-subtle)',
      label: 'Estudiantes',
      value: totalChildren,
      sub: 'En tu aula',
    },
    {
      icon: Brain,
      color: 'var(--color-accent)',
      bg: 'var(--accent-bg)',
      label: 'Alertas Activas',
      value: alerts.length,
      sub: 'Atención requerida',
    },
    {
      icon: TrendingUp,
      color: 'var(--color-success)',
      bg: 'var(--color-success-bg)',
      label: 'Desempeño',
      value: 'Estable',
      sub: 'Sin variaciones críticas',
    },
    {
      icon: Lightbulb,
      color: 'var(--color-warning)',
      bg: 'var(--color-warning-bg)',
      label: 'Recomendaciones',
      value: alerts.filter(a => a.severity === 'medium').length,
      sub: 'Para potenciar habilidades',
    },
  ];

  return (
    <div className="fade-in">
      {/* ── Saludo ─────────────────────────────────────────── */}
      <Motion.div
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
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          {greeting}, {firstName} <Hand size={28} color="var(--color-primary)" />
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
          {new Date().toLocaleDateString('es-CO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </Motion.div>

      {/* ── Quick Stats ─────────────────────────────────────── */}
      <div className="grid-stats" style={{ marginBottom: '2rem' }}>
        {QUICK_STATS.map((stat, i) => (
          <Motion.div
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
          </Motion.div>
        ))}
      </div>

      {/* ── SECCIÓN DE INSIGHTS (NUEVO FOCO) ─────────────────── */}
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <div style={{ padding: '0.4rem', borderRadius: 'var(--radius-md)', background: 'var(--color-warning-bg)', color: 'var(--color-warning)' }}>
            <Lightbulb size={20} />
          </div>
          <h3 style={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.01em' }}>
            Sugerencias Pedagógicas Prioritarias
          </h3>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))', gap: '1.25rem' }}>
          {isLoading ? (
             <div className="skeleton" style={{ height: 100, width: '100%', borderRadius: 'var(--radius-lg)' }} />
          ) : alerts.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', background: 'var(--color-surface-2)', borderRadius: 'var(--radius-lg)' }}>
              El grupo tiene un perfil impecable y no requiere atenciones prioritarias en este momento. ✨
            </div>
          ) : alerts.map((insight, i) => {
            const IconComp = getIconForSeverity(insight.severity);
            const targetName = insight.target_type === 'child' ? insight.child_name : insight.group_name;
            const isHigh = insight.severity === 'high';
            const isLow = insight.severity === 'low';
            
            return (
               <Motion.div
                key={insight.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + (i * 0.1) }}
                className="card"
                style={{ 
                  padding: '1.25rem', 
                  borderLeft: `4px solid ${isHigh ? 'var(--color-danger)' : isLow ? 'var(--color-success)' : 'var(--color-warning)'}`,
                  display: 'flex',
                  gap: '1rem',
                  alignItems: 'center',
                  boxShadow: 'var(--shadow)'
                }}
              >
                <div style={{ 
                  width: 44, height: 44, borderRadius: 'var(--radius-lg)', 
                  background: isHigh ? 'var(--color-danger-bg)' : isLow ? 'var(--color-success-bg)' : 'var(--color-warning-bg)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', 
                  color: isHigh ? 'var(--color-danger)' : isLow ? 'var(--color-success)' : 'var(--color-warning)'
                }}>
                  <IconComp size={22} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-h)' }}>{targetName} {insight.target_type === 'group' && '(Grupo)'}</span>
                    <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', background: 'var(--color-surface-2)', padding: '2px 6px', borderRadius: 4 }}>{insight.skill_tag || 'General'}</span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {insight.message}
                  </p>
                </div>
                <Link to={insight.target_type === 'child' ? `/grupo/${insight.target_id}` : '/estadisticas'} className="btn btn-ghost btn-sm" style={{ padding: '0.5rem' }}>
                  <ArrowRight size={18} />
                </Link>
               </Motion.div>
            );
          })}
        </div>
      </div>

      {/* ── Panel principal: Niños + Acciones ──────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem', alignItems: 'start' }}>

        {/* Mi grupo */}
        <Motion.div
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
                <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                  <UsersRound size={48} color="var(--color-primary)" opacity={0.5} />
                </div>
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
        </Motion.div>

        {/* Panel derecho: accesos rápidos */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Acciones rápidas */}
          <Motion.div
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
              ].map((action) => {
                const ActionIcon = action.icon;

                return (
                <Link
                  key={action.label}
                  to={action.to}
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
                  <ActionIcon size={15} color={action.color} />
                  {action.label}
                </Link>
              )})}
            </div>
          </Motion.div>

          {/* Mini-info del proyecto */}
          <Motion.div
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
            <div style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center' }}>
              <Gamepad2 size={24} color="var(--color-primary)" />
            </div>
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
          </Motion.div>
        </div>
      </div>
    </div>
  );
}
