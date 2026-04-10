/**
 * assertBooleanField
 * ==================================================
 * Valida que un campo que esperamos como booleano realmente
 * lo sea antes de seguir con la lógica de negocio.
 *
 * POR QUÉ:
 * Un booleano incorrecto puede dejar acciones sensibles
 * en estados ambiguos. Es mejor fallar temprano y con un
 * mensaje claro que asumir y seguir.
 *
 * @param {unknown} value
 * @param {string} fieldName
 */
export const assertBooleanField = (value, fieldName) => {
  if (typeof value !== 'boolean') {
    const error = new Error(`El campo ${fieldName} debe ser booleano`);
    error.status = 400;
    throw error;
  }
};
