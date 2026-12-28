# Prompt 05 · Montar el reel en el editor de Agntia Code

```text
Monta el reel {{ID}} en el editor de vídeo de Agntia Code con las herramientas
del agente. Trabaja paso a paso y sin inventar estados.

1. Lee reels/fichas/gestoria/{{ID}}.json, reels/guiones/{{ID}}.json y
   reels/media/licencias.csv. Si un archivo no tiene licencia, no lo uses.
2. Convierte el guion y léelo: node reels/video/guion-a-editor.mjs
   reels/guiones/{{ID}}.json
3. Crea el proyecto o abre el existente. Anota su id y su revision.
4. Sube la voz (media/voces), el stock y la música autorizados.
5. Actualiza el proyecto con la revision leída: briefing, ajustes de
   video/ajustes-reel.json (vertical, subtítulos original, voz IA, música con
   ducking) y los segmentos montados con los tiempos de escenas[].
6. Añade los overlays de plan_parcial.overlays conservando los segments.
   Si el servidor responde 409: lee de nuevo, concilia y vuelve a intentar con
   la revision nueva. No pises cambios manuales.
7. Genera la previsualización y consulta el trabajo hasta que esté done o error.
8. Revisa: subtítulos, textos, audio y duración. Corrige lo que falle.
9. Exporta. Entrega el resultado al director; no publiques en redes.
10. Informa: qué hiciste, qué viste y qué no pudiste comprobar.
```

Si el motor solo ofrece `editor: 1` o `editor: 2`, usa solo lo que exista y
dilo.
