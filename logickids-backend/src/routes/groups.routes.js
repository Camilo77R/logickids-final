/**
 * Rutas de Grupos
 * GET  /api/groups       — Listar grupos del usuario
 * GET  /api/groups/:id   — Ver un grupo específico
 */

import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.js';
import { supabase } from '../config/supabase.js';

const router = Router();
router.use(requireAuth);

// Listar todos los grupos del usuario autenticado
router.get('/', async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('groups')
      .select('id, name, description, is_default, created_at')
      .eq('user_id', req.user.id)
      .order('is_default', { ascending: false });

    if (error) throw error;

    res.json({ success: true, data: { groups: data || [] } });
  } catch (err) {
    next(err);
  }
});

// Ver un grupo con sus niños
router.get('/:id', async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('groups')
      .select(`
        id, name, description, is_default, created_at,
        children (
          id, name, age, avatar_color, access_code, daily_limit_minutes, is_active
        )
      `)
      .eq('id', req.params.id)
      .eq('user_id', req.user.id)
      .maybeSingle();

    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: 'Grupo no encontrado' });

    // Solo niños activos
    data.children = (data.children || []).filter((c) => c.is_active);

    res.json({ success: true, data: { group: data } });
  } catch (err) {
    next(err);
  }
});

export default router;
