/**
 * Recommendations Service — Generación de recomendaciones pedagógicas.
 * =====================================================================
 * Genera recomendaciones PERSONALIZADAS basadas en el rendimiento real
 * del niño en cada skill_tag. No son genéricas — mencionan el nombre
 * del niño y habilidades específicas.
 *
 * Mapa de habilidades a recomendaciones:
 *   Dentro de la app → qué minijuego y nivel practicar
 *   Fuera de la app  → actividad complementaria real
 *
 * Las skill_tags deben coincidir con las que registra el motor de juego.
 */

/**
 * Mapa de habilidades: skill_tag → info pedagógica.
 * Ajustar los minigame_id cuando se definan en Godot.
 */
const SKILL_MAP = {
  clasificacion: {
    label: 'Clasificación',
    emoji: '🗂️',
    inApp: 'el minijuego de Categorías (nivel 1-2)',
    outside: 'ordenar objetos de la casa por color, tamaño o forma',
  },
  secuencias: {
    label: 'Secuencias',
    emoji: '🔢',
    inApp: 'el minijuego de Patrones (nivel 2)',
    outside: 'seguir recetas de cocina simples o armar rompecabezas por pasos',
  },
  comparacion: {
    label: 'Comparación',
    emoji: '⚖️',
    inApp: 'los retos de Mayor/Menor (nivel 1)',
    outside: 'comparar objetos del hogar y describir diferencias en voz alta',
  },
  logica_booleana: {
    label: 'Lógica Booleana',
    emoji: '🔮',
    inApp: 'el minijuego de Verdadero/Falso (nivel 3)',
    outside: 'jugar juegos de adivinanzas tipo "Sí o No" con preguntas lógicas',
  },
  memoria: {
    label: 'Memoria',
    emoji: '🧠',
    inApp: 'el modo Memoria del minijuego de Pares (nivel 2)',
    outside: 'jugar memorama con cartas físicas por 10 minutos al día',
  },
  conteo: {
    label: 'Conteo',
    emoji: '🔢',
    inApp: 'los ejercicios de Conteo Rápido (nivel 1)',
    outside: 'contar objetos cotidianos: escaleras, frutas, colores en la calle',
  },
  espacial: {
    label: 'Razonamiento Espacial',
    emoji: '🧩',
    inApp: 'el minijuego de Figuras y Formas (nivel 2)',
    outside: 'construir con bloques LEGO o resolver laberintos en papel',
  },
};

/**
 * Genera recomendaciones personalizadas basadas en skill stats.
 *
 * @param {Array} skillStats - Lista de { skill_tag, accuracy_pct, ... }
 * @param {string} name - Nombre del niño o grupo
 * @param {boolean} isGroup - Si es recomendación para un grupo
 * @returns {Array} Lista de recomendaciones formateadas
 */
export const generateRecommendations = (skillStats, name, isGroup = false) => {
  const recommendations = [];

  if (!skillStats || skillStats.length === 0) {
    return [
      {
        type: 'general',
        priority: 'info',
        emoji: '🎮',
        message: isGroup
          ? `${name} aún no tiene suficientes partidas para generar recomendaciones. ¡Anima a los estudiantes a jugar más!`
          : `${name} aún no tiene suficientes partidas. ¡Aníma${isGroup ? 'los' : 'la'} a jugar!`,
        action: null,
      },
    ];
  }

  // Habilidades con accuracy < 60% → necesitan práctica urgente
  const weakSkills = skillStats.filter((s) => Number(s.accuracy_pct || s.avg_accuracy_pct) < 60);
  // Habilidades con accuracy 60-79% → pueden mejorar
  const improvingSkills = skillStats.filter((s) => {
    const acc = Number(s.accuracy_pct || s.avg_accuracy_pct);
    return acc >= 60 && acc < 80;
  });
  // Habilidades con accuracy ≥ 80% → van bien
  const strongSkills = skillStats.filter((s) => Number(s.accuracy_pct || s.avg_accuracy_pct) >= 80);

  // ── Recomendaciones urgentes (habilidades débiles) ────────
  weakSkills.forEach((skill) => {
    const info = SKILL_MAP[skill.skill_tag] || {
      label: skill.skill_tag,
      emoji: '📚',
      inApp: `ejercicios de ${skill.skill_tag}`,
      outside: `actividades relacionadas con ${skill.skill_tag}`,
    };
    const acc = skill.accuracy_pct || skill.avg_accuracy_pct;

    recommendations.push({
      type: 'weak',
      priority: 'high',
      emoji: info.emoji,
      skill: info.label,
      accuracy: Number(acc),
      message: isGroup
        ? `El grupo tiene dificultades con ${info.label} (${acc}% de aciertos). Se recomienda practicar ${info.inApp}.`
        : `${name} está fallando en ${info.label} (solo ${acc}% de aciertos). Practica ${info.inApp}.`,
      action: {
        inApp: `Practicar ${info.inApp}`,
        outside: info.outside,
      },
    });
  });

  // ── Recomendaciones de mejora ─────────────────────────────
  improvingSkills.forEach((skill) => {
    const info = SKILL_MAP[skill.skill_tag] || {
      label: skill.skill_tag,
      emoji: '📈',
      inApp: `retos de ${skill.skill_tag}`,
      outside: `actividades de ${skill.skill_tag}`,
    };
    const acc = skill.accuracy_pct || skill.avg_accuracy_pct;

    recommendations.push({
      type: 'improving',
      priority: 'medium',
      emoji: info.emoji,
      skill: info.label,
      accuracy: Number(acc),
      message: isGroup
        ? `${info.label} va mejorando en el grupo (${acc}%). Un poco más de práctica y lo dominarán.`
        : `${name} va bien en ${info.label} (${acc}%). Con un poco más de práctica lo dominará.`,
      action: {
        inApp: `Continuar con ${info.inApp}`,
        outside: info.outside,
      },
    });
  });

  // ── Reconocimiento de fortalezas ──────────────────────────
  if (strongSkills.length > 0) {
    const skillLabels = strongSkills
      .map((s) => SKILL_MAP[s.skill_tag]?.label || s.skill_tag)
      .join(', ');

    recommendations.push({
      type: 'strength',
      priority: 'low',
      emoji: '⭐',
      message: isGroup
        ? `¡El grupo destaca en: ${skillLabels}! Excelente trabajo.`
        : `${name} destaca en: ${skillLabels}. ¡Sigue así!`,
      action: null,
    });
  }

  return recommendations;
};
