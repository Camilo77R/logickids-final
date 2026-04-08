# Stack and Architecture

## Stack propuesto

### Frontend web
- React
- React Router
- Axios
- CSS propio o tokens del proyecto

### Backend
- Node.js
- Express
- Zod
- JWT
- bcrypt

### DB
- Supabase PostgreSQL

### Juego
- motor o framework elegido por el equipo
- una escena base
- niveles progresivos

## Arquitectura objetivo

### Backend

```text
route -> controller -> service -> DB
```

### Frontend

```text
page -> component -> service(api) -> backend
```

### Juego

```text
scene -> gameplay logic -> result payload -> backend
```

## Regla de clean code para el equipo

- nombres claros
- funciones cortas
- una responsabilidad por modulo
- no mezclar UI con logica de negocio
- comentarios solo para explicar el por que

## Regla anti-caos

Si una pieza no tiene contrato claro con otra, no se empieza a programar a ciegas.
