/**
 * MyGroup Page — Gestión de niños del tutor.
 * ============================================
 * Lista de niños con cards, modal para agregar/editar,
 * código con show/hide, copia al portapapeles, eliminación.
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, Copy, Eye, EyeOff, BarChart3, Pencil,
  Trash2, X, Check, AlertTriangle, Search,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import toast from 'react-hot-toast';

// Colores de avatar disponibles
const AVATAR_COLORS = [
  '#6366F1', '#8B5CF6', '#A78BFA', '#10B981',
  '#059669', '#F59E0B', '#EF4444', '#EC4899',
  '#38BDF8', '#0EA5E9', '#FB923C', '#84CC16',
];

// Modal para agregar/editar niño
function ChildModal({ open, onClose, onSave, initial = null }) {
  const isEditing = !!initial;
  const [form, setForm] = useState({
    name: initial?.name || '',
    age: initial?.age || '',
    daily_limit_minutes: initial?.daily_limit_minutes || 30,
    avatar_color: initial?.avatar_color || '#6366F1',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: name === 'age' || name === 'daily_limit_minutes' ? Number(value) : value }));
    setErrors((p) => ({ ...p, [name]: null }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Ingresa el nombre del niño';
    if (!form.age || form.age < 5 || form.age > 13) e.age = 'La edad debe estar entre 5 y 13 años';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setIsLoading(true);
    try {
      await onSave({ ...form, name: form.name.trim() });
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Error al guardar');
    } finally {
      setIsLoading(false);
    }
  };

  const ageWarning = form.age && (form.age < 7 || form.age > 10);

  if (!open) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <motion.div
        className="modal"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__header">
          <h2 className="modal__title">
            {isEditing ? '✏️ Editar estudiante' : '👤 Agregar estudiante'}
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* Selector de color de avatar */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label className="input-label" style={{ display: 'block', marginBottom: '0.625rem' }}>
              Color del avatar
            </label>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {AVATAR_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, avatar_color: color }))}
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    background: color,
                    border: form.avatar_color === color ? '3px solid white' : '2px solid transparent',
                    cursor: 'pointer',
                    outline: form.avatar_color === color ? '2px solid var(--color-primary)' : 'none',
                    outlineOffset: 2,
                    transition: 'all 0.15s',
                  }}
                />
              ))}
            </div>

            {/* Preview del avatar */}
            <div style={{
              marginTop: '0.875rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}>
              <div
                className="avatar-chip"
                style={{ width: 48, height: 48, background: form.avatar_color, color: 'white', fontSize: '1.2rem' }}
              >
                {form.name ? form.name.charAt(0).toUpperCase() : '?'}
              </div>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                Vista previa
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Nombre */}
            <div className="input-group">
              <label className="input-label" htmlFor="child-name">Nombre completo</label>
              <input
                id="child-name"
                name="name"
                type="text"
                className={`input${errors.name ? ' input-error' : ''}`}
                placeholder="Ej: Juan Camilo Pérez"
                value={form.name}
                onChange={handleChange}
                autoFocus
              />
              {errors.name && <span className="input-error-text">{errors.name}</span>}
            </div>

            {/* Edad */}
            <div className="input-group">
              <label className="input-label" htmlFor="child-age">
                Edad (años)
                <span style={{ color: 'var(--text-muted)', fontWeight: 400, marginLeft: 4 }}>
                  · Rango del proyecto: 7-10
                </span>
              </label>
              <input
                id="child-age"
                name="age"
                type="number"
                min={5}
                max={13}
                className={`input${errors.age ? ' input-error' : ''}`}
                placeholder="Ej: 8"
                value={form.age}
                onChange={handleChange}
              />
              {errors.age && <span className="input-error-text">{errors.age}</span>}
              {!errors.age && ageWarning && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--color-warning)', fontSize: 'var(--text-xs)' }}>
                  <AlertTriangle size={12} />
                  Esta edad está fuera del rango objetivo (7-10), pero se permite.
                </div>
              )}
            </div>

            {/* Límite diario */}
            <div className="input-group">
              <label className="input-label" htmlFor="child-limit">
                Límite diario de juego: <strong style={{ color: 'var(--color-primary-light)' }}>{form.daily_limit_minutes} min</strong>
              </label>
              <input
                id="child-limit"
                name="daily_limit_minutes"
                type="range"
                min={5}
                max={120}
                step={5}
                value={form.daily_limit_minutes}
                onChange={handleChange}
                style={{ width: '100%', accentColor: 'var(--color-primary)', cursor: 'pointer' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                <span>5 min</span>
                <span>120 min</span>
              </div>
            </div>

            {/* Botones */}
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button type="button" onClick={onClose} className="btn btn-ghost" style={{ flex: 1 }}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary" style={{ flex: 2 }} disabled={isLoading}>
                {isLoading ? <div className="spinner" style={{ width: 16, height: 16 }} /> : isEditing ? 'Guardar cambios' : 'Agregar estudiante'}
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

// Card de niño individual
function ChildCard({ child, onEdit, onDelete }) {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [code, setCode] = useState(null);
  const [loadingCode, setLoadingCode] = useState(false);

  const handleShowCode = async () => {
    if (!showCode && !code) {
      setLoadingCode(true);
      try {
        const res = await api.get(`/children/${child.id}/code`);
        setCode(res.data.data.access_code);
      } catch {
        toast.error('No se pudo obtener el código');
        return;
      } finally {
        setLoadingCode(false);
      }
    }
    setShowCode((s) => !s);
  };

  const handleCopy = async () => {
    const val = code || child.access_code;
    if (!val) return;
    await navigator.clipboard.writeText(val);
    setCopied(true);
    toast.success('¡Código copiado!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className="card"
      style={{ padding: '1.25rem' }}
    >
      {/* Header de la card */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            className="avatar-chip"
            style={{ width: 44, height: 44, background: child.avatar_color || '#6366F1', color: 'white', fontSize: '1.1rem' }}
          >
            {child.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--text-primary)' }}>
              {child.name}
            </div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
              {child.age} años · Límite {child.daily_limit_minutes} min
            </div>
          </div>
        </div>
        {/* Accciones */}
        <div style={{ display: 'flex', gap: '0.375rem' }}>
          <button
            onClick={() => onEdit(child)}
            className="btn btn-ghost btn-sm"
            style={{ padding: '0.375rem', width: 30, height: 30 }}
            title="Editar"
          >
            <Pencil size={13} />
          </button>
          <button
            onClick={() => onDelete(child)}
            className="btn btn-danger btn-sm"
            style={{ padding: '0.375rem', width: 30, height: 30 }}
            title="Eliminar"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Código de acceso */}
      <div style={{ marginBottom: '0.875rem' }}>
        <label style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontWeight: 500, display: 'block', marginBottom: '0.4rem' }}>
          Código de acceso
        </label>
        <div className="code-display">
          <span className={`code-value${!showCode ? ' hidden' : ''}`}>
            {loadingCode ? '...' : showCode ? (code || child.access_code) : '••••••'}
          </span>
          <button
            onClick={handleShowCode}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '0.25rem', display: 'flex', alignItems: 'center' }}
            disabled={loadingCode}
            title={showCode ? 'Ocultar' : 'Mostrar'}
          >
            {showCode ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
          <button
            onClick={handleCopy}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: copied ? 'var(--color-success)' : 'var(--text-muted)', padding: '0.25rem', display: 'flex', alignItems: 'center', transition: 'color 0.2s' }}
            title="Copiar código"
          >
            {copied ? <Check size={15} /> : <Copy size={15} />}
          </button>
        </div>
      </div>

      {/* Ver estadísticas */}
      <Link
        to={`/grupo/${child.id}`}
        className="btn btn-ghost btn-sm"
        style={{ width: '100%', justifyContent: 'center', gap: '0.4rem', fontSize: 'var(--text-xs)' }}
      >
        <BarChart3 size={13} />
        Ver estadísticas
      </Link>
    </motion.div>
  );
}

// ── Componente principal ────────────────────────────────────────
export default function MyGroup() {
  const { user } = useAuth();
  const [children, setChildren] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingChild, setEditingChild] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const label = user?.role === 'tutor' ? 'Mi grupo' : 'Mis hijos';

  const fetchChildren = async () => {
    try {
      const res = await api.get('/children');
      setChildren(res.data.data.children || []);
    } catch {
      toast.error('No se pudo cargar la lista');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchChildren(); }, []);

  // Filtrar por búsqueda
  const filtered = children.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  // Agregar niño
  const handleAdd = async (data) => {
    const res = await api.post('/children', data);
    const newChild = res.data.data.child;
    setChildren((prev) => [newChild, ...prev]);
    toast.success(`¡${newChild.name} agregado!`);
  };

  // Editar niño
  const handleEdit = async (data) => {
    const res = await api.put(`/children/${editingChild.id}`, data);
    const updated = res.data.data.child;
    setChildren((prev) => prev.map((c) => c.id === updated.id ? { ...c, ...updated } : c));
    toast.success('Datos actualizados');
  };

  // Eliminar niño
  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/children/${deleteTarget.id}`);
      setChildren((prev) => prev.filter((c) => c.id !== deleteTarget.id));
      toast.success(`${deleteTarget.name} eliminado del grupo`);
    } catch {
      toast.error('Error al eliminar');
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div className="fade-in">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>
            {label}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
            {children.length} estudiante{children.length !== 1 ? 's' : ''} registrado{children.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          id="btn-add-child"
          onClick={() => { setEditingChild(null); setModalOpen(true); }}
          className="btn btn-primary"
        >
          <Plus size={16} />
          Agregar estudiante
        </button>
      </div>

      {/* Búsqueda */}
      {children.length > 0 && (
        <div style={{ position: 'relative', marginBottom: '1.5rem', maxWidth: 360 }}>
          <Search size={15} color="var(--text-muted)" style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
          <input
            type="text"
            className="input"
            placeholder="Buscar estudiante..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>
      )}

      {/* Grid de niños */}
      {isLoading ? (
        <div className="grid-cards">
          {[1, 2, 3].map((k) => (
            <div key={k} className="card" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
                <div className="skeleton" style={{ width: 44, height: 44, borderRadius: '50%' }} />
                <div style={{ flex: 1 }}>
                  <div className="skeleton" style={{ width: 120, height: 16, marginBottom: 8 }} />
                  <div className="skeleton" style={{ width: 80, height: 12 }} />
                </div>
              </div>
              <div className="skeleton" style={{ height: 44, borderRadius: 'var(--radius-md)' }} />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 && search ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          No se encontró ningún estudiante con ese nombre.
        </div>
      ) : filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            textAlign: 'center',
            padding: '5rem 2rem',
            border: '1px dashed var(--color-border)',
            borderRadius: 'var(--radius-2xl)',
          }}
        >
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>👨‍🎓</div>
          <h3 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Tu grupo está vacío</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: 'var(--text-sm)' }}>
            Agrega tu primer estudiante y genera su código de acceso.
          </p>
          <button onClick={() => setModalOpen(true)} className="btn btn-primary">
            <Plus size={16} /> Agregar primer estudiante
          </button>
        </motion.div>
      ) : (
        <AnimatePresence mode="popLayout">
          <div className="grid-cards">
            {filtered.map((child) => (
              <ChildCard
                key={child.id}
                child={child}
                onEdit={(c) => { setEditingChild(c); setModalOpen(true); }}
                onDelete={(c) => setDeleteTarget(c)}
              />
            ))}
          </div>
        </AnimatePresence>
      )}

      {/* Modal agregar/editar */}
      <AnimatePresence>
        {modalOpen && (
          <ChildModal
            open={modalOpen}
            onClose={() => { setModalOpen(false); setEditingChild(null); }}
            onSave={editingChild ? handleEdit : handleAdd}
            initial={editingChild}
          />
        )}
      </AnimatePresence>

      {/* Modal confirmar eliminación */}
      <AnimatePresence>
        {deleteTarget && (
          <div className="overlay" onClick={() => setDeleteTarget(null)}>
            <motion.div
              className="modal"
              style={{ maxWidth: 380, padding: '2rem', textAlign: 'center' }}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>⚠️</div>
              <h3 style={{ fontWeight: 700, fontSize: 'var(--text-lg)', marginBottom: '0.5rem' }}>
                ¿Eliminar a {deleteTarget.name}?
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', marginBottom: '1.5rem' }}>
                Se eliminará del grupo pero sus datos históricos (sesiones y logros) se conservarán.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
                <button onClick={() => setDeleteTarget(null)} className="btn btn-ghost" style={{ flex: 1 }}>
                  Cancelar
                </button>
                <button onClick={confirmDelete} className="btn btn-danger" style={{ flex: 1 }}>
                  <Trash2 size={15} /> Eliminar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
