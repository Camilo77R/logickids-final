/**
 * Notifications Controller — Feed de actividad del tutor.
 */

import { supabase } from '../config/supabase.js';

/**
 * GET /api/notifications
 * Retorna notificaciones del tutor (no leídas primero, últimas 30).
 */
export const getNotifications = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('notifications')
      .select(`
        id,
        type,
        message,
        is_read,
        created_at,
        children (
          id,
          name,
          avatar_color
        )
      `)
      .eq('user_id', req.user.id)
      .order('is_read', { ascending: true })   // No leídas primero
      .order('created_at', { ascending: false })
      .limit(30);

    if (error) throw error;

    const unreadCount = (data || []).filter((n) => !n.is_read).length;

    res.json({
      success: true,
      data: { notifications: data || [], unread_count: unreadCount },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * PATCH /api/notifications/:id/read
 * Marca una notificación como leída.
 */
export const markAsRead = async (req, res, next) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', id)
      .eq('user_id', req.user.id); // Seguridad: solo el dueño puede marcar

    if (error) throw error;

    res.json({ success: true, message: 'Notificación leída' });
  } catch (err) {
    next(err);
  }
};

/**
 * PATCH /api/notifications/read-all
 * Marca todas las notificaciones como leídas.
 */
export const markAllAsRead = async (req, res, next) => {
  try {
    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('user_id', req.user.id)
      .eq('is_read', false);

    if (error) throw error;

    res.json({ success: true, message: 'Todas las notificaciones marcadas como leídas' });
  } catch (err) {
    next(err);
  }
};
