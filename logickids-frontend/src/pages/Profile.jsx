/**
 * Profile Page — Perfil del tutor.
 * ==============================================================
 * Permite actualizar el nombre de usuario y la institución.
 */

import { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { User, Building, Mail, Save, Loader } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';
import { getApiErrorMessage } from '../utils/apiError';

export default function Profile() {
  const { user, updateUser } = useAuth();

  const [form, setForm] = useState({
    full_name: user?.full_name || '',
    institution: user?.institution || '',
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.full_name.trim()) return toast.error('El nombre es requerido');

    setIsLoading(true);
    try {
      const res = await api.put('/auth/me', form);
      updateUser(res.data.data.user);
      toast.success('Perfil actualizado exitosamente');
    } catch (err) {
      toast.error(getApiErrorMessage(err, 'Error al actualizar perfil'));
    } finally {
      setIsLoading(false);
    }
  };

  const initials = user?.full_name?.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase() || 'TU';

  return (
    <div className="fade-in" style={{ maxWidth: 600, margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <div style={{
          width: 96, height: 96, borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
          margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '2.5rem', fontWeight: 800, color: 'white', border: '4px solid var(--color-surface)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
        }}>
          {initials}
        </div>
        <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800 }}>Mi Perfil</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Gestiona tu información personal</p>
      </div>

      <Motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          <div className="input-group">
            <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Mail size={14} color="var(--text-muted)" /> Correo Electrónico
            </label>
            <input type="email" className="input" value={user?.email || ''} disabled style={{ opacity: 0.5, cursor: 'not-allowed' }} />
            <span className="input-hint">El correo no se puede cambiar.</span>
          </div>

          <div className="input-group">
            <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <User size={14} color="var(--text-muted)" /> Nombre Completo
            </label>
            <input
              name="full_name"
              type="text"
              className="input"
              value={form.full_name}
              onChange={handleChange}
            />
          </div>

          {user?.role === 'tutor' && (
             <div className="input-group">
              <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Building size={14} color="var(--text-muted)" /> Institución Educativa
              </label>
              <input
                name="institution"
                type="text"
                className="input"
                value={form.institution}
                onChange={handleChange}
              />
            </div>
          )}

          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--color-border)' }}>
             <button type="submit" className="btn btn-primary" disabled={isLoading} style={{ width: '100%' }}>
              {isLoading ? <><div className="spinner" style={{ width: 16, height: 16 }} /> Guardando...</> : <><Save size={16} /> Guardar Cambios</>}
            </button>
          </div>
        </form>
      </Motion.div>
    </div>
  );
}
