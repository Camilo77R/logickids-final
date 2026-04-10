# Rutas y Permisos

## Regla general

Una ruta pública no requiere JWT.
Una ruta protegida sí requiere `requireAuth`.

## Backend

### Públicas

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/health`
- `POST /api/children/login`
- `PATCH /api/children/profile`

### Protegidas por JWT

- `GET /api/auth/me`
- `PUT /api/auth/me`
- `GET /api/children`
- `POST /api/children`
- `PUT /api/children/:id`
- `DELETE /api/children/:id`
- `GET /api/children/:id/code`
- `POST /api/children/:id/session`
- `GET /api/groups`
- `GET /api/groups/:id`
- `GET /api/stats/alerts`
- `GET /api/stats/child/:id`
- `GET /api/stats/group/:groupId`
- rutas de notificaciones

## Frontend

### Públicas del tutor

- `/`
- `/login`
- `/register`

### Privadas del tutor

- `/dashboard`
- `/grupo`
- `/grupo/:id`
- `/estadisticas`
- `/perfil`

Estas están envueltas por `ProtectedRoute`.

### Portal del niño

- `/jugar` es pública.
- `/jugar/dashboard`
- `/jugar/logros`
- `/jugar/perfil`

Estas últimas viven detrás de `KidsLayout`.

## Distinción más importante

El niño autenticado puede entrar a sus rutas privadas.
Pero el botón de jugar solo se activa si el aula está abierta.

## Contrato de respuestas

Éxito:

```json
{
  "success": true,
  "data": {},
  "message": "Opcional"
}
```

Error:

```json
{
  "success": false,
  "message": "Mensaje claro",
  "details": []
}
```

## Antipatrón prohibido

No responder unas rutas con `message` y otras con `error`.
Ese tipo de inconsistencia rompe el contrato del proyecto.
