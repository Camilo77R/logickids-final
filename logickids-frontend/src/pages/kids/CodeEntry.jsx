import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Gamepad2, ArrowRight, Lock, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import { useKids } from '../../context/KidsContext';
import '../../styles/kids.css'; // Aseguramos que la página pública tenga los estilos

export default function CodeEntry() {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const inputsRef = useRef([]);
  const navigate = useNavigate();
  const { loginChild } = useKids();
  const [waiting, setWaiting] = useState(false);

  const handleChange = (e, idx) => {
    const value = e.target.value.toUpperCase();
    if (!/^[A-Z0-9]?$/.test(value)) return;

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
      navigate('/jugar/dashboard');
    } catch (err) {
      if (err.response?.status === 403) {
        setWaiting(true);
      } else {
        toast.error(err.response?.data?.error || 'Código incorrecto');
        setCode(['', '', '', '', '', '']);
        inputsRef.current[0].focus();
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (waiting) {
    return (
      <div className="kids-theme waiting-screen">
        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="kids-panel-glass">
          <Lock size={60} color="#F59E0B" style={{ marginBottom: '1rem' }} />
          <h2 style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'}}>
             ¡Espera un momento! 
          </h2>
          <p>Tu docente aún no ha abierto el aula. Por favor espera a que te dé acceso.</p>
          <div className="status-badge"><Loader2 className="spinning" size={16} /> Esperando...</div>
          <button onClick={() => setWaiting(false)} className="kids-btn-game" style={{ marginTop: '2rem' }}>Reintentar</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="kids-theme" style={{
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
          background: 'var(--kids-accent)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 20px rgba(139, 92, 246, 0.4)', marginBottom: '1rem',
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
        className="kids-panel-glass"
        style={{ width: '100%', maxWidth: 500, textAlign: 'center' }}
      >
        <div className="kids-code-container">
          {code.map((char, i) => (
            <input
              key={i}
              ref={el => inputsRef.current[i] = el}
              type="text"
              maxLength={1}
              value={char}
              onChange={(e) => handleChange(e, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className="kids-code-char"
              placeholder=""
              disabled={isLoading}
            />
          ))}
        </div>

        <button
          onClick={handleSubmit}
          disabled={isLoading || code.join('').length !== 6}
          className="kids-btn-game"
          style={{ width: '100%', maxWidth: 300, display: 'inline-flex', justifyContent: 'center', gap: '0.5rem' }}
        >
          {isLoading ? '...' : (
            <>¡A jugar! <ArrowRight size={24} strokeWidth={3} /></>
          )}
        </button>

        <button 
          onClick={() => navigate('/')}
          className="kids-btn-glass" 
          style={{marginTop: '2rem', padding: '0.5rem 1rem'}}
        >
            Volver a inicio
        </button>
      </motion.div>
    </div>
  );
}
