# Matriz de Fallas y Deuda Técnica

Esta matriz no existe para culpar a nadie. Existe para que el equipo vea el proyecto con honestidad.

| Problema | Impacto | Riesgo | Estado actual | Acción recomendada | Prioridad |
| --- | --- | --- | --- | --- | --- |
| Contrato de errores inconsistente (`message` vs `error`) | Frontend frágil y parsing desigual | Medio | Parcialmente corregido en auth y 404 | Revisar todo backend y unificar | Alta |
| Hooks mezclados con providers en contextos | Lint y arquitectura menos limpia | Bajo | Corregido en tutor/niño | Mantener hooks separados | Media |
| Perfil del niño simulaba guardado local | UX engañosa | Medio | Corregido | Persistir solo acciones realmente soportadas | Alta |
| Área infantil con componentes demasiado genéricos | Mala percepción del producto | Medio | En corrección | Mantener dirección visual coherente y propia | Media |
| Lint global del frontend con errores heredados | Calidad inconsistente | Medio | Pendiente | Limpiar por módulos sin romper flujo del equipo | Alta |
| Backend sin configuración moderna de ESLint funcional | Menor capacidad de control automático | Medio | Pendiente | Migrar a `eslint.config.js` | Media |
| Algunas vistas aún arrastran imports/variables no usados | Ruido técnico | Bajo | Pendiente | Limpiar módulos por prioridad | Baja |

## Cómo usar esta matriz

- Alta: se intenta corregir en la siguiente ventana razonable.
- Media: se agenda y no se ignora.
- Baja: no bloquea, pero no debe olvidarse.
