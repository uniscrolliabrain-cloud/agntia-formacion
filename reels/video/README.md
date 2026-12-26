# Vídeo: del guion al editor de Agntia Code

El editor de vídeo de Agntia Code usa el motor `agntia-video` 0.4. Las
capacidades y variables del puente están en
`docs/manual/06-CONFIGURACION.md` («Editor de vídeo de Agntia Code»): el agente
tiene las mismas herramientas que el panel y ve el montaje con el mismo
contrato.

## Archivos de esta carpeta

| Archivo | Para qué |
|---|---|
| `ajustes-reel.json` | Ajustes de partida para un reel vertical y plan vacío. |
| `guion-a-editor.mjs` | Convierte un guion (`reel-guion/1`) en briefing, ajustes y textos con tiempos. |
| `reels/plantillas/guion.plantilla.json` | Guion vacío para rellenar. |

## Uso del conversor

```sh
node reels/video/guion-a-editor.mjs reels/guiones/G-001.json
node reels/video/guion-a-editor.mjs reels/plantillas/guion.ejemplo.json --out /tmp/payload.json
```

Salida (`reel-editor-payload/1`):

- `briefing`: texto para el campo `briefing` del proyecto.
- `settings`: ajustes verticales (formato `vertical`, subtítulos, voz IA,
  música con `ducking`). Los nombres son los del contrato de `agntia-video`
  0.4 (`types.ts`): `source_language`, `subtitles`, `fit`, `format`,
  `voice_enhancement`, `voice_strength`, `music`.
- `plan_parcial.overlays`: un overlay de tipo texto por escena con texto,
  desde y hasta (segundos del montaje).
- `avisos`: recomendaciones (duración, palabras en pantalla, gancho largo).

## Qué no hace

- No crea proyectos, no sube archivos, no llama a ningún servidor, no renderiza
  ni exporta.
- No conoce los `asset_id` de la voz, el stock o la música: los segmentos del
  plan se montan después de subir los archivos.
- No guarda el plan completo. **Fusiona**: lee el proyecto, conserva sus
  `segments` y añade o reemplaza `overlays` con los del guion.

## Flujo en el editor

1. Crear o abrir el proyecto del reel.
2. Subir voz, stock y música (con licencia registrada en
   `reels/media/licencias.csv`).
3. Leer el proyecto y su `revision`.
4. Aplicar `briefing` y `settings` con la `revision` leída.
5. Montar los segmentos con los archivos subidos y los tiempos de las escenas
   que devuelve `guion-a-editor.mjs` (`escenas[].inicio_s` y `fin_s`).
6. Enviar `plan` con los segmentos y los overlays. Ante 409: leer, conciliar.
7. Generar previsualización; esperar a que el trabajo esté `done` o `error`.
8. Revisar subtítulos y textos. Exportar.

## Ajustes del editor

- Formato vertical: 1080×1920.
- Subtítulos: `original` (se corrigen en el editor si hace falta).
- Voz: mejora con IA local (`ai`) si el motor la ofrece; si no, `studio` u
  `off`.
- Música: una sola pista, volumen 0.15, `ducking: true`, repetición activada y
  fundido de 0.5 s.
- Las exportaciones nuevas salen a -14 LUFS (pico -1 dBTP).

## Estado

El conversor se ha probado con Node usando `plantillas/guion.ejemplo.json`.
Todavía no se ha probado contra un motor `agntia-video` real ni contra el panel
de Agntia Code.
