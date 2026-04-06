/**
 * Achievements Page — Galería de Logros del Niño.
 * ==================================================
 * Diseño de cuadrícula con badges bloqueados y desbloqueados.
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, Star, Lock } from 'lucide-react';
import confetti from 'canvas-confetti';

// Datos de prueba — En el juego real vendrían de la API
const DEMO_ACHIEVEMENTS = [
  { id: 'first_win', icon: '🏆', title: 'Primera Victoria', unlocked: true },
  { id: 'combo_5', icon: '🔥', title: 'Racha Perfecta', unlocked: true },
  { id: 'fast_solver', icon: '⚡', title: 'Rápido como un Rayo', unlocked: true },
  { id: 'explorer', icon: '🗺️', title: 'Explorador Curioso', unlocked: false },
  { id: 'memory_master', icon: '🧠', title: 'Cerebro de Elefante', unlocked: false },
  { id: 'logic_king', icon: '👑', title: 'Rey de la Lógica', unlocked: false },
];

export default function Achievements() {
  const handleBadgeClick = (ach) => {
    if (ach.unlocked) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#F59E0B', '#FCD34D']
      });
    }
  };

  return (
    <div style={{ padding: '1rem', minHeight: '100vh' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <Link to="/dashboard" className="btn-glass" style={{ padding: '0.5rem 1rem' }}>
          <Home size={20} /> Volver
        </Link>
        <div className="btn-glass" style={{ background: 'var(--color-accent)', pointerEvents: 'none' }}>
          <Star size={20} fill="white" /> Mis Logros
        </div>
      </div>

       <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ fontSize: '3rem', fontWeight: 900, textShadow: '0 4px 12px rgba(0,0,0,0.3)', marginBottom: '3rem', textAlign: 'center' }}
        >
          ¡Mira lo que has ganado! 🌟
        </motion.h2>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', 
        gap: '2rem',
        maxWidth: 800,
        margin: '0 auto' 
      }}>
        {DEMO_ACHIEVEMENTS.map((ach, i) => (
          <motion.div 
            key={ach.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}
          >
            <div 
              className={`achievement-badge ${ach.unlocked ? 'unlocked' : 'locked'}`}
              onClick={() => handleBadgeClick(ach)}
              style={{ cursor: ach.unlocked ? 'pointer' : 'default' }}
            >
               {ach.icon}
               {!ach.unlocked && (
                 <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Lock size={32} color="white" />
                 </div>
               )}
            </div>
            <div style={{ textAlign: 'center', fontWeight: ach.unlocked ? 800 : 600, fontSize: '1.1rem', color: ach.unlocked ? 'white' : 'var(--text-muted)' }}>
              {ach.title}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
