/**
 * Kids Dashboard Page
 * =====================
 * Pantalla principal del niño. Avatar flotante, botón GIGANTE de jugar.
 * Progreso diario de estrellas y medallas.
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Play, Trophy, UserRound, LogOut, X } from 'lucide-react';
import { useKids } from '../context/KidsContext';

export default function KidsDashboard() {
  const { child, logoutChild } = useKids();
  const navigate = useNavigate();
  const [showExit, setShowExit] = useState(false);

  const handleLogout = () => {
    logoutChild();
    navigate('/');
  };

  return (
    <div style={{ padding: '1rem', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* ── Top Bar ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <button onClick={() => setShowExit(true)} className="btn-glass" style={{ padding: '0.5rem 1rem' }}>
          <LogOut size={20} /> Salir
        </button>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/logros" className="btn-glass" style={{ background: 'var(--color-accent)', padding: '0.5rem 1rem' }}>
            <Trophy size={20} /> 12 ⭐
          </Link>
          <Link to="/perfil" className="btn-glass" style={{ padding: '0.5rem 1rem' }}>
            <UserRound size={20} /> Perfil
          </Link>
        </div>
      </div>

      {/* ── Center Content ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        
        {/* Avatar Flotante */}
        <motion.div
           className="anim-float"
           style={{
             width: 160, height: 160, borderRadius: '50%',
             background: child?.avatar_color || '#F59E0B',
             display: 'flex', alignItems: 'center', justifyContent: 'center',
             fontSize: '5rem', fontWeight: 900, color: 'white',
             border: '6px solid rgba(255,255,255,0.8)',
             boxShadow: '0 12px 32px rgba(0,0,0,0.3)',
             marginBottom: '2rem',
             textTransform: 'uppercase'
           }}
        >
          {child?.name ? child.name.charAt(0) : '?'}
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '2.5rem', fontWeight: 800, textShadow: '0 4px 12px rgba(0,0,0,0.3)', marginBottom: '3rem', textAlign: 'center' }}
        >
          ¡Hola, {child?.name}! 🚀
        </motion.h2>

        {/* Play Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            background: 'linear-gradient(180deg, #38BDF8 0%, #0284C7 100%)',
            border: '6px solid white',
            borderRadius: 'var(--radius-pill)',
            padding: '1.5rem 4rem',
            fontSize: '2.5rem',
            fontWeight: 900,
            color: 'white',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            boxShadow: '0 12px 0 #0369A1, 0 20px 32px rgba(0,0,0,0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            cursor: 'pointer',
            transition: 'transform 0.1s'
          }}
          onClick={() => {
            // Aquí iría el puente con Godot
            alert('¡Lanzando minijuego en Godot!');
          }}
        >
          <Play fill="white" size={40} /> ¡JUGAR!
        </motion.button>
      </div>

      {/* ── Modal de Confirmación Salida ── */}
      <AnimatePresence>
        {showExit && (
           <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
             <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} className="panel-glass" style={{ maxWidth: 400, textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>😢</div>
                <h3 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>¿Ya te vas?</h3>
                <p style={{ fontSize: '1.2rem', marginBottom: '2rem', fontWeight: 600 }}>Tus estrellas te estarán esperando.</p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                  <button onClick={() => setShowExit(false)} className="btn-glass" style={{ flex: 1 }}>
                     <X size={24} /> Me quedo
                  </button>
                   <button onClick={handleLogout} className="btn-game" style={{ flex: 1, background: 'var(--color-danger)' }}>
                    Sí, salir
                  </button>
                </div>
             </motion.div>
           </div>
        )}
      </AnimatePresence>
    </div>
  );
}
