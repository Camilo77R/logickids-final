# Product Backlog PO

## Objetivo real del backlog

Este backlog no busca un MVP abstracto.
Busca reconstruir LogicKids hasta el estado actual de referencia del proyecto:

- portal tutor web completo
- flujo kids mobile completo
- adaptaciones mobile del portal tutor
- estadisticas por estudiante y por grupo
- perfil de tutor y perfil del nino
- minijuego integrado con persistencia de resultados

## Resultado objetivo

Al cerrar este backlog, el equipo debe poder mostrar:

1. Landing publica de LogicKids.
2. Registro y login de tutor.
3. Dashboard tutor.
4. Gestion completa de estudiantes.
5. Ingreso del nino con codigo.
6. Dashboard del nino.
7. Minijuego con niveles.
8. Guardado de resultados.
9. Estadisticas por estudiante.
10. Estadisticas grupales.
11. Perfil tutor y perfil kids.
12. Logros del nino.
13. Version mobile del portal tutor.

## Prioridades

- `P0`: obligatorio para llegar al estado objetivo funcional.
- `P1`: necesario para que el producto se vea completo y coherente.
- `P2`: valor extra o pulido final.

## EPICA 1. Fundacion y acceso del tutor

### HU-01 Setup de proyecto y entorno
- Prioridad: `P0`
- Como equipo quiero dejar repositorios, entornos y estructura base listos para trabajar sin bloqueo.

### HU-02 Backend base y salud del sistema
- Prioridad: `P0`
- Como equipo quiero tener backend, DB y endpoint de prueba funcionando para desbloquear el desarrollo.

### HU-03 Registro tutor
- Prioridad: `P0`
- Como tutor quiero registrarme con mis datos para acceder a la plataforma.

### HU-04 Login tutor
- Prioridad: `P0`
- Como tutor quiero iniciar sesion para entrar a mi dashboard.

### HU-05 Seguridad de acceso con JWT
- Prioridad: `P0`
- Como sistema quiero proteger las rutas para que solo usuarios autenticados accedan.

## EPICA 2. Portal tutor web

### HU-06 Landing publica
- Prioridad: `P1`
- Como visitante quiero ver una landing clara y atractiva para entender la propuesta de LogicKids.

### HU-07 Dashboard tutor
- Prioridad: `P0`
- Como tutor quiero ver un resumen de mi grupo y actividad para entrar rapido a lo importante.

### HU-08 Perfil del tutor
- Prioridad: `P1`
- Como tutor quiero editar mis datos para mantener mi perfil actualizado.

## EPICA 3. Gestion de estudiantes

### HU-09 Crear estudiante con codigo unico
- Prioridad: `P0`
- Como tutor quiero registrar un estudiante para que pueda ingresar al sistema con un codigo.

### HU-10 Listar estudiantes
- Prioridad: `P0`
- Como tutor quiero ver mi grupo para tener control de todos mis estudiantes.

### HU-11 Buscar estudiantes
- Prioridad: `P1`
- Como tutor quiero buscar rapidamente un estudiante para encontrarlo sin esfuerzo.

### HU-12 Editar estudiante
- Prioridad: `P1`
- Como tutor quiero actualizar la informacion de un estudiante para mantenerla correcta.

### HU-13 Eliminar estudiante
- Prioridad: `P1`
- Como tutor quiero retirar un estudiante del grupo con confirmacion para evitar errores.

### HU-14 Empty state de grupo
- Prioridad: `P1`
- Como tutor quiero ver un estado vacio claro cuando aun no tengo estudiantes.

## EPICA 4. Acceso y experiencia kids

### HU-15 Ingreso del nino con codigo
- Prioridad: `P0`
- Como nino quiero ingresar con un codigo para entrar a mi experiencia de juego.

### HU-16 Sesion activa del nino
- Prioridad: `P0`
- Como sistema quiero mantener la sesion del nino para que pueda navegar sin volver a autenticarse.

### HU-17 Dashboard del nino
- Prioridad: `P1`
- Como nino quiero ver mi avatar, acceso al juego y acciones principales.

### HU-18 Perfil del nino
- Prioridad: `P1`
- Como nino quiero elegir el color de mi avatar para sentir el espacio como propio.

### HU-19 Logros del nino
- Prioridad: `P1`
- Como nino quiero ver logros bloqueados y desbloqueados para sentir progreso.

### HU-20 Salida del nino
- Prioridad: `P1`
- Como nino quiero cerrar sesion desde mi dashboard para proteger mi acceso.

## EPICA 5. Minijuego y resultados

### HU-21 Lanzar minijuego
- Prioridad: `P0`
- Como nino quiero entrar al minijuego desde mi dashboard para comenzar la experiencia principal.

### HU-22 Nivel 1 jugable
- Prioridad: `P0`
- Como nino quiero completar un primer nivel para entender la mecanica.

### HU-23 Progresion por niveles
- Prioridad: `P0`
- Como nino quiero avanzar por varios niveles para que el juego tenga sentido de progreso.

### HU-24 Guardar resultados del juego
- Prioridad: `P0`
- Como sistema quiero guardar los resultados del juego para alimentar estadisticas.

### HU-25 Mostrar resultado inmediato
- Prioridad: `P1`
- Como nino quiero ver como me fue al terminar para entender mi desempeno.

## EPICA 6. Seguimiento del tutor

### HU-26 Ver detalle del estudiante
- Prioridad: `P0`
- Como tutor quiero ver datos basicos y contexto de un estudiante para entender su estado.

### HU-27 Ver estadisticas por estudiante
- Prioridad: `P0`
- Como tutor quiero consultar precision, sesiones, tiempo y recomendaciones por estudiante.

### HU-28 Ver estadisticas del grupo
- Prioridad: `P1`
- Como tutor quiero ver indicadores generales del grupo para identificar tendencias.

### HU-29 Recomendaciones simples
- Prioridad: `P1`
- Como tutor quiero recibir recomendaciones basicas para acompanar mejor al estudiante.

## EPICA 7. Portal tutor mobile

### HU-30 Landing mobile del portal tutor
- Prioridad: `P1`
- Como usuario movil quiero una version clara del portal para consultar la plataforma desde telefono.

### HU-31 Auth mobile del portal tutor
- Prioridad: `P1`
- Como tutor quiero poder registrarme e iniciar sesion desde mobile.

### HU-32 Dashboard mobile del tutor
- Prioridad: `P1`
- Como tutor quiero consultar el resumen de mi grupo desde mobile.

### HU-33 Gestion mobile de estudiantes
- Prioridad: `P1`
- Como tutor quiero ver grupo, empty state y modales principales desde mobile.

### HU-34 Stats y perfil mobile del tutor
- Prioridad: `P1`
- Como tutor quiero revisar estadisticas y perfil desde mobile.

## EPICA 8. Valor extra de presentacion

### HU-35 Descargar PDF por estudiante
- Prioridad: `P2`
- Como tutor quiero descargar un reporte del estudiante para compartir o revisar fuera de la plataforma.

### HU-36 Descargar PDF grupal
- Prioridad: `P2`
- Como tutor quiero descargar un consolidado del grupo para la presentacion y seguimiento.

## Definicion real de MVP

El MVP no es todo el backlog.
El MVP para LogicKids es:

- HU-01 a HU-05
- HU-07
- HU-09
- HU-10
- HU-15
- HU-16
- HU-21
- HU-22
- HU-23
- HU-24
- HU-26
- HU-27

Con eso ya existe el ciclo completo:

- tutor entra
- crea estudiante
- nino entra
- nino juega
- sistema guarda
- tutor consulta resultados

## Definicion de “estado actual objetivo”

Para llegar a la referencia visual y funcional del proyecto actual, el backlog debe cubrir:

- MVP completo
- portal tutor web completo
- experiencia kids completa
- estadisticas grupales
- perfiles
- logros
- portal tutor mobile

## Lo que NO debe bloquear al equipo

- multiples minijuegos distintos
- analitica avanzada
- PDF perfecto desde el principio
- refactors grandes antes del MVP
- mas animaciones o polish que funcionalidad
