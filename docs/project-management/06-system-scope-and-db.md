# System Scope and DB

## Flujo principal del sistema

1. Tutor se registra o inicia sesion.
2. Tutor crea estudiante.
3. Sistema genera codigo unico.
4. Nino entra con codigo.
5. Nino juega minijuego.
6. Sistema guarda resultados.
7. Tutor consulta estadisticas.

## Modulos del sistema

- `Portal tutor`
- `App kids`
- `Backend API`
- `Base de datos`
- `Minijuego`

## Base de datos: minimo necesario

## Tabla `tutors` o `users`
- id
- full_name
- email
- password_hash
- role
- institution
- created_at

## Tabla `children`
- id
- tutor_id
- name
- age
- avatar_color
- daily_limit_minutes
- access_code
- created_at

## Tabla `game_sessions`
- id
- child_id
- level
- started_at
- finished_at
- duration_seconds
- completed

## Tabla `game_results`
- id
- session_id
- correct_answers
- wrong_answers
- score
- stars_earned
- skill_tag
- created_at

## Tabla `achievements` opcional
- id
- child_id
- badge_key
- unlocked_at

## Lo que necesita el juego para que el resto sirva

Si el juego no guarda estos datos, stats y seguimiento quedan cojos:

- nivel jugado
- aciertos y errores
- tiempo
- resultado final
- referencia al nino

## Recomendacion de arquitectura

Seguir este flujo:

- `route -> controller -> service -> DB`

No meter logica de negocio pesada en rutas.

## Carpetas objetivo

### Backend

```text
src/
  controllers/
  routes/
  services/
  middlewares/
  schemas/
  config/
  utils/
```

### Frontend

```text
src/
  pages/
  components/
  services/
  routes/
  context/
  styles/
```

### Juego

```text
game/
  scenes/
  levels/
  scripts/
  assets/
  exports/
```
