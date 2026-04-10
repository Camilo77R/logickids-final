/**
 * Stats Service — Estadísticas de niños y grupos.
 * ==================================================
 * Consulta las vistas de PostgreSQL para obtener métricas
 * pedagógicas procesadas y listas para mostrar en el dashboard.
 *
 * Vistas usadas:
 *   v_child_stats        — Resumen general por niño
 *   v_child_skill_stats  — Rendimiento por habilidad/skill_tag
 *   v_child_weekly_progress — Progreso semanal para gráficos
 *
 * Estos servicios NO hacen cálculos de negocio: la DB ya los hizo.
 * El backend solo traduce el shape de las vistas al contrato HTTP
 * que ya consume el frontend.
 */

import { supabase } from '../config/supabase.js';
import { generateRecommendations } from './recommendations.service.js';

/**
 * Estadísticas individuales completas de un niño.
 * Incluye resumen general, skills y recomendaciones.
 *
 * @param {string} childId
 * @param {string} userId - Para verificar que el niño pertenece al tutor
 * @returns {object} Estadísticas completas
 */
export const getChildStats = async (childId, userId) => {
  // ── Verificar ownership ───────────────────────────────────
  const { data: child, error: childError } = await supabase
    .from('children')
    .select('id, name, age, avatar_color, daily_limit_minutes, groups!inner(user_id)')
    .eq('id', childId)
    .eq('groups.user_id', userId)
    .maybeSingle();

  if (childError) throw childError;
  if (!child) {
    const err = new Error('Niño no encontrado o sin acceso');
    err.status = 404;
    throw err;
  }

  // ── Stats generales (desde la vista v_child_stats) ────────
  const { data: generalStats, error: statsError } = await supabase
    .from('v_child_stats')
    .select('*')
    .eq('child_id', childId)
    .maybeSingle();

  if (statsError) throw statsError;

  // ── Stats por habilidad ───────────────────────────────────
  const { data: skillStats, error: skillError } = await supabase
    .from('v_child_skill_stats')
    .select('skill_tag, correct_count, wrong_count, accuracy_pct, avg_reaction_ms')
    .eq('child_id', childId)
    .order('accuracy_pct', { ascending: true }); // Peores primero (más relevantes)

  if (skillError) throw skillError;

  // ── Progreso semanal (últimas 8 semanas) ──────────────────
  // La DB oficial expone `weekly_accuracy_pct` y `avg_max_combo`.
  // Aquí no recalculamos nada: solo renombramos `weekly_accuracy_pct`
  // a `accuracy_pct` para no romper el contrato que ya consume la UI.
  const { data: weeklyProgress, error: weeklyError } = await supabase
    .from('v_child_weekly_progress')
    .select('week_start, sessions_count, weekly_accuracy_pct, avg_max_combo')
    .eq('child_id', childId)
    .order('week_start', { ascending: false })
    .limit(8);

  if (weeklyError) throw weeklyError;

  // ── Logros ────────────────────────────────────────────────
  const { data: achievements, error: achError } = await supabase
    .from('achievements')
    .select('achievement_key, stars_total, unlocked_at')
    .eq('child_id', childId)
    .order('unlocked_at', { ascending: false });

  if (achError) throw achError;

  // ── Minutos jugados hoy ───────────────────────────────────
  const today = new Date().toISOString().split('T')[0];
  const { data: todayLog } = await supabase
    .from('daily_play_log')
    .select('minutes_played')
    .eq('child_id', childId)
    .eq('play_date', today)
    .maybeSingle();

  // ── Recomendaciones personalizadas ────────────────────────
  const recommendations = generateRecommendations(skillStats || [], child.name);

  return {
    child: {
      id: child.id,
      name: child.name,
      age: child.age,
      avatar_color: child.avatar_color,
      daily_limit_minutes: child.daily_limit_minutes,
    },
    general: generalStats || {
      total_sessions: 0,
      total_attempts: 0,
      accuracy_pct: 0,
      total_minutes_played: 0,
      last_played_at: null,
      total_stars: 0,
    },
    skills: skillStats || [],
    weekly_progress: (weeklyProgress || [])
      .map((week) => ({
        week_start: week.week_start,
        sessions_count: week.sessions_count,
        accuracy_pct: Number(week.weekly_accuracy_pct) || 0,
        avg_max_combo: Number(week.avg_max_combo) || 0,
        total_minutes: 0,
      }))
      .reverse(), // Cronológico para gráficos
    achievements: achievements || [],
    today_minutes: todayLog?.minutes_played || 0,
    recommendations,
  };
};

/**
 * Estadísticas grupales de todos los niños del tutor.
 * Útil para identificar qué habilidades mejorar a nivel de grupo.
 *
 * @param {string} groupId
 * @param {string} userId - Para verificar ownership del grupo
 * @returns {object} Estadísticas del grupo
 */
export const getGroupStats = async (groupId, userId) => {
  // ── Verificar que el grupo pertenece al usuario ───────────
  const { data: group, error: groupError } = await supabase
    .from('groups')
    .select('id, name')
    .eq('id', groupId)
    .eq('user_id', userId)
    .maybeSingle();

  if (groupError) throw groupError;
  if (!group) {
    const err = new Error('Grupo no encontrado o sin acceso');
    err.status = 404;
    throw err;
  }

  // ── Stats de todos los niños del grupo ────────────────────
  const { data: childrenStats, error: statsError } = await supabase
    .from('v_child_stats')
    .select('*')
    .eq('group_id', groupId);

  if (statsError) throw statsError;

  // ── Skills del grupo (promedio por skill_tag) ─────────────
  const { data: childrenInGroup } = await supabase
    .from('children')
    .select('id')
    .eq('group_id', groupId)
    .eq('is_active', true);

  const childIds = (childrenInGroup || []).map((c) => c.id);

  let groupSkills = [];
  if (childIds.length > 0) {
    const { data: skillData } = await supabase
      .from('v_child_skill_stats')
      .select('skill_tag, correct_count, wrong_count, accuracy_pct')
      .in('child_id', childIds);

    // Agrupar y promediar por skill_tag
    if (skillData?.length) {
      const skillMap = {};
      skillData.forEach((s) => {
        if (!skillMap[s.skill_tag]) {
          skillMap[s.skill_tag] = { total_accuracy: 0, count: 0, correct: 0, wrong: 0 };
        }
        skillMap[s.skill_tag].total_accuracy += Number(s.accuracy_pct);
        skillMap[s.skill_tag].count += 1;
        skillMap[s.skill_tag].correct += s.correct_count;
        skillMap[s.skill_tag].wrong += s.wrong_count;
      });

      groupSkills = Object.entries(skillMap)
        .map(([skill_tag, d]) => ({
          skill_tag,
          avg_accuracy_pct: Math.round(d.total_accuracy / d.count),
          total_correct: d.correct,
          total_wrong: d.wrong,
        }))
        .sort((a, b) => a.avg_accuracy_pct - b.avg_accuracy_pct);
    }
  }

  // ── Calcular métricas grupales ────────────────────────────
  const stats = childrenStats || [];
  const totalChildren = stats.length;

  const groupAvgAccuracy =
    totalChildren > 0
      ? Math.round(stats.reduce((sum, c) => sum + Number(c.accuracy_pct), 0) / totalChildren)
      : 0;

  const totalSessions = stats.reduce((sum, c) => sum + (c.total_sessions || 0), 0);
  const totalMinutes = stats.reduce((sum, c) => sum + (c.total_minutes_played || 0), 0);

  // Top performers (los 3 con mejor accuracy)
  const topPerformers = [...stats]
    .sort((a, b) => Number(b.accuracy_pct) - Number(a.accuracy_pct))
    .slice(0, 3);

  // Recomendaciones grupales
  const groupRecommendations = generateRecommendations(groupSkills, group.name, true);

  return {
    group: { id: group.id, name: group.name },
    summary: {
      total_children: totalChildren,
      avg_accuracy_pct: groupAvgAccuracy,
      total_sessions: totalSessions,
      total_minutes_played: totalMinutes,
    },
    children_stats: stats,
    skills: groupSkills,
    top_performers: topPerformers,
    recommendations: groupRecommendations,
  };
};

/**
 * Obtiene las recomendaciones urgentes (Dashboard) desde la vista v_active_recommendations
 * para los niños que pertenecen al tutor.
 */
export const getDashboardAlerts = async (userId) => {
  // 1. Obtener grupos del tutor
  const { data: groups } = await supabase
    .from('groups')
    .select('id')
    .eq('user_id', userId);
    
  if (!groups || groups.length === 0) return [];
  const groupIds = groups.map(g => g.id);

  // 2. Obtener niños
  const { data: children } = await supabase
    .from('children')
    .select('id')
    .in('group_id', groupIds);
    
  const childIds = (children || []).map(c => c.id);

  // 3. Consultar la vista
  // Como Supabase OR complex es tedioso, traemos todo y filtramos en backend
  const { data: alerts, error } = await supabase
    .from('v_active_recommendations')
    .select('*')
    .order('severity_order', { ascending: true });

  if (error) throw error;

  // Filtrar solo los que correspondan al tutor
  return alerts.filter(a => {
    if (a.target_type === 'group') return groupIds.includes(a.target_id);
    if (a.target_type === 'child') return childIds.includes(a.target_id);
    return false;
  }).slice(0, 5); // Max 5 alertas en el dashboard
};
