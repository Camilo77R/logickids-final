/**
 * ChildStats Page — Estadísticas detalladas de un niño individual.
 * =================================================================
 * Gráficas: accuracy donut, progreso semanal, skills bar chart.
 * Recomendaciones personalizadas con prioridad visual.
 */

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  RadialBarChart, RadialBar, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  LineChart, Line,
} from 'recharts';
import {
  ArrowLeft, Star, Clock, Target, Zap,
  TrendingUp, TrendingDown, Minus, BookOpen, Gamepad2,
} from 'lucide-react';
import api from '../api/axios';

// Colores para las skills
const SKILL_COLORS = ['#6366F1', '#10B981', '#F59E0B', '#EF4444', '#A78BFA', '#38BDF8', '#FB923C'];

// Badge de prioridad
const PriorityBadge = ({ priority }) => {
  const config = {
    high:    { label: 'Urgente',   color: 'var(--color-danger)',  bg: 'var(--color-danger-bg)' },
    medium:  { label: 'Mejorar',   color: 'var(--color-warning)', bg: 'var(--color-warning-bg)' },
    low:     { label: 'Fortaleza', color: 'var(--color-success)', bg: 'var(--color-success-bg)' },
    info:    { label: 'Info',      color: 'var(--color-info)',    bg: 'var(--color-info-bg)' },
  };
  const c = config[priority] || config.info;
  return (
    <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '0.15rem 0.5rem', borderRadius: 'var(--radius-full)', background: c.bg, color: c.color }}>
      {c.label}
    </span>
  );
};

export default function ChildStats() {
  const { id } = useParams();
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      setIsLoading(true);
      try {
        const res = await api.get(`/stats/child/${id}`);
        setStats(res.data.data);
      } catch (err) {
        setError(err.response?.data?.error || 'No se pudieron cargar las estadísticas');
      } finally {
        setIsLoading(false);
      }
    };
    fetch();
  }, [id]);

  if (isLoading) {
    return (
      <div style={{ padding: '2rem' }}>
        <div className="skeleton" style={{ width: 200, height: 28, marginBottom: 16 }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
          {[1,2,3,4].map(k => <div key={k} className="skeleton" style={{ height: 100, borderRadius: 12 }} />)}
        </div>
        <div className="skeleton" style={{ height: 300, borderRadius: 16 }} />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>😕</div>
        <p>{error}</p>
        <Link to="/grupo" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
          <ArrowLeft size={16} /> Volver al grupo
        </Link>
      </div>
    );
  }

  const { child, general, skills, weekly_progress, achievements, today_minutes, recommendations } = stats;

  // Datos para el donut de accuracy
  const accuracyData = [{ name: 'Precisión', value: Number(general.accuracy_pct), fill: '#6366F1' }];

  // Formatear datos semanales
  const weeklyData = weekly_progress.map((w) => ({
    week: new Date(w.week_start).toLocaleDateString('es-CO', { month: 'short', day: 'numeric' }),
    sesiones: w.sessions_count,
    precisión: Number(w.accuracy_pct) || 0,
    minutos: w.total_minutes || 0,
  }));

  // Skills con colores
  const skillsData = skills.map((s, i) => ({
    skill: s.skill_tag.charAt(0).toUpperCase() + s.skill_tag.slice(1).replace('_', ' '),
    precisión: Number(s.accuracy_pct),
    fill: SKILL_COLORS[i % SKILL_COLORS.length],
  }));

  return (
    <div className="fade-in">
      {/* Back + Header */}
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/grupo" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: 'var(--text-sm)', marginBottom: '1rem', textDecoration: 'none' }}>
          <ArrowLeft size={14} /> Mi grupo
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div
            className="avatar-chip"
            style={{ width: 52, height: 52, background: child.avatar_color, color: 'white', fontSize: '1.4rem' }}
          >
            {child.name.charAt(0)}
          </div>
          <div>
            <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, letterSpacing: '-0.02em' }}>
              {child.name}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
              {child.age} años · Límite diario: {child.daily_limit_minutes} min
              {' · '}
              <span style={{ color: today_minutes >= child.daily_limit_minutes ? 'var(--color-danger)' : 'var(--color-success)' }}>
                Hoy: {today_minutes} min
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Stats rápidas */}
      <div className="grid-stats" style={{ marginBottom: '1.5rem' }}>
        {[
          { icon: Target, color: 'var(--color-primary)', bg: 'var(--color-primary-subtle)', label: 'Precisión', value: `${general.accuracy_pct}%`, sub: 'promedio general' },
          { icon: Gamepad2, color: 'var(--color-success)', bg: 'var(--color-success-bg)', label: 'Sesiones', value: general.total_sessions, sub: 'partidas jugadas' },
          { icon: Clock, color: 'var(--color-warning)', bg: 'var(--color-warning-bg)', label: 'Tiempo total', value: `${general.total_minutes_played}m`, sub: 'jugando' },
          { icon: Star, color: 'var(--color-warning)', bg: 'rgba(245,158,11,0.12)', label: 'Estrellas', value: general.total_stars, sub: 'logros ganados' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="stat-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span className="stat-card__label">{s.label}</span>
              <div style={{ width: 30, height: 30, borderRadius: 'var(--radius-md)', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <s.icon size={14} color={s.color} />
              </div>
            </div>
            <div className="stat-card__value">{s.value}</div>
            <div className="stat-card__sub">{s.sub}</div>
          </motion.div>
        ))}
      </div>

      {/* Grid de gráficas */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>

        {/* Progreso semanal */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card">
          <h3 style={{ fontWeight: 700, fontSize: 'var(--text-sm)', marginBottom: '1.25rem', color: 'var(--text-secondary)' }}>
            📈 Precisión semanal
          </h3>
          {weeklyData.length === 0 ? (
            <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: 'var(--text-sm)' }}>
              Sin datos suficientes aún
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="week" tick={{ fontSize: 10, fill: '#6B7280' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#6B7280' }} />
                <Tooltip
                  contentStyle={{ background: 'var(--color-surface-2)', border: '1px solid var(--color-border)', borderRadius: 8, fontSize: 12 }}
                  formatter={(v) => [`${v}%`, 'Precisión']}
                />
                <Line type="monotone" dataKey="precisión" stroke="#6366F1" strokeWidth={2.5} dot={{ fill: '#6366F1', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </motion.div>

        {/* Skills */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="card">
          <h3 style={{ fontWeight: 700, fontSize: 'var(--text-sm)', marginBottom: '1.25rem', color: 'var(--text-secondary)' }}>
            🧠 Precisión por habilidad
          </h3>
          {skillsData.length === 0 ? (
            <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: 'var(--text-sm)' }}>
              Sin datos aún — ¡a jugar!
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={skillsData} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10, fill: '#6B7280' }} />
                <YAxis type="category" dataKey="skill" tick={{ fontSize: 10, fill: '#94A3B8' }} width={80} />
                <Tooltip
                  contentStyle={{ background: 'var(--color-surface-2)', border: '1px solid var(--color-border)', borderRadius: 8, fontSize: 12 }}
                  formatter={(v) => [`${v}%`, 'Precisión']}
                />
                <Bar dataKey="precisión" radius={4}>
                  {skillsData.map((entry, i) => (
                    <rect key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </motion.div>
      </div>

      {/* Recomendaciones */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <BookOpen size={16} color="var(--color-primary-light)" />
          <h3 style={{ fontWeight: 700, fontSize: 'var(--text-base)' }}>
            Recomendaciones personalizadas
          </h3>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
          {recommendations.map((rec, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + i * 0.06 }}
              style={{
                display: 'flex',
                gap: '0.875rem',
                padding: '1rem',
                borderRadius: 'var(--radius-lg)',
                background: 'var(--color-surface-2)',
                border: '1px solid var(--color-border)',
              }}
            >
              <span style={{ fontSize: '1.5rem', flexShrink: 0, lineHeight: 1.2 }}>{rec.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  {rec.skill && (
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                      {rec.skill}
                    </span>
                  )}
                  {rec.accuracy !== undefined && (
                    <span style={{ fontSize: '0.65rem', color: rec.accuracy < 60 ? 'var(--color-danger)' : 'var(--color-warning)', fontWeight: 700 }}>
                      {rec.accuracy}%
                    </span>
                  )}
                  <PriorityBadge priority={rec.priority} />
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', lineHeight: 1.5, marginBottom: rec.action ? '0.5rem' : 0 }}>
                  {rec.message}
                </p>
                {rec.action && (
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: 'var(--text-xs)', color: 'var(--color-primary-light)' }}>
                      <Gamepad2 size={11} /> {rec.action.inApp}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: 'var(--text-xs)', color: 'var(--color-success)' }}>
                      <span>🏡</span> {rec.action.outside}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
