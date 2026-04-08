# LogicKids Design Handoff

## OBJETIVO

Este documento convierte el brief visual en instrucciones de trabajo para el equipo.
La meta es que el diseno no se quede solo en presentacion, sino que luego pueda implementarse en frontend.

## COMO PRESENTAR ESTO A LOS INSTRUCTORES

Presenten el material en este orden:

1. Problema actual
   El proyecto tenia pantallas funcionales, pero sin una guia visual unificada para web y movil.
2. Solucion
   Se creo un sistema de diseno centralizado, documentado en el repositorio, usando Pencil como herramienta de mockup.
3. Resultado
   El equipo ya puede construir pantallas coherentes, revisables y reutilizables.

## QUE DEBEN MOSTRAR

- 1 vista general de web
- 1 vista general de movil
- 1 pantalla de autenticacion
- 1 dashboard tutor
- 1 dashboard kids
- 1 slide o pagina con componentes reutilizables

## QUE GUARDAR EN EL REPOSITORIO

- archivo fuente Pencil
- export PDF para revision
- export PNG para vista rapida
- este brief actualizado si cambian decisiones importantes

## CONVENCION DE NOMBRES

### Archivos fuente

- `design/pencil/logickids-web.epgz`
- `design/pencil/logickids-mobile.epgz`

### Exportaciones

- `design/exports/logickids-web-v1.pdf`
- `design/exports/logickids-mobile-v1.pdf`
- `design/exports/logickids-components-v1.png`

## REGLAS DE IMPLEMENTACION

Cuando el equipo pase del mockup al codigo:

- route -> screen
- component -> bloque reutilizable
- token visual -> variable CSS

## TOKENS VISUALES QUE YA EXISTEN EN EL CODIGO

### Portal tutor

Referencia base:

- `logickids-frontend/src/styles/index.css`

### App kids

Referencia base:

- `logickids-kids/src/styles/index.css`

## DECISIONES DE DISENO QUE EL EQUIPO NO DEBE ROMPER

- Web y movil comparten marca, no estilo identico.
- Tutor portal prioriza lectura y gestion.
- Kids app prioriza accion y motivacion.
- El color principal no debe competir con todos los secundarios al mismo tiempo.
- El componente principal de cada pantalla debe ser evidente sin leer mucho.

## QUE HACER SI PENCIL NO SOPORTA ALGO

Si Pencil no permite un efecto exacto:

- prioricen layout
- prioricen jerarquia
- prioricen componentes
- no se bloqueen por sombras, blur o gradientes exactos

La funcion del mockup es comunicar la interfaz, no replicar cada pixel del CSS.

## SIGUIENTE PASO RECOMENDADO

Construir primero estos tres entregables:

1. `logickids-web.epgz`
2. `logickids-mobile.epgz`
3. `logickids-components-v1.png`

Con eso ya tienen algo defendible ante el instructor y util para el equipo.
