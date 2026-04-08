# LogicKids - Pantallas Extraidas del Proyecto

## CONCEPTO

### QUE ES

Este documento no inventa un diseno nuevo.
Extrae las pantallas reales que ya existen en el proyecto para pasarlas a Pencil como si fuera su fuente tipo Figma.

### ANALOGIA

Es como sacar el plano de una casa ya construida.
No estamos imaginando habitaciones nuevas; estamos documentando las que ya existen para que todo el equipo vea la misma estructura.

### CUANDO SI

- cuando quiere pasar el proyecto actual a mockups en Pencil
- cuando necesita presentar pantallas a instructores
- cuando sus companeros necesitan una referencia visual unificada

### CUANDO NO

- cuando el objetivo es redisenar todo desde cero
- cuando aun no se han definido rutas o flujos del producto

### PARETO

El 20 por ciento que mas importa aqui es:

- sacar todas las rutas reales
- separar web y movil
- identificar los estados importantes de cada pantalla
- guardar el archivo Pencil dentro del repo

## FUENTE DE VERDAD

Las pantallas de este documento salen de estos routers:

- `logickids-frontend/src/App.jsx`
- `logickids-kids/src/App.jsx`

## WEB - PORTAL TUTOR

### 1. Landing

- ruta: `/`
- fuente: `logickids-frontend/src/pages/Landing.jsx`
- frame Pencil: `1440 x 1024`
- tipo: publica

**Bloques**

- navbar con logo y CTA
- hero principal
- doble entrada: jovenes y tutor/padre
- bloque de estadisticas
- grid de features
- CTA final
- footer

### 2. Login

- ruta: `/login`
- fuente: `logickids-frontend/src/pages/Login.jsx`
- frame Pencil: `1440 x 1024`
- tipo: publica

**Bloques**

- logo
- titulo
- enlace a registro
- formulario email y password
- boton principal
- estado error

### 3. Register

- ruta: `/register`
- fuente: `logickids-frontend/src/pages/Register.jsx`
- frame Pencil: `1440 x 1024`
- tipo: publica

**Bloques**

- logo
- titulo
- selector de rol
- formulario completo
- boton principal
- mensaje legal

### 4. Dashboard Tutor

- ruta: `/dashboard`
- fuente: `logickids-frontend/src/pages/Dashboard.jsx`
- frame Pencil: `1440 x 1024`
- tipo: privada

**Bloques**

- saludo
- fecha
- tarjetas de metricas
- lista corta de ninos
- acciones rapidas
- panel informativo lateral

### 5. Mi Grupo

- ruta: `/grupo`
- fuente: `logickids-frontend/src/pages/MyGroup.jsx`
- frame Pencil: `1440 x 1024`
- tipo: privada

**Bloques**

- header con CTA agregar estudiante
- buscador
- grid de tarjetas de estudiantes
- codigo de acceso con mostrar y copiar
- accion ver estadisticas
- modal crear o editar
- modal eliminar

### 6. Estadisticas de Nino

- ruta: `/grupo/:id`
- fuente: `logickids-frontend/src/pages/ChildStats.jsx`
- frame Pencil: `1440 x 1024`
- tipo: privada

**Bloques**

- regreso al grupo
- cabecera del estudiante
- metricas rapidas
- grafica semanal
- grafica por habilidad
- recomendaciones personalizadas

### 7. Estadisticas del Grupo

- ruta: `/estadisticas`
- fuente: `logickids-frontend/src/pages/GroupStats.jsx`
- frame Pencil: `1440 x 1024`
- tipo: privada

**Bloques**

- titulo
- metricas generales
- grafica de habilidades
- top 3 estudiantes
- recomendacion grupal

### 8. Perfil Tutor

- ruta: `/perfil`
- fuente: `logickids-frontend/src/pages/Profile.jsx`
- frame Pencil: `1440 x 1024`
- tipo: privada

**Bloques**

- avatar
- titulo
- formulario de perfil
- correo bloqueado
- boton guardar

## MOVIL - APP KIDS

### 1. Ingreso por Codigo

- ruta: `/jugar` en portal unificado
- ruta: `/` en app kids separada
- fuente: `logickids-frontend/src/pages/kids/CodeEntry.jsx`
- fuente alternativa: `logickids-kids/src/pages/CodeEntry.jsx`
- frame Pencil: `390 x 844`
- tipo: publica

**Bloques**

- icono principal
- saludo
- subtitulo
- 6 cajas de codigo
- boton jugar
- boton volver

### 2. Dashboard Kids

- ruta: `/jugar/dashboard`
- fuente: `logickids-frontend/src/pages/kids/KidsDashboard.jsx`
- fuente alternativa: `logickids-kids/src/pages/KidsDashboard.jsx`
- frame Pencil: `390 x 844`
- tipo: privada

**Bloques**

- top bar
- acciones secundarias
- avatar gigante
- saludo
- CTA gigante jugar
- modal salir

### 3. Logros

- ruta: `/jugar/logros`
- fuente: `logickids-frontend/src/pages/kids/Achievements.jsx`
- fuente alternativa: `logickids-kids/src/pages/Achievements.jsx`
- frame Pencil: `390 x 844`
- tipo: privada

**Bloques**

- header con volver
- titulo principal
- grid de insignias
- estado desbloqueado
- estado bloqueado

### 4. Perfil Kids

- ruta: `/jugar/perfil`
- fuente: `logickids-frontend/src/pages/kids/KidsProfile.jsx`
- fuente alternativa: `logickids-kids/src/pages/KidsProfile.jsx`
- frame Pencil: `390 x 844`
- tipo: privada

**Bloques**

- header con volver
- avatar grande
- titulo
- selector de color
- boton guardar

## ESTADOS QUE PENCIL DEBE INCLUIR

No basta con dibujar una sola vista por pantalla.
Estas son las variantes minimas que deben existir:

### Web

- login normal
- login con error
- register normal
- dashboard con datos
- mi grupo vacio
- mi grupo con estudiantes
- modal agregar estudiante
- modal eliminar estudiante
- child stats con datos
- group stats con datos
- profile editable

### Movil

- ingreso por codigo vacio
- ingreso por codigo completo
- dashboard kids normal
- dashboard kids con modal salir
- logros mixtos: bloqueados y desbloqueados
- perfil kids con color seleccionado

## ORDEN RECOMENDADO PARA DIBUJAR EN PENCIL

1. Landing
2. Login
3. Register
4. Dashboard Tutor
5. Mi Grupo
6. Child Stats
7. Group Stats
8. Profile
9. Code Entry
10. Kids Dashboard
11. Achievements
12. Kids Profile

## ARCHIVOS PENCIL ESPERADOS

- `design/pencil/logickids-web.epgz`
- `design/pencil/logickids-mobile.epgz`

## EXPORTS ESPERADOS

- `design/exports/logickids-web-v1.pdf`
- `design/exports/logickids-mobile-v1.pdf`
- `design/exports/logickids-web-v1.png`
- `design/exports/logickids-mobile-v1.png`
