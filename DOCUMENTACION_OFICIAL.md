# 🚀 LogicKids — Documentación Oficial y Convenciones de Arquitectura

**Este documento es la fuente de verdad (Single Source of Truth) para el desarrollo del proyecto de grado "LogicKids".** Aplica estricta y obligatoriamente para los 5 integrantes del equipo.

---

## 🏛️ 1. Arquitectura del Sistema (Micro-Monolito Escalable)

LogicKids abandona la arquitectura simple por una estructura orientada a eventos para sistemas educativos, combinando:

*   **Backend Híbrido (Express + Supabase):** No usamos Supabase solo como BaaS (Backend-as-a-Service). Toda la capa de seguridad, autenticación, firmas JWT personalizadas y reglas de negocio viajan a través de nuestro servidor Node.js/Express (`logickids-backend`).
*   **Base de Datos Reactiva (PostgreSQL):** La asignación de códigos de los niños se realiza de forma **automática en el servidor SQL usando Triggers y Functions** (ej. la inyección de la semilla criptográfica `access_code`). Esto impide que el Frontend interfiera o corrompa los códigos de seguridad infantil.
*   **Frontend Unificado (Vite + React):** La app del Tutor y el Motor visual de Niños coexisten en el mismo puerto (`5173`) bajo el mismo Router, dividiéndose únicamente por layouts lógicos (`AppLayout` vs `KidsLayout`) y un Scoping estricto de CSS puro.

---

## 🏗️ 2. Convenciones de la API (El Contrato Oficial)

Todos los desarrolladores de Backend deben respetar este contrato para evitar que el equipo de Frontend sufra bloqueos o inestabilidades ("White Screen of Death").

### Respuesta de Éxito (`HTTP 200 / 201`)
```json
{
  "success": true,
  "data": { "entidad": "valor" },
  "message": "Operación completada"
}
```

### Respuesta de Error (`HTTP 400 / 401 / 409 / 500`)
```json
{
  "success": false,
  "message": "Mensaje claro del error asimilable por el usuario",
  "details": ["Detalles técnicos (Opcional, usado en validaciones Zod)"]
}
```
*Note: El manejador de errores global de Express (`src/middlewares/errorHandler.js`) se encarga automáticamente de esto. **No envíes respuestas JSON manuales** en caso de error, simplemente haz `throw new Error(...)` o usa validaciones `Zod`.*

---

## 🔐 3. Seguridad y Estados

*   **Autenticación**: Se usa JWT nativo, emitido por el backend interno. El portal de adulto inyecta el token en las cabeceras (`Authorization: Bearer <token>`) a través del Wrapper `axios.interceptors`.
*   **App de Niños**: Los niños NO usan contraseña convencional. Usan un *Magic Code* (código de 6 dígitos) que inicia una sesión encriptada sin colisionar con el estado global (Contexto de `KidsContext` en paralelo a `AuthContext`).

---

## 👥 4. Metodología de Trabajo para 5 Personas

El principal riesgo en un equipo de 5 personas es "pisarse el código" o sobreescribir funcionalidades. 

1.  **Strict Feature Branching:** Todo trabajo inicia desde `develop` en su propia rama `feature/<nombre-componente-o-modulo>`. **Nadie hace commits a `main`.**
2.  **Pull Requests Obligatorios:** Para hacer merge a `develop`, al menos otro compañero de área debe aprobar el código.
3.  **Frontend-Backend Mocking:** Si el endpoint del backend aún no está listo, el desarrollador Frontend **debe hardcodear** (mockear) la llamada usando `axios` simulado y seguir trabajando. *Nunca se usa la frase "estoy esperando al backend"*.
4.  **No Múltiples Servidores en Local:** Ejecuten siempre `start-all.bat` para iniciar. Si ven errores `EADDRINUSE`, la regla es limpiar sus consolas y purgar los puertos con `taskkill /F /IM node.exe`.

---

## 🎨 5. Diseño y "Anti-Genericidad"

LogicKids **no** es un CRUD básico, es una plataforma gamificada de alto impacto. 

*   **Logos y SVG's Customizados:** Se ha integrado el componente `<LogicKidsLogo />` dibujado en SVG puro para escapar del estilo genérico "Bootstrap/Template".
*   **Layout Infantil Aislado:** Cualquier código de la experiencia de los niños debe estar en `src/pages/kids/`.
*   **CSS Limpio:** Todo uso del `.kids-theme` o variables `--kids-accent` está prohibido en componentes del Tutor.

*Documento firmado por el equipo principal de desarrollo. Validado para Grado 2024.*
