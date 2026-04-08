/**
 * CodeEntry Page — Entrada de código OTP para niños.
 * ===================================================
 * Usamos una interfaz fácil para niños: un código de 6 cajas,
 * donde cada letra se pasa enfocando a la siguiente.
 */

import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Gamepad2, ArrowRight, Lock, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/axios';
import { useKids } from '../context/KidsContext';

export default function CodeEntry() {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionBlocked, setSessionBlocked] = useState(false);
  const inputsRef = useRef([]);
  const navigate = useNavigate();
  const { loginChild } = useKids();

  const handleChange = (e, idx) => {
    const value = e.target.value.toUpperCase();
    if (!/^[A-Z0-9]?$/.test(value)) return; // Solo 1 caracter alfanumérico

    const newCode = [...code];
    newCode[idx] = value;
    setCode(newCode);

    if (value && idx < 5) {
      inputsRef.current[idx + 1].focus();
    }
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === 'Backspace' && !code[idx] && idx > 0) {
      inputsRef.current[idx - 1].focus();
    }
    // Entrar cuando estén los 6 completos
    if (e.key === 'Enter' && code.join('').length === 6) {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    const fullCode = code.join('');
    if (fullCode.length !== 6) {
      toast.error('¡Faltan letras en el código!');
      return;
    }

    setIsLoading(true);
    try {
      const res = await api.post('/children/login', { access_code: fullCode });
      loginChild(res.data.data.child);
      navigate('/dashboard');
    } catch (err) {
      if (err.response?.status === 403) {
        setSessionBlocked(true);
      } else {
        toast.error(err.response?.data?.message || err.response?.data?.error || 'Código incorrecto. ¡Vuelve a intentarlo!');
        setCode(['', '', '', '', '', '']);
        inputsRef.current[0].focus();
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (sessionBlocked) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }} 
          animate={{ opacity: 1, scale: 1 }} 
          className="panel-glass" 
          style={{ width: '100%', maxWidth: 450, textAlign: 'center', padding: '3rem 2rem' }}
        >
          <div style={{
            width: 80, height: 80, borderRadius: 24, background: '#EF4444', margin: '0 auto 1.5rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 32px rgba(239, 68, 68, 0.4)'
          }}>
            <Lock size={40} color="white" />
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '1rem', color: 'var(--color-text)', letterSpacing: '-0.02em' }}>
            Aula Cerrada
          </h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '2.5rem', fontWeight: 600, color: 'var(--color-text)', opacity: 0.8 }}>
            Tu tutor aún no ha iniciado la prueba. ¡Avisa que ya estás listo! 🍎
          </p>
          <button 
            onClick={() => setSessionBlocked(false)} 
            className="btn-game" 
            style={{ width: '100%', background: 'rgba(255,255,255,0.1)', color: 'var(--color-text)', border: '2px solid rgba(255,255,255,0.2)' }}
          >
            <RefreshCw size={24} strokeWidth={2.5} style={{ marginRight: 12 }} />
            Volver a intentar
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
    }}>
      <motion.div
        className="anim-float"
        style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <div style={{
          width: 80, height: 80, borderRadius: 24,
          background: 'var(--color-accent)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: 'var(--shadow-glow)', marginBottom: '1rem',
        }}>
          <Gamepad2 size={40} color="white" />
        </div>
        <h1 style={{ fontSize: '3rem', fontWeight: 900, textShadow: '0 4px 12px rgba(0,0,0,0.3)', letterSpacing: '-0.02em', textAlign: 'center' }}>
          ¡Hola!
        </h1>
        <p style={{ fontSize: '1.25rem', fontWeight: 600, textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
          Ingresa tu clave secreta para jugar
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
        className="panel-glass"
        style={{ width: '100%', maxWidth: 500, textAlign: 'center' }}
      >
        <div className="code-input-container">
          {code.map((char, i) => (
            <input
              key={i}
              ref={el => inputsRef.current[i] = el}
              type="text"
              maxLength={1}
              value={char}
              onChange={(e) => handleChange(e, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className="code-char"
              placeholder=""
              disabled={isLoading}
            />
          ))}
        </div>

        <button
          onClick={handleSubmit}
          disabled={isLoading || code.join('').length !== 6}
          className="btn-game"
          style={{ width: '100%', maxWidth: 300 }}
        >
          {isLoading ? '...' : (
            <>¡A jugar! <ArrowRight size={24} strokeWidth={3} /></>
          )}
        </button>
      </motion.div>
    </div>
  );
}
