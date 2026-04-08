# Sprint Plan

## Equipo

- `Camilo`: coordinacion, apoyo full-stack, juego
- `Cardona`: juego, apoyo backend
- `Garces`: backend
- `Jonathan`: frontend UI
- `Dorado`: frontend integracion

## Duracion sugerida

- Sprint de `2 semanas`
- Daily corta de `10 a 15 min`
- Review y retro al cierre de sprint

## Sprint 0. Orden minimo

Objetivo:
dejar reglas, entorno y tablero listos para no perder tiempo.

Entregables:

- repositorios listos
- ramas y convenciones definidas
- Trello organizado
- backlog PO y tecnico aprobados
- ambiente local y `.env.example`

## Sprint 1. Acceso del tutor

Objetivo:
cerrar autenticacion basica del tutor.

Historias:

- HU-02 Setup base
- HU-03 Registro tutor
- HU-04 Login tutor
- HU-05 Seguridad JWT

Meta:
el tutor ya entra de forma segura.

## Sprint 2. Gestion basica de estudiantes

Objetivo:
permitir que el tutor construya su grupo.

Historias:

- HU-06 Crear estudiante
- HU-07 Listar estudiantes
- HU-08 Ver detalle basico

Meta:
el tutor ya puede crear y ver estudiantes con codigo.

## Sprint 3. Base del juego

Objetivo:
cerrar el primer flujo real del nino.

Historias:

- HU-11 Ingreso con codigo
- HU-12 Sesion activa del nino
- HU-14 Lanzar minijuego
- HU-15 Jugar nivel 1

Meta:
un nino real puede entrar y jugar.

## Sprint 4. Progresion y persistencia

Objetivo:
hacer que jugar produzca datos utiles.

Historias:

- HU-16 Niveles progresivos
- HU-17 Guardar resultado del nivel
- HU-18 Resultado inmediato

Meta:
el minijuego ya genera progreso guardado.

## Sprint 5. Seguimiento del tutor

Objetivo:
cerrar el loop del MVP.

Historias:

- HU-19 Estadisticas por estudiante
- HU-23 Dashboard tutor
- HU-22 Perfil del tutor

Meta:
el tutor ya ve el impacto del juego.

## Sprint 6. Pulido y valor extra

Objetivo:
subir calidad sin romper el MVP.

Historias:

- HU-20 Estadisticas grupales
- HU-21 Recomendaciones simples
- HU-24 Dashboard nino
- HU-25 Logros
- HU-26 PDF estudiante
- HU-27 PDF grupo

## Asignacion recomendada por modulo

### Frontend
- `Jonathan`: pantallas, componentes, estados UI
- `Dorado`: servicios, conexion API, rutas protegidas, persistencia local

### Backend
- `Garces`: rutas, controladores, servicios, DB
- `Camilo`: integracion, arquitectura, apoyo en endpoints criticos

### Juego
- `Camilo`: flujo jugable, reglas y conexion al sistema
- `Cardona`: persistencia de resultados, metricas y apoyo tecnico

## Regla anti-bloqueo

Nadie debe esperar a otro para avanzar.

Ejemplos:

- front trabaja con mocks si back aun no termina
- juego puede definir payload de resultados antes de integrarlo
- back puede dejar contrato de API antes de UI final
