# Presentation and Testing

## Que debe poder mostrar el equipo al final

1. Registro y login del tutor
2. Creacion de estudiante con codigo unico
3. Ingreso del nino con codigo
4. Minijuego con varios niveles
5. Guardado de resultados
6. Estadisticas visibles para el tutor

## Flujo ideal de demo

1. Tutor entra a la plataforma.
2. Tutor crea un estudiante.
3. Se muestra el codigo unico.
4. Nino entra con ese codigo.
5. Nino juega un nivel.
6. Se guarda el resultado.
7. Tutor vuelve al dashboard y revisa estadisticas.

## Que deben probar otras personas

### Tutor
- registrarse
- iniciar sesion
- crear estudiante
- ver lista
- ver estadisticas

### Nino
- ingresar con codigo
- jugar
- terminar nivel
- ver resultado

## Pruebas minimas antes de presentar

- `happy path` completo
- error de login
- error de codigo invalido
- crear estudiante con datos invalidos
- juego guarda resultado
- estadisticas muestran datos reales

## Checklist pre-demo

- app corre en ambiente estable
- credenciales de prueba listas
- estudiante de prueba listo
- codigo de acceso listo
- ruta del juego probada
- dashboard con datos reales
- fallback si el PDF no alcanza a quedar

## Regla para novatos

Presentar menos, pero que funcione de verdad.
Es mejor un solo minijuego bien integrado que tres incompletos.
