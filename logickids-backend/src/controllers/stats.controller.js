/**
 * Stats Controller — Estadísticas individuales y grupales.
 */

import { getChildStats, getGroupStats, getDashboardAlerts } from '../services/stats.service.js';

/**
 * GET /api/stats/child/:id
 * Estadísticas completas de un niño individual.
 * Incluye skills, progreso semanal, logros y recomendaciones.
 */
export const childStats = async (req, res, next) => {
  try {
    const { id } = req.params;
    const stats = await getChildStats(id, req.user.id);

    res.json({
      success: true,
      data: stats,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/stats/group/:groupId
 * Estadísticas agregadas de todo el grupo.
 * Incluye promedio de accuracy, top performers y recomendaciones grupales.
 */
export const groupStats = async (req, res, next) => {
  try {
    const { groupId } = req.params;
    const stats = await getGroupStats(groupId, req.user.id);

    res.json({
      success: true,
      data: stats,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/stats/alerts
 * Recomendaciones críticas y alertas urgentes para el Dashboard
 */
export const dashboardAlerts = async (req, res, next) => {
  try {
    const alerts = await getDashboardAlerts(req.user.id);
    res.json({
      success: true,
      data: alerts,
    });
  } catch (err) {
    next(err);
  }
};
