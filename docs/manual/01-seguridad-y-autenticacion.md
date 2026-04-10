# Seguridad y Autenticación

## Qué existe en LogicKids

Hay dos mecanismos distintos:

- Tutor/padre: JWT.
- Niño: `access_code`.

## Por qué no son iguales

El tutor administra el sistema, por eso usa identidad completa y token de sesión.
El niño usa una entrada sencilla porque la experiencia debe ser rápida, supervisada y sin contraseña tradicional.

## Flujo del tutor

1. Hace login en `/api/auth/login`.
2. El backend valida credenciales.
3. Devuelve `token` y `user`.
4. El frontend guarda `lk_token` y `lk_user`.
5. Axios adjunta el JWT automáticamente en `Authorization`.

## Flujo del niño

1. Ingresa su `access_code` en `/api/children/login`.
2. El backend valida que el niño exista y esté activo.
3. El frontend guarda `lk_access_code` y `lk_child`.
4. El dashboard del niño consulta periódicamente el estado real.

## Autorización del juego

La autenticación del niño solo demuestra quién es.
La autorización de juego depende de otra regla:

`child.is_session_active === true`

Eso evita que el niño juegue sin supervisión del tutor.
La DB oficial guarda esa verdad y el backend solo la expone hacia la API.

## Reglas críticas

- Nunca confiar solo en el frontend para permisos.
- Nunca mezclar JWT del tutor con sesión del niño.
- Nunca devolver detalles internos sensibles en errores.
- Siempre validar ownership cuando un tutor opera recursos de niños.
- Nunca duplicar en Node una regla que ya vive en un trigger o view oficial de la DB.

## Errores comunes

- Pensar que “login exitoso” significa “acción permitida”.
- Dejar shapes de error distintos entre middlewares.
- Guardar datos sensibles en localStorage sin validar su vigencia al rehidratar.
