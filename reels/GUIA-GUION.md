# Guía del guion de un reel

Un guion completo se guarda en `reels/guiones/<ID>.json` (carpeta que se crea
al escribir el primero) y sigue la forma de
`reels/plantillas/guion.plantilla.json`. Sale de la ficha simple y la
amplía; no cambia sus límites.

## Antes de escribir

1. Lee la ficha en `reels/fichas/gestoria/<ID>.json` y el `CONTEXTO.md`.
2. Lee `resumen_capacidad` y `aviso`. El guion no puede decir más de lo que
   dicen esos dos campos.
3. Si la ficha marca `requiere_odoo: true`, el guion debe decir que hace falta
   una conexión Odoo 19 validada.

## Tiempos

Reel vertical de **45 segundos** (20 a 75 como límite duro). Seis escenas:

| Escena | Tipo | Segundos | Qué hace |
|---|---|---:|---|
| 1 | `gancho` | 3-4 | La frase de `gancho`. Texto en pantalla con ella. |
| 2 | `problema` | 4-6 | El problema que tiene el cliente hoy. |
| 3 | `ensena` | 12-18 | Lo que dice `ensena`, en frases cortas. |
| 4 | `demo` | 8-12 | La frase de `demo` y lo que se ve en Agntia. |
| 5 | `limite` | 4-6 | Lo que dice `aviso`. Obligatorio. |
| 6 | `cta` | 3-4 | La frase de `cta`. |

## Campos del guion

| Campo | Qué es |
|---|---|
| `schema` | `reel-guion/1`. |
| `ficha` | Id de la ficha (`G-001`, `O-012`…). |
| `titulo` | Título del reel. |
| `briefing` | Dos frases para el editor: público, idea y límite. |
| `subtitulos` | `original` (recomendado), `off`, `es`, `en` o `fr`. |
| `escenas` | Lista de escenas: `tipo`, `duracion_s`, `voz`, `texto`. |
| `voz_en_off` | Archivo de la voz, origen y licencia. |
| `musica` | Archivo, título, autor, fuente, licencia, volumen y ducking. |
| `stock` | Un objeto por archivo de stock, con escena, título, autor, fuente y licencia. |

## Reglas de escritura

- **Una idea por reel.** Si la capacidad tiene dos ideas, salen dos reels.
- **Frases cortas.** 8-14 palabras por frase de voz.
- **Texto en pantalla:** máximo 5 palabras por escena (el validador avisa si
  pasan de 5). Sin párrafos.
- **Números para la voz:** escribe «por ciento» y «euros» en la voz; en pantalla
  puedes usar `%` y `€`. Escribe los importes con letra si la voz los lee mal
  («mil doscientos euros»).
- **Nada de promesas ni superlativos** («el mejor», «cero errores», «no pagarás
  más»).
- **Verbos permitidos:** calcula, prepara, revisa, comprueba, propone, lista,
  lee. **Verbos prohibidos:** emite, presenta, envía, firma, cobra, modifica.
- **Datos:** usa ejemplos inventados sencillos; nunca datos de un cliente real
  ni capturas con nombres, NIF o importes reales.
- **Límite siempre presente:** la escena 5 dice el `aviso` de la ficha aunque
  quede seca. Sin límite, el reel no se publica.
- **Estructura de vídeo de ejemplo:** se puede empezar por el problema y luego
  el gancho, pero el gancho no debe pasar de 4 segundos.

## Del guion al editor

```sh
node reels/video/guion-a-editor.mjs reels/guiones/G-001.json
```

Devuelve un JSON con `briefing`, `settings` verticales y `plan_parcial.overlays`
(los textos en pantalla con tiempos). Ese plan es **parcial**: el agente debe
leer el proyecto del editor y fusionar los overlays con el plan que ya tenga
(ver `reels/video/README.md`).

## Estado

El guion está terminado cuando:

1. Tiene las seis escenas y suma entre 20 y 75 segundos.
2. El validador de guion (`guion-a-editor.mjs`) sale sin errores.
3. `voz_en_off`, `musica` y `stock` tienen licencia registrada en
   `reels/media/licencias.csv`.
4. Otra persona lo contrasta con la ficha: qué dice la ficha y qué dice el
   guion.
