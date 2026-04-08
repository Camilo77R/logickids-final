# Technical Backlog

Este documento baja el backlog de producto a modulos tecnicos.

## Frontend web

### Ya avanzado
- registro tutor
- login tutor
- base visual de pantallas

### Pendiente MVP
- rutas protegidas
- dashboard tutor
- lista de estudiantes
- modal crear estudiante
- detalle de estudiante
- estadisticas por estudiante
- perfil tutor

## Frontend mobile

### Kids
- code entry
- dashboard del nino
- logros
- perfil

### Portal tutor adaptado a mobile
- revisar y pulir versiones `WPM-*`

## Backend

### Ya avanzado
- setup base
- auth register
- auth login

### Pendiente MVP
- middleware JWT
- crear estudiante
- listar estudiantes
- detalle de estudiante
- endpoint login por codigo del nino
- guardar resultado del juego
- leer estadisticas por estudiante

## Juego

### MVP minimo
- un minijuego
- 3 niveles
- estado de inicio
- reglas claras
- fin de nivel
- resultado con puntaje
- payload de salida hacia backend

### Datos minimos que debe enviar
- `child_id` o referencia de sesion
- `level`
- `attempts`
- `correct_answers`
- `wrong_answers`
- `duration_seconds`
- `completed`

## Integracion

### Contratos que deben quedar definidos antes
- login nino por codigo
- payload de resultado del juego
- respuesta para stats del estudiante

## QA / integracion final

- tutor crea estudiante
- nino entra con codigo
- nino juega
- resultado se guarda
- tutor ve cambio en stats
