import { useEffect, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, Palette, Check, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import { useKids } from '../../hooks/useKids';

const AVATAR_COLORS = [
  '#6366F1', '#8B5CF6', '#10B981', '#059669',
  '#F59E0B', '#EF4444', '#EC4899', '#38BDF8',
  '#0EA5E9', '#FB923C', '#84CC16', '#4F46E5',
];

export default function KidsProfile() {
  const { child, loginChild } = useKids();
  const [selectedColor, setSelectedColor] = useState(child?.avatar_color || AVATAR_COLORS[0]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setSelectedColor(child?.avatar_color || AVATAR_COLORS[0]);
  }, [child?.avatar_color]);

  const saveColor = async () => {
    if (!child?.access_code || selectedColor === child.avatar_color) return;

    setIsSaving(true);

    try {
      const response = await api.patch('/children/profile', {
        access_code: child.access_code,
        avatar_color: selectedColor,
      });

      loginChild(response.data.data.child);
      toast.success('Tu color favorito quedó guardado.');
    } catch (error) {
      toast.error(error.response?.data?.message || 'No pudimos guardar tu color.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="kids-dashboard-shell">
      <div className="kids-dashboard-topbar">
        <Link to="/jugar/dashboard" className="kids-btn-glass" style={{ padding: '0.75rem 1rem' }}>
          <Home size={20} /> Volver
        </Link>
        <div className="kids-btn-glass" style={{ background: 'rgba(56, 189, 248, 0.2)', pointerEvents: 'none', padding: '0.75rem 1rem' }}>
          <Palette size={20} /> Mi avatar
        </div>
      </div>

      <div className="kids-dashboard-hero">
        <Motion.div className="kids-avatar-planet anim-float" style={{ background: selectedColor }}>
          <span>{child?.name ? child.name.charAt(0).toUpperCase() : '?'}</span>
        </Motion.div>

        <div className="kids-hero-copy">
          <p className="kids-panel-eyebrow">Personalización real</p>
          <h1 className="kids-hero-title">Pinta tu planeta</h1>
          <p className="kids-hero-subtitle">
            Elige un color que te represente. Cuando lo guardes, quedará guardado de verdad en tu perfil.
          </p>
        </div>
      </div>

      <section className="kids-panel-glass kids-welcome-panel">
        <div className="kids-panel-header">
          <div>
            <p className="kids-panel-eyebrow">Tu estilo</p>
            <h2 className="kids-panel-title">Selector de colores</h2>
          </div>
          <div className="kids-btn-glass" style={{ padding: '0.7rem 1rem', pointerEvents: 'none' }}>
            <Sparkles size={18} /> Perfil de {child?.name}
          </div>
        </div>

        <div className="kids-color-grid">
          {AVATAR_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setSelectedColor(color)}
              className={`kids-color-option ${selectedColor === color ? 'is-selected' : ''}`}
              style={{ background: color }}
              aria-label={`Elegir color ${color}`}
            >
              {selectedColor === color ? <Check size={22} color="white" strokeWidth={4} /> : null}
            </button>
          ))}
        </div>

        <div className="kids-progress-list" style={{ marginTop: '1.5rem' }}>
          <div className="kids-progress-item">
            <span className="kids-progress-label">Tu nombre</span>
            <strong>{child?.name || 'Sin nombre'}</strong>
          </div>
          <div className="kids-progress-item">
            <span className="kids-progress-label">Edad</span>
            <strong>{child?.age ?? '-'} años</strong>
          </div>
          <div className="kids-progress-item">
            <span className="kids-progress-label">Color actual</span>
            <div className="kids-color-chip-row">
              <span className="kids-color-chip" style={{ background: selectedColor }} aria-hidden="true" />
              <strong>{selectedColor}</strong>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={saveColor}
          disabled={isSaving || selectedColor === child?.avatar_color}
          className={`kids-btn-game kids-profile-save ${isSaving || selectedColor === child?.avatar_color ? 'is-disabled' : ''}`}
        >
          {isSaving ? 'Guardando...' : 'Guardar mi color'}
        </button>
      </section>
    </div>
  );
}
