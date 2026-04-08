# Target State Roadmap

## Que estamos intentando reconstruir

La meta no es solo hacer un MVP generico.
La meta es llegar al estado actual de referencia del proyecto ya modelado:

- landing web
- login y register
- dashboard tutor
- mi grupo con variantes
- estadisticas por estudiante
- estadisticas grupales
- perfil tutor
- code entry kids
- dashboard kids
- logros
- perfil kids
- adaptaciones mobile del portal tutor

## Orden correcto para llegar a ese punto

### Nivel 1. Hacer que el sistema respire
- setup
- auth
- JWT

### Nivel 2. Hacer que el tutor construya el grupo
- crear estudiante
- listar grupo
- ver detalle basico

### Nivel 3. Hacer real la experiencia del nino
- login por codigo
- dashboard kids
- minijuego base

### Nivel 4. Hacer que el juego deje huella
- niveles
- guardar resultados
- resultado inmediato

### Nivel 5. Hacer visible el valor para el tutor
- stats por estudiante
- dashboard tutor
- perfil tutor
- editar/eliminar estudiante

### Nivel 6. Completar el estado actual del producto
- stats grupales
- recomendaciones
- logros
- perfil kids
- portal tutor mobile

### Nivel 7. Subir nivel de demo
- PDF estudiante
- PDF grupo

## Regla de decision

Cuando duden entre varias cosas, pregunten:

`Esto acerca al flujo tutor -> nino -> juego -> resultado -> estadistica?`

Si la respuesta es no, no debe ir primero.
