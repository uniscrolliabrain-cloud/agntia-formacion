# Prompt 06 · Control final antes de publicar

```text
Revisa el reel {{ID}} terminado con esta lista. Responde OK, FALLA o NO SE PUDO
COMPROBAR en cada punto, con una frase.

Verdad y ficha
- [ ] El reel dice solo lo que dicen resumen_capacidad, ensena y aviso.
- [ ] El aviso de la ficha se dice en el vídeo.
- [ ] Si requiere_odoo es true, se dice que hace falta conexión Odoo 19.
- [ ] No hay verbos prohibidos (emite, presenta, envía, firma, cobra, modifica).
- [ ] Ningún dato de cliente real. Los ejemplos se ven como inventados.

Técnica
- [ ] Vertical 1080x1920 y duración entre 20 y 75 segundos.
- [ ] Subtítulos en español legibles y sin cortes raros.
- [ ] Voz clara, música baja cuando habla la voz.
- [ ] Textos en pantalla con máximo 5 palabras y tiempo suficiente para leerlos.

Derechos
- [ ] Cada archivo (stock, música, voz) está en reels/media/licencias.csv con
      licencia, autor, fuente y fecha.
- [ ] No hay marcas, logos ni caras reconocibles sin permiso.
- [ ] La voz es sintética propia, generada en el servidor.

Entrega
- [ ] El vídeo exportado existe y se ha visto entero.
- [ ] El director sabe que está terminado y dónde está el archivo.
```

Si algo sale FALLA, no se publica.
