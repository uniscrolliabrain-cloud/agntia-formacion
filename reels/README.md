# Reels de formación (serie gestoría)

Material para producir un curso de reels verticales sobre las **167 capacidades
de gestoría** de `agntia-gestoria`, con el editor de vídeo de Agntia Code
(`agntia-video` 0.4).

Estado: **fichas simples hechas** (167), **guiones pendientes** (los escribe el equipo). La infraestructura de carpetas, plantillas, prompts y validación está creada y comprobada con Node; **no se ha probado todavía en el editor de vídeo de Agntia Code**. El paquete C8 de lectura y propuesta está en [../integration/capability-export-c8/README.md](../integration/capability-export-c8/README.md) (11 capacidades sobre las fichas; sin portal ni base de datos propia).

## Por dónde empezar

1. Lee [CONTEXTO.md](CONTEXTO.md): público, tono, bloques y reglas de verdad.
2. Abre [fichas/gestoria/INDICE.md](fichas/gestoria/INDICE.md): las 167 fichas
   simples en una tabla.
3. Para escribir un guion, sigue [GUIA-GUION.md](GUIA-GUION.md) y la
   [plantilla](plantillas/guion.plantilla.json).
4. Para grabar, subir y montar, sigue [GUIA-LICENCIAS.md](GUIA-LICENCIAS.md),
   [video/README.md](video/README.md) y [PARA-AGNTIA-CODE.md](PARA-AGNTIA-CODE.md).

## Mapa de la carpeta

| Ruta | Qué hay |
|---|---|
| `CONTEXTO.md` | Enfoque del curso, estructura del reel, reglas de verdad y límites. |
| `GUIA-FICHA.md` | Qué significa cada campo de la ficha simple. |
| `GUIA-GUION.md` | Cómo pasar de la ficha al guion completo de 45 s. |
| `GUIA-LICENCIAS.md` | Stock, música y voces: licencias y registro. |
| `PARA-AGNTIA-CODE.md` | Instrucciones de trabajo para el agente de Agntia Code. |
| `fichas/gestoria/` | 167 fichas (`G-001`…`G-090`, `O-001`…`O-077`), `indice.json` e `INDICE.md`. |
| `fichas/_fuente/` | Foto del catálogo de gestoría y contenido escrito que genera las fichas. |
| `plantillas/` | `guion.plantilla.json` (guion vacío) y `guion.ejemplo.json` (ejemplo para pruebas). |
| `prompts/` | Prompts para guion, textos, stock, voz, montaje y control final. |
| `video/` | Ajustes del editor, plantilla de plan y conversor `guion-a-editor.mjs`. |
| `media/` | Registro de licencias (`licencias.csv`) y carpeta para medios (fuera de Git). |
| `scripts/` | `generar-fichas.mjs` y `validar-fichas.mjs`. |
| `../integration/capability-export-c8/` | Paquete C8 `agntia-formacion`: 11 capacidades de lectura y propuesta (fichas, guion, aprendizaje, licencias y editor). Ver su `README.md`. |
| `../scripts/export_capacidades_c8.mjs` | Genera el catálogo y el manifiesto C8 desde las fichas. |

## Comandos

Sin dependencias externas: solo Node.

```sh
node reels/scripts/validar-fichas.mjs      # comprueba las 167 fichas
node reels/scripts/generar-fichas.mjs      # regenera fichas e índice desde _fuente
node reels/video/guion-a-editor.mjs reels/plantillas/guion.ejemplo.json
node scripts/export_capacidades_c8.mjs     # regenera el catálogo C8 desde las fichas
node --test integration/capability-export-c8/candidate.test.mjs   # pruebas del paquete C8
```

## De dónde salen las fichas

Las fichas se generan desde dos entradas:

- `fichas/_fuente/capacidades-gestoria.json`: foto del catálogo `agntia-gestoria`
  1.0.0 (digest `9aacbf70475e7f8a294f90c0c2d85fb2426612a3bdf810fdc9a6b724d05f2adb`),
  167 capacidades con su área, título, resumen y si requieren Odoo.
- `fichas/_fuente/0*-*.json`: contenido escrito a mano para cada capacidad
  (título del reel, gancho, qué enseña, demo, textos en pantalla, búsquedas de
  stock).

Si cambia el catálogo, actualiza la foto, añade o quita contenido y vuelve a
generar. El validador falla si falta una capacidad o si una ficha no coincide
con el catálogo.

## Relación con el repositorio antiguo

Las carpetas antiguas de `agntia-formacion` (`docs/`, `FreeBuff/`,
`handoff_chat_gpt.md`) siguen intactas como baseline documental. El trabajo
nuevo vive en `reels/`. No se ha borrado ni movido nada.
