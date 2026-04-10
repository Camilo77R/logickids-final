import { motion as Motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, Trophy, Rocket, Lock } from 'lucide-react';
import { useKids } from '../../hooks/useKids';

const MILESTONES = [
  { id: 'launch', label: 'Despegue', threshold: 1, icon: Rocket },
  { id: 'explorer', label: 'Explorador', threshold: 10, icon: Trophy },
  { id: 'captain', label: 'Capitán', threshold: 25, icon: Trophy },
];

export default function Achievements() {
  const { child } = useKids();
  const starsTotal = child?.stars_total ?? 0;

  return (
    <div className="kids-dashboard-shell">
      <div className="kids-dashboard-topbar">
        <Link to="/jugar/dashboard" className="kids-btn-glass" style={{ padding: '0.75rem 1rem' }}>
          <Home size={20} /> Volver
        </Link>
        <div className="kids-btn-glass" style={{ background: 'rgba(245, 158, 11, 0.22)', pointerEvents: 'none', padding: '0.75rem 1rem' }}>
          <Trophy size={20} /> Mis logros
        </div>
      </div>

      <section className="kids-panel-glass kids-welcome-panel">
        <p className="kids-panel-eyebrow">Progreso real</p>
        <h1 className="kids-panel-title">Tus estrellas cuentan la historia</h1>
        <p className="kids-hero-subtitle" style={{ maxWidth: 'unset', marginTop: '0.75rem' }}>
          Aquí no inventamos medallas falsas. Este panel usa tu progreso real para mostrar cómo vas creciendo.
        </p>

        <div className="kids-dashboard-stats" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginTop: '1.5rem' }}>
          <article className="kids-panel-glass kids-stat-card tone-gold">
            <div className="kids-stat-icon">
              <Trophy size={22} />
            </div>
            <p className="kids-stat-label">Estrellas acumuladas</p>
            <strong className="kids-stat-value">{starsTotal}</strong>
          </article>

          <article className="kids-panel-glass kids-stat-card tone-blue">
            <div className="kids-stat-icon">
              <Rocket size={22} />
            </div>
            <p className="kids-stat-label">Meta siguiente</p>
            <strong className="kids-stat-value">
              {MILESTONES.find((milestone) => starsTotal < milestone.threshold)?.threshold ?? 'Completada'}
            </strong>
          </article>
        </div>
      </section>

      <section className="kids-milestones-grid">
        {MILESTONES.map((milestone, index) => {
          const Icon = milestone.icon;
          const unlocked = starsTotal >= milestone.threshold;

          return (
            <Motion.article
              key={milestone.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className={`kids-panel-glass kids-milestone-card ${unlocked ? 'is-unlocked' : 'is-locked'}`}
            >
              <div className="kids-milestone-icon">
                {unlocked ? <Icon size={28} /> : <Lock size={28} />}
              </div>
              <h2 className="kids-panel-title" style={{ fontSize: '1.4rem' }}>{milestone.label}</h2>
              <p className="kids-play-card-copy" style={{ marginTop: '0.5rem' }}>
                {unlocked
                  ? `Ya alcanzaste esta meta con ${starsTotal} estrellas.`
                  : `Te faltan ${milestone.threshold - starsTotal} estrellas para desbloquearla.`}
              </p>
            </Motion.article>
          );
        })}
      </section>
    </div>
  );
}
