# Manual Técnico de LogicKids

Este manual convierte el proyecto en algo entendible para dos perfiles:

- quien ya programa y necesita precisión;
- quien apenas está aprendiendo y necesita contexto.

## Qué encontrará aquí

- arquitectura real del proyecto;
- reglas de seguridad;
- rutas públicas y protegidas;
- diferencias entre tutor y niño;
- matriz de fallas actuales;
- reglas de clean code del equipo.

## Orden recomendado

1. `01-seguridad-y-autenticacion.md`
2. `02-rutas-y-permisos.md`
3. `03-flujos-frontend.md`
4. `04-matriz-de-fallas.md`
5. `05-clean-code-y-contribucion.md`

## Pareto del proyecto

Si solo va a entender el 20% que da el 80% del dominio de LogicKids, entienda estas cuatro ideas:

1. El backend es quien manda en seguridad y contratos.
   La DB manda en tablas, relaciones, triggers y vistas.
2. Tutor y niño no comparten el mismo modelo de autenticación.
3. El niño puede entrar a su dashboard sin que eso signifique que ya pueda jugar.
4. Toda respuesta HTTP debe seguir el mismo shape.

## Analogía rápida

LogicKids es como un colegio con dos puertas:

- una puerta administrativa para el tutor;
- una puerta lúdica para el niño.

Entrar por la puerta no significa poder usar cualquier salón. Para jugar, el aula debe estar abierta.
