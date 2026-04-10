# LogicKids — Fuente Oficial del Proyecto

Este documento es la puerta de entrada oficial para entender LogicKids sin perderse.
No intenta meter todo en un solo bloque: ahora funciona como índice y fuente de verdad
hacia guías más pequeñas, más claras y más útiles para seniors y novatos.

## 1. Qué es LogicKids

LogicKids es una plataforma educativa con dos experiencias separadas pero conectadas:

- Portal del tutor: administra estudiantes, abre/cierra aulas, consulta estadísticas y gestiona su cuenta.
- Portal del niño: entra con código, ve su dashboard y solo puede jugar cuando el tutor abre el aula.

La regla principal del producto es esta:

> autenticarse no siempre significa poder ejecutar una acción.

Ejemplo real:

- El tutor puede autenticarse con JWT y entrar a sus rutas privadas.
- El niño puede autenticarse con `access_code` y entrar a su dashboard.
- El niño solo puede jugar si `is_session_active === true`.

## 2. Arquitectura real del sistema

- Backend: `logickids-backend`
  Usa Express como capa de seguridad, validación, contratos HTTP y reglas de negocio.
- Base de datos: PostgreSQL vía Supabase
  La base de datos es la fuente oficial de verdad para tablas, relaciones, views,
  triggers y reglas persistentes. El backend no debe duplicar esas reglas.
- Frontend unificado: `logickids-frontend`
  Comparte router para tutor y niño, pero separa layouts y contexto.

Flujo principal del backend:

`route -> controller -> service -> DB`

Analogía:
La ruta es la recepcionista, el controller toma el pedido, el service hace el trabajo y la base de datos guarda la verdad.

Regla de autoridad:
La DB manda en el dato persistente. El backend manda en seguridad, permisos y contrato HTTP.

## 3. Reglas duras del proyecto

### Contrato HTTP

Éxito:

```json
{
  "success": true,
  "data": {},
  "message": "Opcional"
}
```

Error:

```json
{
  "success": false,
  "message": "Mensaje claro",
  "details": []
}
```

Regla:
No usar `error` como campo de respuesta. El contrato oficial de error usa `message`.

### Seguridad

- Tutor: JWT en `Authorization: Bearer <token>`.
- Niño: `access_code` como credencial de entrada.
- Juego del niño: depende de `is_session_active`.
- Ownership: un tutor nunca puede operar niños ajenos.
- No exponer detalles internos de errores al cliente.

### Frontend

- Todo lo infantil vive en `src/pages/kids/` o módulos relacionados.
- El layout del tutor no se mezcla con `kids.css`.
- El portal del tutor no se rediseña aquí salvo ajustes técnicos internos.

## 4. Guías oficiales

Las guías oficiales viven en `docs/manual/`:

1. [Arquitectura y estándares base](./docs/manual/README.md)
2. [Seguridad y autenticación](./docs/manual/01-seguridad-y-autenticacion.md)
3. [Rutas protegidas y permisos](./docs/manual/02-rutas-y-permisos.md)
4. [Flujos frontend tutor y niño](./docs/manual/03-flujos-frontend.md)
5. [Matriz de fallas y deuda técnica](./docs/manual/04-matriz-de-fallas.md)
6. [Clean code y contribución para novatos](./docs/manual/05-clean-code-y-contribucion.md)

## 5. Cómo leer esta documentación

Si usted es nuevo:

1. Lea este archivo.
2. Lea `docs/manual/README.md`.
3. Luego siga seguridad, rutas y frontend en ese orden.

Si usted ya conoce el proyecto:

1. Revise la matriz de fallas.
2. Confirme contratos, permisos y deuda activa antes de tocar código.

## 6. Definición práctica de solidez

En LogicKids, “que funciona” no basta.
Consideramos sólido un cambio cuando cumple estas cuatro cosas:

- Respeta el contrato HTTP oficial.
- Respeta permisos y ownership.
- No inventa datos que la base no soporta.
- Queda documentado con lenguaje entendible.

## 7. Regla final

Si una decisión contradice este documento y las guías enlazadas, no se improvisa.
Primero se corrige la documentación o se actualiza la implementación con criterio de equipo.
