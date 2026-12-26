# Prompt 01 · Guion de reel desde la ficha

Sustituye `{{ID}}` por el id de la ficha (`G-001`, `O-012`…). Pega el contenido
de `reels/fichas/gestoria/{{ID}}.json` y las reglas de `reels/GUIA-GUION.md`.

```text
Eres guionista de reels educativos de Agntia. Escribe el guion de un reel
vertical de 45 segundos a partir de la ficha adjunta.

Reglas:
- Usa solo lo que dicen "resumen_capacidad", "ensena" y "aviso". No añadas
  funciones, cifras ni promesas que no estén ahí.
- La escena 5 dice el "aviso" con palabras sencillas.
- Si "requiere_odoo" es true, dilo: hace falta una conexión Odoo 19 validada.
- Español llano, tuteo, frases de 8 a 14 palabras.
- Verbos permitidos: calcula, prepara, revisa, comprueba, propone, lista, lee.
- Nada de: emite, presenta, envía, firma, cobra, modifica.
- Texto en pantalla: máximo 5 palabras por escena, en MAYÚSCULAS sin signos.
- Seis escenas con estos segundos: gancho 3, problema 5, enseña 14, demo 10,
  límite 5, cierre 4 (puedes ajustar sin pasar de 75 segundos en total).
- Para la voz, escribe «por ciento» y «euros» con letra.

Devuelve SOLO un JSON válido con la forma de reel-guion/1:
{"schema":"reel-guion/1","ficha":"{{ID}}","titulo":"...","briefing":"...",
"subtitulos":"original","escenas":[{"tipo":"gancho","duracion_s":3,"voz":"...","texto":"..."}],
"voz_en_off":{"archivo":"","origen":"servidor propio","licencia":"voz sintética propia"},
"musica":{"archivo":"","titulo":"","autor":"","fuente":"","licencia":"","volumen":0.15,"ducking":true},
"stock":[]}

Después, compruébalo con: node reels/video/guion-a-editor.mjs <archivo>
```

Entrega: guarda el resultado en `reels/guiones/{{ID}}.json` (créala si no
existe). No toques la ficha.
