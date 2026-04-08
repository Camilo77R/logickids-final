# Working Agreements

## Scrum simple para novatos

### Daily
- cada quien responde:
  - que hice
  - que hare
  - que me bloquea

### Sprint Planning
- elegir pocas historias, pero terminarlas bien

### Sprint Review
- mostrar funcionalidad real, no solo codigo

### Retrospective
- que funciono
- que fallo
- que se cambia en el siguiente sprint

## GitFlow simple

### Ramas
- `main`: produccion o entrega estable
- `develop`: integracion del equipo
- `feature/<nombre>`: trabajo individual por historia o tarea

### Flujo
1. crear rama desde `develop`
2. trabajar en `feature/...`
3. probar localmente
4. merge a `develop`
5. cuando el sprint este estable, preparar paso a `main`

## Reglas de trabajo

- nadie trabaja en `main`
- cada quien crea su rama
- hacer pull antes de push
- no mezclar muchas cosas en un mismo commit
- cada merge a `develop` debe compilar o correr

## Convencion de commits

- `feat: registro de tutor`
- `fix: validacion de login`
- `refactor: separa auth service`
- `docs: backlog sprint 2`

## Definition of Done general

Una historia esta `Done` cuando:

- cumple criterios de aceptacion
- fue probada localmente
- no rompe otra historia
- paso por integracion minima
- esta actualizada en Trello

## Regla anti-caos

Si una decision afecta front, back y juego, se acuerda antes de programar.
No se descubre la arquitectura al final.
