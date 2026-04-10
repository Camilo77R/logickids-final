/**
 * getApiErrorMessage
 * ==================================================
 * Extrae el mensaje más útil posible desde un error de Axios.
 *
 * POR QUÉ:
 * Muchos componentes del proyecto hacen exactamente la misma
 * pregunta: "¿qué mensaje le muestro al usuario?".
 * Centralizar esa lógica evita repetición y hace el código
 * más fácil de recrear para alguien que está aprendiendo.
 *
 * @param {unknown} error
 * @param {string} fallbackMessage
 * @returns {string}
 */
export const getApiErrorMessage = (error, fallbackMessage) => {
  return error?.response?.data?.message || error?.message || fallbackMessage;
};
