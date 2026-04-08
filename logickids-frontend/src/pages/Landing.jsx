/**
 * Landing Page — Página pública de LogicKids.
 * =============================================
 * Hero con gradiente animado, features, CTA.
 * Diseño premium que impresiona al jurado desde el primer vistazo.
 */

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Brain,
  BarChart3,
  Users,
  Shield,
  Gamepad2,
  Star,
  ArrowRight,
  ChevronRight,
  Zap,
  BookOpen,
  Trophy,
  Rocket
} from 'lucide-react';
import LogicKidsLogo from '../components/LogicKidsLogo';

// Features para la sección de características
const FEATURES = [
  {
    icon: Brain,
    color: '#6366F1',
    bg: 'rgba(99,102,241,0.1)',
    title: 'Evaluación Interactiva',
    desc: 'Mide con precisión competencias de clasificación, razonamiento espacial y secuencias mediante retos dentro del juego.',
  },
  {
    icon: BarChart3,
    color: '#10B981',
    bg: 'rgba(16,185,129,0.1)',
    title: 'Detección y Alertas Tempranas',
    desc: 'El sistema procesa cada acierto y error para ordenar a tus estudiantes en un semáforo de prioridad (Alta/Media/Baja).',
  },
  {
    icon: Users,
    color: '#A78BFA',
    bg: 'rgba(167,139,250,0.1)',
    title: 'Gestión de grupos',
    desc: 'Administra múltiples grupos y estudiantes desde un solo panel intuitivo.',
  },
  {
    icon: Shield,
    color: '#F59E0B',
    bg: 'rgba(245,158,11,0.1)',
    title: 'Control Estricto de Sesión',
    desc: 'Modelo de aula cerrada. La evaluación de la etapa no inicia a menos que el tutor presione "Habilitar Acceso".',
  },
  {
    icon: Trophy,
    color: '#EF4444',
    bg: 'rgba(239,68,68,0.1)',
    title: 'Atenuación de Fatiga',
    desc: 'Mecanismos de gamificación (estrellas) que mantienen bajo el estrés del infante durante las pruebas.',
  },
  {
    icon: BookOpen,
    color: '#38BDF8',
    bg: 'rgba(56,189,248,0.1)',
    title: 'Recomendaciones Accionables',
    desc: 'Genera sugerencias pedagógicas automáticas para aplicar tanto dentro de la app (minijuegos) como en el mundo físico.',
  },
];

// Estadísticas de impacto
const STATS = [
  { value: '7–10', label: 'Años objetivo', sub: 'Adaptable a 5-13' },
  { value: '6+',   label: 'Habilidades', sub: 'Cognitivas evaluadas' },
  { value: '100%', label: 'Personalizado', sub: 'Recomendaciones únicas' },
];

export default function Landing() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--color-bg)',
      overflowX: 'hidden',
    }}>

      {/* ── Navbar ─────────────────────────────────────────── */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 2rem',
        background: 'rgba(6, 11, 24, 0.8)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-border)',
        zIndex: 100,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <LogicKidsLogo size={36} />
          <span style={{ fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.02em' }}>
            LogicKids
          </span>
        </div>

        {/* CTA buttons */}
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <Link to="/login" className="btn btn-ghost btn-sm">
            Iniciar sesión
          </Link>
          <Link to="/register" className="btn btn-primary btn-sm">
            Registrarse
            <ArrowRight size={14} />
          </Link>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────── */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6rem 2rem 4rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Fondo gradiente animado */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse 80% 60% at 50% 0%, rgba(99,102,241,0.15) 0%, transparent 70%),
            radial-gradient(ellipse 50% 50% at 80% 50%, rgba(167,139,250,0.08) 0%, transparent 60%)
          `,
          pointerEvents: 'none',
        }} />

        {/* Grid decorativo */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(99,102,241,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }} />

        <div style={{
          maxWidth: 800,
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
        }}>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '1.5rem' }}
          >
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.35rem 1rem',
              borderRadius: 'var(--radius-full)',
              background: 'var(--color-primary-subtle)',
              border: '1px solid rgba(99,102,241,0.3)',
              fontSize: 'var(--text-xs)',
              fontWeight: 600,
              color: 'var(--color-primary-light)',
              letterSpacing: '0.05em',
            }}>
              <Zap size={11} />
              PROYECTO DE GRADO · UNIVERSIDAD DEL CAUCA
            </span>
          </motion.div>

          {/* Título principal */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              marginBottom: '1.5rem',
            }}
          >
            Transforma el juego en{' '}
            <span style={{
              background: 'linear-gradient(135deg, var(--color-primary-light), var(--color-secondary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              evidencia cognitiva
            </span>
          </motion.h1>

          {/* Subtítulo */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize: 'var(--text-xl)',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              marginBottom: '2.5rem',
              maxWidth: 600,
              margin: '0 auto 2.5rem',
            }}
          >
            La plataforma interactiva que evalúa y potencia el talento lógico de los niños en tiempo real, midiendo sus capacidades en un entorno de aulas seguras.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '4rem' }}
          >
            <Link to="/jugar" className="btn btn-primary btn-lg" style={{ background: '#8B5CF6', border: 'none', boxShadow: '0 0 20px rgba(139, 92, 246, 0.5)' }}>
              <Gamepad2 size={24} />
              Ingreso Jóvenes
            </Link>
            <Link to="/register" className="btn btn-ghost btn-lg" style={{ background: 'rgba(255,255,255,0.05)' }}>
              Soy Tutor o Padre
              <ChevronRight size={18} />
            </Link>
          </motion.div>

          {/* Estadísticas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{
              display: 'flex',
              gap: '2rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              padding: '2rem',
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-2xl)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            {STATS.map((stat, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '2rem',
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, var(--color-primary-light), var(--color-secondary))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  lineHeight: 1.1,
                }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                  {stat.label}
                </div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                  {stat.sub}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Features ───────────────────────────────────────── */}
      <section style={{
        padding: '5rem 2rem',
        maxWidth: 1200,
        margin: '0 auto',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <h2 style={{
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            marginBottom: '0.75rem',
          }}>
            Todo lo que necesitas en un solo lugar
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto', fontSize: 'var(--text-lg)' }}>
            Herramientas pedagógicas diseñadas para tutores, padres y educadores.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.25rem',
        }}>
          {FEATURES.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="card"
              style={{ cursor: 'default' }}
            >
              <div style={{
                width: 46,
                height: 46,
                borderRadius: 'var(--radius-lg)',
                background: feat.bg,
                border: `1px solid ${feat.color}30`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem',
              }}>
                <feat.icon size={22} color={feat.color} />
              </div>
              <h3 style={{
                fontSize: 'var(--text-base)',
                fontWeight: 700,
                marginBottom: '0.5rem',
              }}>
                {feat.title}
              </h3>
              <p style={{
                fontSize: 'var(--text-sm)',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
              }}>
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA Final ──────────────────────────────────────── */}
      <section style={{
        padding: '4rem 2rem 6rem',
        textAlign: 'center',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            maxWidth: 600,
            margin: '0 auto',
            padding: '3.5rem',
            background: 'linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(167,139,250,0.08) 100%)',
            border: '1px solid rgba(99,102,241,0.25)',
            borderRadius: 'var(--radius-2xl)',
          }}
        >
          <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
            <Rocket size={48} color="rgba(99,102,241,0.8)" />
          </div>
          <h2 style={{
            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
            fontWeight: 800,
            marginBottom: '1rem',
            letterSpacing: '-0.02em',
          }}>
            ¿Eres tutor o padre de familia?
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.6 }}>
            Accede al instrumento de diagnóstico computacional y abre aulas para iniciar las recolecciones de campo.
          </p>
          <Link to="/register" className="btn btn-primary btn-lg">
            Crear cuenta Institucional
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer style={{
        padding: '1.5rem 2rem',
        borderTop: '1px solid var(--color-border)',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: 'var(--text-xs)',
      }}>
        © 2024 LogicKids · Proyecto de Grado · Universidad del Cauca · Todos los derechos reservados
      </footer>
    </div>
  );
}
