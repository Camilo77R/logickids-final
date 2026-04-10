import { useEffect, useMemo, useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  Play,
  Trophy,
  UserRound,
  LogOut,
  X,
  Lock,
  Sparkles,
  TimerReset,
  RefreshCw,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useKids } from '../../hooks/useKids';

const CLOSED_CLASSROOM_MESSAGE = 'Tu tutor todavía no ha abierto el aula. Puedes mirar tu panel mientras esperas.';
const OPEN_CLASSROOM_MESSAGE = 'El aula está lista. Cuando quieras, puedes comenzar tu misión.';

function formatSessionStart(sessionStartedAt) {
  if (!sessionStartedAt) return 'Esperando a tu tutor';

  return new Intl.DateTimeFormat('es-CO', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(sessionStartedAt));
}

export default function KidsDashboard() {
  const { child, logoutChild, refreshChildSession } = useKids();
  const navigate = useNavigate();
  const [showExit, setShowExit] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const isClassroomOpen = Boolean(child?.is_session_active);
  const classroomMessage = isClassroomOpen
    ? OPEN_CLASSROOM_MESSAGE
    : CLOSED_CLASSROOM_MESSAGE;

  const statsCards = useMemo(() => ([
    {
      id: 'stars',
      label: 'Estrellas',
      value: child?.stars_total ?? 0,
      icon: Trophy,
      tone: 'gold',
    },
    {
      id: 'limit',
      label: 'Tiempo de hoy',
      value: `${child?.daily_limit_minutes ?? 0} min`,
      icon: TimerReset,
      tone: 'blue',
    },
    {
      id: 'session',
      label: 'Aula',
      value: isClassroomOpen ? 'Abierta' : 'Cerrada',
      icon: isClassroomOpen ? Sparkles : Lock,
      tone: isClassroomOpen ? 'green' : 'orange',
    },
  ]), [child?.daily_limit_minutes, child?.stars_total, isClassroomOpen]);

  useEffect(() => {
    refreshChildSession().catch(() => {
      toast.error('No pudimos actualizar tu panel ahora mismo.');
    });
  }, [refreshChildSession]);

  const handleLogout = () => {
    logoutChild();
    navigate('/jugar');
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);

    try {
      const updatedChild = await refreshChildSession();
      const message = updatedChild?.is_session_active
        ? 'El aula ya está abierta. ¡Tu botón de jugar está listo!'
        : 'Todavía estás en espera. Revisa de nuevo en un momento.';

      toast.success(message);
    } catch {
      toast.error('No pudimos revisar el estado del aula.');
    } finally {
      setIsRefreshing(false);
    }
  };

  const handlePlayClick = () => {
    if (!isClassroomOpen) {
      toast('Tu tutor debe abrir el aula antes de jugar.', {
        icon: '🔒',
      });
      return;
    }

    toast.success('Siguiente paso: conectar este botón con el minijuego real.');
  };

  return (
    <div className="kids-dashboard-shell">
      <div className="kids-dashboard-topbar">
        <button
          onClick={() => setShowExit(true)}
          className="kids-btn-glass"
          style={{ padding: '0.75rem 1rem' }}
        >
          <LogOut size={20} /> Salir
        </button>

        <div className="kids-dashboard-topbar-actions">
          <Link
            to="/jugar/logros"
            className="kids-btn-glass"
            style={{ background: 'rgba(245, 158, 11, 0.22)', padding: '0.75rem 1rem' }}
          >
            <Trophy size={20} /> {child?.stars_total ?? 0} estrellas
          </Link>
          <Link to="/jugar/perfil" className="kids-btn-glass" style={{ padding: '0.75rem 1rem' }}>
            <UserRound size={20} /> Perfil
          </Link>
        </div>
      </div>

      <div className="kids-dashboard-hero">
        <Motion.div
          className="kids-avatar-planet anim-float"
          style={{ background: child?.avatar_color || '#F59E0B' }}
        >
          <span>{child?.name ? child.name.charAt(0).toUpperCase() : '?'}</span>
        </Motion.div>

        <div className="kids-hero-copy">
          <Motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className={`kids-classroom-pill ${isClassroomOpen ? 'is-open' : 'is-closed'}`}
          >
            {isClassroomOpen ? 'Aula abierta' : 'Aula en espera'}
          </Motion.p>

          <Motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="kids-hero-title"
          >
            Hola, {child?.name}
          </Motion.h1>

          <Motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="kids-hero-subtitle"
          >
            {classroomMessage}
          </Motion.p>
        </div>
      </div>

      <div className="kids-dashboard-grid">
        <section className="kids-panel-glass kids-launch-panel">
          <div className="kids-panel-header">
            <div>
              <p className="kids-panel-eyebrow">Tu misión</p>
              <h2 className="kids-panel-title">Entrar a jugar</h2>
            </div>
            <button
              onClick={handleRefresh}
              className="kids-btn-glass"
              style={{ padding: '0.7rem 1rem' }}
              disabled={isRefreshing}
            >
              <RefreshCw size={18} className={isRefreshing ? 'spinning' : ''} />
              Revisar aula
            </button>
          </div>

          <div className={`kids-play-card ${isClassroomOpen ? 'is-open' : 'is-closed'}`}>
            <div>
              <p className="kids-play-card-label">
                {isClassroomOpen ? 'Todo listo' : 'Todavía no disponible'}
              </p>
              <h3 className="kids-play-card-title">
                {isClassroomOpen ? 'Tu juego ya te está esperando' : 'Puedes explorar tu panel mientras esperas'}
              </h3>
              <p className="kids-play-card-copy">
                {isClassroomOpen
                  ? `La sesión comenzó a las ${formatSessionStart(child?.session_started_at)}.`
                  : 'Tu tutor controla cuándo empieza la actividad para cuidar el aula.'}
              </p>
            </div>

            <Motion.button
              whileHover={isClassroomOpen ? { scale: 1.03 } : undefined}
              whileTap={isClassroomOpen ? { scale: 0.97 } : undefined}
              className={`kids-btn-game kids-play-button ${!isClassroomOpen ? 'is-disabled' : ''}`}
              onClick={handlePlayClick}
              type="button"
              aria-disabled={!isClassroomOpen}
            >
              {isClassroomOpen ? <Play fill="white" size={34} /> : <Lock size={32} />}
              {isClassroomOpen ? '¡Jugar ahora!' : 'Esperando al tutor'}
            </Motion.button>
          </div>
        </section>

        <section className="kids-dashboard-stats">
          {statsCards.map((card) => {
            const StatIcon = card.icon;

            return (
              <Motion.article
                key={card.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                className={`kids-panel-glass kids-stat-card tone-${card.tone}`}
              >
                <div className="kids-stat-icon">
                  <StatIcon size={22} />
                </div>
                <p className="kids-stat-label">{card.label}</p>
                <strong className="kids-stat-value">{card.value}</strong>
              </Motion.article>
            );
          })}
        </section>
      </div>

      <section className="kids-panel-glass kids-welcome-panel">
        <div>
          <p className="kids-panel-eyebrow">Tu progreso real</p>
          <h2 className="kids-panel-title">Tu tablero personal</h2>
        </div>

        <div className="kids-progress-list">
          <div className="kids-progress-item">
            <span className="kids-progress-label">Edad registrada</span>
            <strong>{child?.age ?? '-'} años</strong>
          </div>
          <div className="kids-progress-item">
            <span className="kids-progress-label">Color de avatar</span>
            <div className="kids-color-chip-row">
              <span
                className="kids-color-chip"
                style={{ background: child?.avatar_color || '#F59E0B' }}
                aria-hidden="true"
              />
              <strong>{child?.avatar_color || 'Sin color'}</strong>
            </div>
          </div>
          <div className="kids-progress-item">
            <span className="kids-progress-label">Estado del aula</span>
            <strong>{isClassroomOpen ? 'Lista para jugar' : 'Esperando apertura'}</strong>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showExit && (
          <div className="kids-exit-overlay">
            <Motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              className="kids-panel-glass kids-exit-modal"
            >
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>😢</div>
              <h3 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>
                ¿Quieres salir?
              </h3>
              <p style={{ fontSize: '1.1rem', marginBottom: '2rem', fontWeight: 600 }}>
                Tu dashboard seguirá aquí cuando regreses.
              </p>
              <div className="kids-exit-actions">
                <button
                  onClick={() => setShowExit(false)}
                  className="kids-btn-glass"
                  style={{ flex: 1, padding: '1rem', justifyContent: 'center' }}
                >
                  <X size={24} /> Me quedo
                </button>
                <button
                  onClick={handleLogout}
                  className="kids-btn-game"
                  style={{ flex: 1, background: '#EF4444' }}
                >
                  Sí, salir
                </button>
              </div>
            </Motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
