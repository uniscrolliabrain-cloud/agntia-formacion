# Guía de licencias y derechos

Todo material que entra en un reel (stock, música, voz, textos) debe tener
derechos claros y una fila en `reels/media/licencias.csv`. Si falta la fila o
falta la licencia, **no se exporta ni se publica ese reel**.

Este documento resume criterios prácticos, no da asesoría legal.

## Stock de vídeo e imagen

- Usa bancos con licencia libre para uso comercial. Antes de descargar, abre la
  página de licencia del archivo y comprueba que permite uso comercial, en
  redes y sin atribución obligatoria (o anota la atribución y ponla).
- Guarda: archivo, título, autor, URL de la página del recurso, nombre exacto
  de la licencia y fecha de descarga.
- No uses capturas de Odoo, bancos, AEAT, gestorías ni software ajeno como si
  fueran propias.
- No uses primeros planos reconocibles de personas reales, marcas ni logos sin
  permiso.
- No recientes un clip descargado como material propio aislado; va integrado en
  el reel.
- No confíes en el texto de una búsqueda ni en miniaturas: la licencia es la de
  la página del recurso.

## Música

- Elige pistas con licencia libre para uso comercial (autorización expresa de
  uso en vídeo y redes) y guárdala igual que el stock.
- Evita pistas que pertenezcan a Catálogo de YouTube/Content ID si el reel va a
  redes, salvo permiso claro.
- Volumen recomendado en la pista musical: 0.15 con `ducking: true` (la música
  baja cuando hay voz), como en `reels/video/ajustes-reel.json`.
- Las exportaciones nuevas de `agntia-video` salen a -14 LUFS con pico -1 dBTP;
  no cambies eso si no sabes por qué.

## Voz en off

- Las voces se generan en el servidor propio («Servet») con un modelo de voz
  sintética autorizado.
- No clonar la voz de una persona real sin permiso escrito.
- Anota en la fila de licencias: modelo o servicio, fecha y que la voz es
  sintética propia.
- No subas grabaciones de clientes ni de empleados a ningún proveedor sin base
  legal y consentimiento.

## Datos y personas

- Nada de datos reales de clientes: nombres, NIF, importes, cuentas, nóminas.
  Ejemplos inventados y cortos.
- Los reels de ejemplos oficiales AEAT usan registros publicados por la AEAT,
  no datos de un cliente.

## Transparencia

- Si la plataforma donde publiques exige marcar contenido generado o editado
  con IA, márcalo.
- No afirmes que un reel es una demostración real si usas datos sintéticos.
  En la descripción: «ejemplo con datos inventados».

## Registro de licencias (`reels/media/licencias.csv`)

Columnas:

`archivo,tipo,titulo,autor,fuente_url,licencia,fecha_descarga,ficha,escena,notas`

- `tipo`: `stock`, `musica` o `voz`.
- `archivo`: ruta dentro de `reels/media/` (`voces/G-001.mp3`).
- `licencia`: nombre de la licencia y versión, o «voz sintética propia».
- Una fila por archivo. Si un archivo se usa en varios reels, escribe un reel
  principal en `ficha` y anótalo en `notas`.

Los archivos de `media/` no se suben a Git (pesan y pueden tener derechos).
En Git van la lista y las licencias.
