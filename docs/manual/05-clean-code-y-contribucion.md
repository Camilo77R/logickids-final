# Clean Code y Contribución

## Regla madre

El código se lee más veces de las que se escribe.

## Qué buscamos en LogicKids

- nombres que expliquen intención;
- funciones con una sola responsabilidad;
- comentarios que expliquen el porqué;
- guard clauses para permisos y errores;
- cero datos demo disfrazados de verdad;
- separación clara entre route, controller y service.

## Ejemplo bueno del proyecto

Separar:

- autenticación del niño;
- autorización para jugar.

Eso hace que el sistema sea más seguro y más entendible.

## Comentarios

Use comentarios para explicar:

- por qué existe una validación;
- por qué una regla de seguridad está separada;
- por qué un dato no se inventa.

No use comentarios para repetir lo obvio.

## Cómo contribuir sin romper el proyecto

1. Lea `DOCUMENTACION_OFICIAL.md`.
2. Revise permisos y contrato HTTP antes de tocar backend.
3. Si cambia una respuesta, cambie también la documentación.
4. Si no hay soporte real de backend, no finja una función terminada.
5. Si encuentra deuda, agréguela a la matriz.

## Checklist rápido antes de entregar

- ¿El contrato HTTP sigue igual?
- ¿La ruta correcta está protegida?
- ¿El mensaje de error es claro?
- ¿El cambio usa datos reales?
- ¿La documentación quedó actualizada?
