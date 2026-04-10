/**
 * Children Service — Lógica de negocio para gestión de niños.
 * =============================================================
 * Todas las operaciones relacionadas con niños en la DB.
 * Los tutores/padres solo pueden gestionar niños de sus propios grupos.
 *
 * Nota sobre el access_code:
 *   - Se genera automáticamente por el trigger `trg_gen_child_code` en PostgreSQL.
 *   - Nunca cambia una vez asignado.
 *   - El tutor puede verlo, copiarlo y compartirlo con el niño.
 */

import { supabase } from '../config/supabase.js';

/**
 * Obtiene el grupo por defecto del usuario.
 * En el MVP cada usuario tiene un grupo is_default=true.
 *
 * @param {string} userId
 * @returns {object} grupo
 */
const getDefaultGroup = async (userId) => {
  const { data, error } = await supabase
    .from('groups')
    .select('id, name')
    .eq('user_id', userId)
    .eq('is_default', true)
    .single();

  if (error || !data) {
    const err = new Error('No se encontró el grupo del usuario');
    err.status = 404;
    throw err;
  }

  return data;
};

/**
 * Verifica que un niño pertenece al usuario autenticado.
 * Previene que un tutor modifique niños de otro tutor.
 *
 * @param {string} childId
 * @param {string} userId
 * @throws Error 403 si el niño no pertenece al usuario
 */
const assertChildOwnership = async (childId, userId) => {
  const { data, error } = await supabase
    .from('children')
    .select('id, groups!inner(user_id)')
    .eq('id', childId)
    .eq('groups.user_id', userId)
    .maybeSingle();

  if (error) throw error;

  if (!data) {
    const err = new Error('No tienes acceso a este niño');
    err.status = 403;
    throw err;
  }
};

/**
 * Lista todos los niños del usuario (por todos sus grupos).
 * Incluye el access_code para que el tutor pueda compartirlo.
 *
 * @param {string} userId - ID del tutor autenticado
 * @returns {Array} Lista de niños con sus datos
 */
export const getChildrenByUser = async (userId) => {
  const { data, error } = await supabase
    .from('children')
    .select(`
      id,
      name,
      age,
      avatar_color,
      access_code,
      daily_limit_minutes,
      is_session_active,
      session_started_at,
      is_active,
      created_at,
      groups!inner (
        id,
        name,
        user_id
      )
    `)
    .eq('groups.user_id', userId)
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
};

/**
 * Crea un nuevo niño en el grupo del tutor.
 * El access_code se genera automáticamente via trigger en DB.
 *
 * @param {string} userId - ID del tutor autenticado
 * @param {{ name, age, avatar_color, daily_limit_minutes, group_id? }} childData
 * @returns {object} Niño creado con su access_code
 */
export const createChild = async (userId, childData) => {
  // Si no se especifica grupo, usar el grupo por defecto
  let groupId = childData.group_id;

  if (!groupId) {
    const defaultGroup = await getDefaultGroup(userId);
    groupId = defaultGroup.id;
  } else {
    // Verificar que el grupo pertenece al usuario
    const { data: group } = await supabase
      .from('groups')
      .select('id')
      .eq('id', groupId)
      .eq('user_id', userId)
      .maybeSingle();

    if (!group) {
      const err = new Error('El grupo no existe o no te pertenece');
      err.status = 403;
      throw err;
    }
  }

  const { data, error } = await supabase
    .from('children')
    .insert({
      group_id: groupId,
      name: childData.name,
      age: childData.age,
      avatar_color: childData.avatar_color || '#3B82F6',
      daily_limit_minutes: childData.daily_limit_minutes || 30,
      // access_code: generado por trigger automáticamente
    })
    .select('id, name, age, avatar_color, access_code, daily_limit_minutes, is_session_active, session_started_at, stars_total, created_at')
    .single();

  if (error) throw error;
  return data;
};

/**
 * Actualiza datos de un niño.
 * El tutor puede cambiar nombre, edad y límite diario.
 * El niño puede cambiar su avatar_color desde la app.
 *
 * @param {string} childId
 * @param {string} userId - Para verificar ownership
 * @param {{ name?, age?, avatar_color?, daily_limit_minutes? }} updates
 * @returns {object} Niño actualizado
 */
export const updateChild = async (childId, userId, updates) => {
  await assertChildOwnership(childId, userId);

  const { data, error } = await supabase
    .from('children')
    .update(updates)
    .eq('id', childId)
    .select('id, name, age, avatar_color, access_code, daily_limit_minutes, is_session_active, session_started_at, stars_total, updated_at')
    .single();

  if (error) throw error;
  return data;
};

/**
 * Elimina (soft delete) un niño — marca is_active = false.
 * No borra los datos históricos (sesiones, logros, etc.).
 *
 * @param {string} childId
 * @param {string} userId - Para verificar ownership
 */
export const deleteChild = async (childId, userId) => {
  await assertChildOwnership(childId, userId);

  const { error } = await supabase
    .from('children')
    .update({ is_active: false })
    .eq('id', childId);

  if (error) throw error;
};

/**
 * Obtiene el access_code de un niño específico.
 * Endpoint separado para que el tutor pueda "revelar" el código
 * (similar a show/hide en campos de contraseña).
 *
 * @param {string} childId
 * @param {string} userId - Para verificar ownership
 * @returns {{ access_code: string }}
 */
export const getChildCode = async (childId, userId) => {
  await assertChildOwnership(childId, userId);

  const { data, error } = await supabase
    .from('children')
    .select('access_code')
    .eq('id', childId)
    .single();

  if (error) throw error;
  return data;
};

/**
 * Busca un niño por su access_code (para login desde la app de niños).
 * Retorna datos públicos del niño y su grupo.
 *
 * @param {string} accessCode - Código de 6 caracteres
 * @returns {object} Datos del niño
 */
export const findChildByCode = async (accessCode) => {
  const { data, error } = await supabase
    .from('children')
    .select(`
      id,
      name,
      age,
      avatar_color,
      access_code,
      daily_limit_minutes,
      stars_total,
      is_session_active,
      session_started_at,
      is_active,
      groups (
        id,
        name,
        users (
          id,
          full_name,
          role
        )
      )
    `)
    .eq('access_code', accessCode.toUpperCase())
    .eq('is_active', true)
    .maybeSingle();

  if (error) throw error;

  if (!data) {
    const err = new Error('Código incorrecto. Pídeselo a tu profe o papá/mamá 😊');
    err.status = 404;
    throw err;
  }

  return data;
};

/**
 * Permite que el niño actualice su color de avatar desde la app infantil.
 *
 * POR QUÉ:
 * El color es una personalización segura y acotada que no requiere JWT.
 * El access_code funciona como credencial del niño para esta acción puntual.
 *
 * @param {string} accessCode
 * @param {string} avatarColor
 * @returns {object} Perfil del niño actualizado
 */
export const updateChildAvatarByCode = async (accessCode, avatarColor) => {
  const child = await findChildByCode(accessCode);

  const { data, error } = await supabase
    .from('children')
    .update({ avatar_color: avatarColor })
    .eq('id', child.id)
    .select(`
      id,
      name,
      age,
      avatar_color,
      access_code,
      daily_limit_minutes,
      stars_total,
      is_session_active,
      session_started_at,
      is_active,
      groups (
        id,
        name,
        users (
          id,
          full_name,
          role
        )
      )
    `)
    .single();

  if (error) throw error;
  return data;
};

/**
 * Abre o cierra la sesión de un niño (supervisión del tutor).
 * Parte central del nuevo foco del proyecto: Control del Tutor.
 *
 * POR QUÉ no seteamos `session_started_at` aquí:
 * La DB oficial ya tiene un trigger que decide cuándo inicia y termina
 * esa marca de tiempo. El backend solo expresa la intención:
 * abrir o cerrar el aula.
 *
 * @param {string} childId
 * @param {string} userId - Para verificar ownership
 * @param {boolean} active - TRUE para abrir, FALSE para cerrar
 * @returns {object} Niño con estado actualizado
 */
export const toggleChildSession = async (childId, userId, active) => {
  await assertChildOwnership(childId, userId);

  const { data, error } = await supabase
    .from('children')
    .update({ is_session_active: active })
    .eq('id', childId)
    .select('id, name, is_session_active, session_started_at, updated_at')
    .single();

  if (error) throw error;
  return data;
};

/**
 * Abre o cierra la sesión de todos los niños del usuario autenticado.
 *
 * POR QUÉ:
 * Evita que el frontend dispare una request por niño, lo cual es más frágil
 * y puede desalinear la interfaz con la base de datos si una parte falla.
 *
 * La hora de apertura/cierre también la resuelve la DB por trigger.
 * Este servicio no la duplica.
 *
 * @param {string} userId
 * @param {boolean} active
 * @returns {{ updatedCount: number, children: Array }}
 */
export const toggleAllChildrenSessions = async (userId, active) => {
  const ownedChildren = await getChildrenByUser(userId);
  const childIds = ownedChildren.map((child) => child.id);

  if (childIds.length === 0) {
    return { updatedCount: 0, children: [] };
  }

  const { data, error } = await supabase
    .from('children')
    .update({ is_session_active: active })
    .in('id', childIds)
    .select('id, name, is_session_active, session_started_at, updated_at');

  if (error) throw error;

  return {
    updatedCount: data?.length || 0,
    children: data || [],
  };
};
