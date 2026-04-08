# Game Backend Contract

## Objetivo

Definir el contrato minimo entre el minijuego y el backend para que el juego no quede aislado y las estadisticas funcionen.

## Flujo esperado

1. El nino inicia sesion con codigo.
2. El sistema identifica `child_id`.
3. El juego se ejecuta.
4. Al terminar un nivel o una sesion, el juego envia resultado al backend.
5. El backend guarda datos y actualiza estadisticas.

## Payload minimo de salida del juego

```json
{
  "child_id": "uuid-o-id",
  "level": 1,
  "score": 80,
  "correct_answers": 8,
  "wrong_answers": 2,
  "duration_seconds": 95,
  "completed": true,
  "skill_tag": "clasificacion"
}
```

## Campos obligatorios

- `child_id`
- `level`
- `score`
- `correct_answers`
- `wrong_answers`
- `duration_seconds`
- `completed`

## Campo recomendado

- `skill_tag`

## Endpoint sugerido

- `POST /api/game-results`

## Respuesta sugerida

```json
{
  "success": true,
  "data": {
    "result": {},
    "summary": {
      "score": 80,
      "stars_earned": 2
    }
  }
}
```

## Reglas de integracion

- no enviar resultados sin `child_id`
- no mezclar logica del juego con logica de DB
- backend valida payload
- frontend o juego no calcula estadisticas finales complejas
- backend queda como fuente de verdad

## Decision recomendada para un equipo novato

Hacer un solo minijuego con 3 niveles y un solo contrato de resultado.
No intentar varios juegos con contratos distintos al inicio.
