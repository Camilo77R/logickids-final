/**
 * Auth Service — Lógica de negocio para autenticación.
 * ======================================================
 * Contiene las operaciones de DB para registro e inicio de sesión.
 * Los controladores llaman estas funciones, no acceden a Supabase directamente.
 *
 * Flujo de registro:
 *   1. Verificar que el email no existe
 *   2. Hashear contraseña con bcrypt (10 rounds)
 *   3. Crear usuario en tabla `users`
 *   4. Crear grupo por defecto en tabla `groups`
 *   5. Retornar usuario sin password_hash + JWT
 *
 * Flujo de login:
 *   1. Buscar usuario por email
 *   2. Comparar contraseña con bcrypt
 *   3. Retornar usuario + JWT
 */

import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { supabase } from '../config/supabase.js';
import { env } from '../config/env.js';

// Rounds de bcrypt — 10 es el balance óptimo seguridad/velocidad
const BCRYPT_ROUNDS = 10;

/**
 * Genera un JWT firmado con los datos del usuario.
 * @param {{ id: string, email: string, role: string }} user
 * @returns {string} token JWT
 */
const generateToken = (user) =>
  jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN }
  );

/**
 * Registra un nuevo tutor o padre.
 * También crea su grupo por defecto (grupo inicial del MVP).
 *
 * La tabla `users` sí acepta `admin` porque ese rol existe en el dominio,
 * pero no se expone en el registro público.
 *
 * @param {{ full_name, email, password, role, institution }} data
 * @returns {{ user, token }}
 * @throws Error si el email ya está en uso
 */
export const registerUser = async (data) => {
  const { full_name, email, password, role, institution } = data;

  // ── 1. Verificar email único ──────────────────────────────
  const { data: existing } = await supabase
    .from('users')
    .select('id')
    .eq('email', email)
    .maybeSingle();

  if (existing) {
    const err = new Error('Este correo ya está registrado');
    err.status = 409;
    throw err;
  }

  // ── 2. Hashear contraseña ─────────────────────────────────
  const password_hash = await bcrypt.hash(password, BCRYPT_ROUNDS);

  // ── 3. Crear usuario ──────────────────────────────────────
  const { data: newUser, error: userError } = await supabase
    .from('users')
    .insert({
      full_name,
      email,
      password_hash,
      role,
      institution: institution || null,
    })
    .select('id, full_name, email, role, institution, created_at')
    .single();

  if (userError) throw userError;

  // ── 4. Crear grupo por defecto ────────────────────────────
  // Para tutores: "Mi grupo" | Para padres: "Mis hijos"
  // No contemplamos `admin` aquí porque no entra por este flujo público.
  const defaultGroupName = role === 'tutor' ? 'Mi grupo' : 'Mis hijos';

  const { error: groupError } = await supabase
    .from('groups')
    .insert({
      user_id: newUser.id,
      name: defaultGroupName,
      is_default: true,
    });

  if (groupError) throw groupError;

  // ── 5. Generar token y retornar ───────────────────────────
  const token = generateToken(newUser);

  return { user: newUser, token };
};

/**
 * Autentica un usuario existente.
 *
 * @param {{ email, password }} credentials
 * @returns {{ user, token }}
 * @throws Error si las credenciales son incorrectas
 */
export const loginUser = async ({ email, password }) => {
  // ── 1. Buscar usuario por email ───────────────────────────
  const { data: user, error } = await supabase
    .from('users')
    .select('id, full_name, email, role, institution, password_hash, is_active, created_at')
    .eq('email', email)
    .maybeSingle();

  if (error) throw error;

  // Mensaje genérico para no revelar si el email existe o no
  const invalidCredentials = () => {
    const err = new Error('Correo o contraseña incorrectos');
    err.status = 401;
    return err;
  };

  if (!user) throw invalidCredentials();

  // Verificar que la cuenta está activa
  if (!user.is_active) {
    const err = new Error('Esta cuenta ha sido desactivada');
    err.status = 403;
    throw err;
  }

  // ── 2. Comparar contraseña ────────────────────────────────
  const isValid = await bcrypt.compare(password, user.password_hash);
  if (!isValid) throw invalidCredentials();

  // ── 3. Retornar usuario (sin hash) + token ────────────────
  const { password_hash: _, ...safeUser } = user;
  const token = generateToken(safeUser);

  return { user: safeUser, token };
};

/**
 * Obtiene el perfil del usuario autenticado.
 *
 * @param {string} userId - ID del usuario del JWT
 * @returns {object} Datos del usuario
 */
export const getUserProfile = async (userId) => {
  const { data: user, error } = await supabase
    .from('users')
    .select('id, full_name, email, role, institution, created_at, updated_at')
    .eq('id', userId)
    .single();

  if (error) throw error;
  return user;
};

/**
 * Actualiza el perfil del usuario autenticado.
 *
 * @param {string} userId
 * @param {{ full_name?, institution? }} updates
 * @returns {object} Usuario actualizado
 */
export const updateUserProfile = async (userId, updates) => {
  const allowedFields = {};
  if (updates.full_name) allowedFields.full_name = updates.full_name;
  if (updates.institution !== undefined) allowedFields.institution = updates.institution;

  const { data, error } = await supabase
    .from('users')
    .update(allowedFields)
    .eq('id', userId)
    .select('id, full_name, email, role, institution, updated_at')
    .single();

  if (error) throw error;
  return data;
};
