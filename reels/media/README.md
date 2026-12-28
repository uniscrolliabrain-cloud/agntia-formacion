# Medios y licencias

Aquí no se suben archivos pesados ni con derechos. Solo van:

- `licencias.csv`: una fila por archivo usado en un reel.
- Este README.

Cuando lleguen los archivos, se colocan así (quedan fuera de Git):

```text
media/
  stock/   clips e imágenes
  musica/  pistas musicales
  voces/   voz en off generada en el servidor
```

Antes de exportar un reel, comprueba que cada archivo tiene su fila en
`licencias.csv` con licencia, autor, fuente y fecha. Si falta, no se publica.
Ver `reels/GUIA-LICENCIAS.md`.
