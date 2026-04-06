/**
 * GroupStats Page — Estadísticas generales de todos los niños del tutor.
 * =========================================================================
 * Muestra el promedio de precisión, el desempeño de las habilidades globales
 * y métricas acumuladas.
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
} from 'recharts';
import {
  TrendingUp, Users, Target, BookOpen, Star, Trophy, ArrowRight
} from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

// Colores consistentes para gráfica
const CHART_COLOR = '#8B5CF6';

export default function GroupStats() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      setIsLoading(true);
      try {
        // Obtenemos todos los grupos, tomamos el default y buscamos sus stats
        const resGroups = await api.get('/groups');
        const defaultGroup = resGroups.data.data.groups.find(g => g.is_default);

        if (!defaultGroup) throw new Error('No se encontró el grupo principal');

        const resStats = await api.get(`/stats/group/${defaultGroup.id}`);
        setStats(resStats.data.data);
      } catch (err) {
        setError(err.response?.data?.error || err.message || 'Error al cargar estadísticas grupales');
      } finally {
        setIsLoading(false);
      }
    };
    fetch();
  }, []);

  if (isLoading) {
    return (
      <div style={{ padding: '2rem' }}>
        <div className="skeleton" style={{ width: 250, height: 32, marginBottom: 16 }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
          {[1,2,3].map(k => <div key={k} className="skeleton" style={{ height: 120, borderRadius: 12 }} />)}
        </div>
        <div className="skeleton" style={{ height: 300, borderRadius: 16 }} />
      </div>
    );
  }

  if (error || !stats?.summary) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📉</div>
        <p>{error || 'No hay suficientes datos grupales todavía'}</p>
        <Link to="/dashboard" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
          Ir al dashboard
        </Link>
      </div>
    );
  }

  const { summary, skills, top_performers, recommendations } = stats;

  const skillsData = skills.map((s) => ({
    skill: s.skill_tag.charAt(0).toUpperCase() + s.skill_tag.slice(1).replace('_', ' '),
    precisión: Number(s.avg_accuracy_pct),
  }));

  return (
    <div className="fade-in">
      <div style={{ marginBottom: '2rem' }}>
         <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>
          Análisis del Grupo
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
          Métricas consolidadas de todos tus estudiantes activos.
        </p>
      </div>

      <div className="grid-stats" style={{ marginBottom: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        {[
          { icon: Users, label: 'Estudiantes Totales', value: summary.total_children, color: 'var(--color-info)' },
          { icon: Target, label: 'Precisión Promedio', value: `${summary.avg_accuracy_pct}%`, color: 'var(--color-success)' },
          { icon: TrendingUp, label: 'Minutos Jugados', value: summary.total_minutes_played, color: 'var(--color-warning)' },
        ].map((s, i) => (
           <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem' }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: `${s.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <s.icon size={24} color={s.color} />
            </div>
            <div>
              <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{s.label}</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{s.value}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem', alignItems: 'start' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card">
           <h3 style={{ fontWeight: 700, fontSize: 'var(--text-sm)', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
            🧠 Precisión Promedio por Habilidad
          </h3>
          {skillsData.length === 0 ? (
            <div style={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
              Sin datos suficientes
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
               <BarChart data={skillsData} margin={{ left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="skill" tick={{ fontSize: 11, fill: '#94A3B8' }} angle={-25} textAnchor="end" />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#6B7280' }} />
                <Tooltip
                  contentStyle={{ background: 'var(--color-surface-2)', border: '1px solid var(--color-border)', borderRadius: 8 }}
                  formatter={(v) => [`${v}%`, 'Precisión']}
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                />
                <Bar dataKey="precisión" fill={CHART_COLOR} radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: 'var(--text-sm)', marginBottom: '1rem' }}>
              <Trophy size={16} color="var(--color-warning)" /> Top 3 Estudiantes
            </h3>
            {top_performers.length === 0 ? (
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Sin datos</p>
            ) : (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {top_performers.map((p, i) => (
                  <div key={p.child_id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: 24, height: 24, borderRadius: '50%', background: i === 0 ? 'var(--color-warning)' : i === 1 ? '#94A3B8' : '#B45309', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700 }}>
                      {i + 1}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{p.child_name}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{p.accuracy_pct}% precisión</div>
                    </div>
                  </div>
                ))}
               </div>
            )}
          </motion.div>

           <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="card" style={{ padding: '1.5rem', background: 'var(--color-surface-2)', border: '1px solid var(--color-primary-subtle)' }}>
             <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: 'var(--text-sm)', marginBottom: '1rem', color: 'var(--color-primary-light)' }}>
              <BookOpen size={16} /> Recomendación Grupal
            </h3>
             {recommendations.length > 0 ? (
               <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                 {recommendations[0].message}
               </p>
             ) : (
               <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Sigan jugando para obtener recomendaciones grupales.</p>
             )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
