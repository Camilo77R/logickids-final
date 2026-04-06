/**
 * KidsProfile Page — Cambiar color de avatar.
 * ============================================
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, Palette, Check } from 'lucide-react';
import api from '../api/axios';
import { useKids } from '../context/KidsContext';
import toast from 'react-hot-toast';

const COLORS = [
  '#6366F1', '#8B5CF6', '#10B981', '#059669',
  '#F59E0B', '#EF4444', '#EC4899', '#38BDF8',
  '#0EA5E9', '#FB923C', '#84CC16', '#4F46E5',
];

export default function KidsProfile() {
  const { child, loginChild } = useKids();
  const [selectedColor, setSelectedColor] = useState(child?.avatar_color || COLORS[0]);
  const [isLoading, setIsLoading] = useState(false);

  const saveColor = async () => {
    setIsLoading(true);
    try {
      // Usar la ruta pública para niños (el token o validación se hace por el access_code en el backend,
      // pero como no implementamos PUT /children/:id público sin JWT en la v1 del backend, 
      // esto es una simulación visual para el prototipo. Lo ideal sería un endpoint protegido por access_code).
      // Simularemos el guardado en contexto.
      const updatedChild = { ...child, avatar_color: selectedColor };
      loginChild(updatedChild);
      toast.success('¡Color cambiado!');
    } catch {
      toast.error('Ocurrió un pequeño error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: '1rem', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', width: '100%' }}>
        <Link to="/dashboard" className="btn-glass" style={{ padding: '0.5rem 1rem' }}>
          <Home size={20} /> Volver
        </Link>
        <div className="btn-glass" style={{ background: 'var(--color-accent)', pointerEvents: 'none' }}>
          <Palette size={20} fill="white" /> Mi Avatar
        </div>
      </div>

       <motion.div
           className="anim-float"
           style={{
             width: 140, height: 140, borderRadius: '50%',
             background: selectedColor,
             display: 'flex', alignItems: 'center', justifyContent: 'center',
             fontSize: '4.5rem', fontWeight: 900, color: 'white',
             border: '6px solid rgba(255,255,255,0.8)',
             boxShadow: 'var(--shadow-glow)',
             marginBottom: '3rem',
             textTransform: 'uppercase'
           }}
        >
          {child?.name ? child.name.charAt(0) : '?'}
        </motion.div>

       <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '2.5rem', fontWeight: 900, textShadow: '0 4px 12px rgba(0,0,0,0.3)', marginBottom: '2rem', textAlign: 'center' }}
        >
          Elige tu color favorito
        </motion.h2>

        <div className="panel-glass" style={{ maxWidth: 500, width: '100%', marginBottom: '2rem' }}>
           <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
             {COLORS.map(color => (
               <button
                 key={color}
                 onClick={() => setSelectedColor(color)}
                 style={{
                   width: 50, height: 50, borderRadius: '50%', background: color,
                   border: selectedColor === color ? '4px solid white' : '2px solid transparent',
                   cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                   transition: 'transform 0.2s var(--bounce)',
                   transform: selectedColor === color ? 'scale(1.2)' : 'scale(1)'
                 }}
               >
                 {selectedColor === color && <Check size={24} color="white" strokeWidth={4} />}
               </button>
             ))}
           </div>
        </div>

        <button 
           onClick={saveColor} 
           disabled={isLoading || selectedColor === child?.avatar_color}
           className="btn-game"
           style={{ width: '100%', maxWidth: 300 }}
        >
          {isLoading ? '...' : 'Guardar Color'}
        </button>

    </div>
  );
}
