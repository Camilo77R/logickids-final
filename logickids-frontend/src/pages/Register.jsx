/**
 * Register Page — Registro de tutor o padre.
 * ============================================
 * Formulario con validación en cliente, feedback visual,
 * selección de rol, y redirección directa al dashboard tras crear cuenta.
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import { Brain, Eye, EyeOff, ArrowRight, GraduationCap, Heart, Loader } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { getApiErrorMessage } from '../utils/apiError';

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    password: '',
    role: 'tutor',
    institution: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Actualizar campo del form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Limpiar error del campo al escribir
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  // Validación en cliente (simple, el backend hace la definitiva)
  const validate = () => {
    const newErrors = {};
    if (!form.full_name.trim() || form.full_name.trim().length < 2)
      newErrors.full_name = 'Ingresa tu nombre completo';
    if (!form.email.includes('@'))
      newErrors.email = 'Correo electrónico inválido';
    if (form.password.length < 6)
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    if (form.role === 'tutor' && !form.institution.trim())
      newErrors.institution = 'Los tutores deben indicar su institución';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    try {
      const payload = {
        full_name: form.full_name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        role: form.role,
        institution: form.institution.trim() || null,
      };

      const res = await api.post('/auth/register', payload);
      const { user, token } = res.data.data;

      // Guardar sesión (redirige al dashboard, no al login)
      login({ user, token });

      toast.success(`¡Bienvenido, ${user.full_name.split(' ')[0]}! 🎉`);
      navigate('/dashboard');
    } catch (err) {
      const message = getApiErrorMessage(err, 'Error al crear la cuenta. Intenta de nuevo.');
      toast.error(message);

      // Si el error es de email duplicado, marcarlo en el campo
      if (err.response?.status === 409) {
        setErrors({ email: 'Este correo ya está registrado' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      background: 'var(--color-bg)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Fondo */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(99,102,241,0.1) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Card del formulario */}
      <Motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{
          width: '100%',
          maxWidth: 480,
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', textDecoration: 'none' }}>
            <div style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Brain size={20} color="white" />
            </div>
            <span style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--text-primary)' }}>LogicKids</span>
          </Link>
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
            Crea tu cuenta
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" style={{ color: 'var(--color-primary-light)', fontWeight: 600 }}>
              Inicia sesión
            </Link>
          </p>
        </div>

        {/* Formulario */}
        <div className="card" style={{ padding: '2rem' }}>
          {/* Selector de rol */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label className="input-label" style={{ display: 'block', marginBottom: '0.75rem' }}>
              Soy...
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              {[
                { value: 'tutor', icon: GraduationCap, label: 'Tutor / Docente', desc: 'Gestiono un salón' },
                { value: 'parent', icon: Heart, label: 'Padre / Madre', desc: 'Acompaño a mi hijo/a' },
              ].map((roleOption) => {
                const RoleIcon = roleOption.icon;

                return (
                <button
                  key={roleOption.value}
                  type="button"
                  onClick={() => {
                    setForm((p) => ({ ...p, role: roleOption.value }));
                    setErrors((p) => ({ ...p, institution: null }));
                  }}
                  style={{
                    padding: '0.875rem',
                    borderRadius: 'var(--radius-lg)',
                    border: `1px solid ${form.role === roleOption.value ? 'var(--color-primary)' : 'var(--color-border)'}`,
                    background: form.role === roleOption.value ? 'var(--color-primary-subtle)' : 'var(--color-surface-2)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.15s',
                  }}
                >
                  <RoleIcon
                    size={18}
                    style={{ marginBottom: '0.35rem' }}
                    color={form.role === roleOption.value ? 'var(--color-primary-light)' : 'var(--text-muted)'}
                  />
                  <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: form.role === roleOption.value ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                    {roleOption.label}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{roleOption.desc}</div>
                </button>
              )})}
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Nombre */}
              <div className="input-group">
                <label className="input-label" htmlFor="full_name">Nombre completo</label>
                <input
                  id="full_name"
                  name="full_name"
                  type="text"
                  className={`input${errors.full_name ? ' input-error' : ''}`}
                  placeholder="María García López"
                  value={form.full_name}
                  onChange={handleChange}
                  autoComplete="name"
                />
                {errors.full_name && <span className="input-error-text">{errors.full_name}</span>}
              </div>

              {/* Email */}
              <div className="input-group">
                <label className="input-label" htmlFor="email">Correo electrónico</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={`input${errors.email ? ' input-error' : ''}`}
                  placeholder="tu@correo.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
                {errors.email && <span className="input-error-text">{errors.email}</span>}
              </div>

              {/* Contraseña */}
              <div className="input-group">
                <label className="input-label" htmlFor="password">Contraseña</label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    className={`input${errors.password ? ' input-error' : ''}`}
                    placeholder="Mínimo 6 caracteres"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    style={{ paddingRight: '3rem' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    style={{
                      position: 'absolute',
                      right: '0.75rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: 'var(--text-muted)',
                      padding: '0.25rem',
                    }}
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && <span className="input-error-text">{errors.password}</span>}
              </div>

              {/* Institución (requerida para tutores) */}
              <div className="input-group">
                <label className="input-label" htmlFor="institution">
                  {form.role === 'tutor' ? 'Institución educativa *' : 'Institución (opcional)'}
                </label>
                <input
                  id="institution"
                  name="institution"
                  type="text"
                  className={`input${errors.institution ? ' input-error' : ''}`}
                  placeholder="Nombre de la institución"
                  value={form.institution}
                  onChange={handleChange}
                />
                {errors.institution && <span className="input-error-text">{errors.institution}</span>}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isLoading}
                style={{ width: '100%', padding: '0.875rem', fontSize: 'var(--text-base)', marginTop: '0.5rem' }}
              >
                {isLoading ? (
                  <>
                    <div className="spinner" style={{ width: 16, height: 16 }} />
                    Creando cuenta...
                  </>
                ) : (
                  <>
                    Crear cuenta
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <p style={{
          textAlign: 'center',
          fontSize: 'var(--text-xs)',
          color: 'var(--text-muted)',
          marginTop: '1.25rem',
          lineHeight: 1.5,
        }}>
          Al registrarte aceptas los términos de uso de la plataforma educativa LogicKids.
        </p>
      </Motion.div>
    </div>
  );
}
