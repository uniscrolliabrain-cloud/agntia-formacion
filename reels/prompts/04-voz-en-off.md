# Prompt 04 · Texto para la voz en off (Servet)

```text
Convierte la voz del guion de {{ID}} en texto listo para leer con voz sintética
en el servidor.

- Una línea por escena, marcada con su número.
- Escribe los números con letra cuando puedan leerse mal: «mil doscientos
  euros», «veintiún por ciento».
- Cambia «%» por «por ciento» y «€» por «euros» (la voz no dice símbolos).
- Añade pausas cortas con «...» donde la frase respire, sin abusar.
- Mantén el sentido y no añadas palabras que no estén en el guion.
- Al final, indica el tono («cercana, ritmo medio, español de España») y una
  lista de palabras difíciles con su pronunciación esperada.
```

La voz se genera en el servidor propio y se guarda en `reels/media/voces/`.
No clones la voz de ninguna persona real sin permiso escrito.
