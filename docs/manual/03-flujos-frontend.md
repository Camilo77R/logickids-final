# Flujos Frontend: Tutor y Niño

## Tutor

El tutor usa:

- `AuthProvider`
- `ProtectedRoute`
- `AppLayout`

### Qué hace el sistema

- rehidrata sesión con `GET /auth/me`;
- limpia token inválido;
- redirige al login cuando corresponde.

## Niño

El niño usa:

- `KidsProvider`
- `KidsLayout`
- páginas en `src/pages/kids/`

### Qué hace el sistema

- entra con código;
- guarda sesión infantil por separado;
- refresca el estado del niño;
- permite ver dashboard aunque el aula esté cerrada;
- habilita jugar solo con `is_session_active`.

## Por qué esta separación importa

Analogía:

El tutor usa la oficina administrativa.
El niño usa la sala de actividades.
Ambos están en el mismo edificio, pero no tienen el mismo tipo de llave.

## Reglas de UI

- No tocar la disposición visual del tutor si no es necesario.
- El portal del niño puede ser más lúdico, pero no debe inventar datos.
- Si no hay endpoint real para algo, se debe decir con honestidad o dejarlo fuera.

## Decisión importante de esta iteración

Los logros del niño ya no se presentan como demo falsa.
La interfaz ahora se apoya en progreso real disponible o en mensajes honestos.
