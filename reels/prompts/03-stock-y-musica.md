# Prompt 03 · Buscar stock y música con licencia

```text
Para el reel {{ID}}, propón material gratuito con licencia comercial.

1. Stock: para cada escena sin material, busca 2 opciones en bancos con
   licencia libre. Usa las palabras de "stock" de la ficha como punto de
   partida. Indica: escena, búsqueda, título del recurso, autor, URL de la
   página del recurso, licencia exacta y fecha de consulta.
2. Música: propón 2 pistas acordes al ambiente de la ficha ("musica"), con
   título, autor, URL y licencia.
3. No inventes datos de licencia. Si no puedes abrir la página del recurso y
   ver la licencia, escribe «SIN VERIFICAR» y no lo propongas como elegido.
4. Rechaza clips con logos visibles, marcas, caras reconocibles o contenido que
   pueda confundirse con datos reales de un cliente.
5. Añade una fila por archivo elegido a reels/media/licencias.csv, con las
   columnas: archivo,tipo,titulo,autor,fuente_url,licencia,fecha_descarga,ficha,
   escena,notas
```

Regla: si un archivo no tiene licencia verificada, no entra en el montaje.
