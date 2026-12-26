# Contexto del curso de reels

## Qué es

«Gestoría sin líos» es una serie de reels cortos para autónomos y pymes.
Cada reel explica **una capacidad** del paquete de gestoría de Agntia
(`agntia-gestoria`, 167 capacidades): qué hace, para qué sirve, cómo se pide y
qué no hace.

Son píldoras de formación dentro de un curso. Se pueden agrupar por bloques y
reutilizar como piezas sueltas en redes. No son un certificado ni sustituyen a
un asesor.

## Para quién

- Autónomos que llevan su propia facturación, IVA y renta.
- Pymes pequeñas con empleados o con Odoo 19.
- Asesorías que quieren enseñar el criterio a sus clientes.
- Empresas con Odoo 19 (reels de los bloques Odoo 19).

Lenguaje llano. Tuteo. Español de España. Sin jerga técnica salvo la mínima
(Y eso se explica en el mismo reel).

## Promesa de cada reel

En menos de un minuto, la persona entiende:

1. Un problema real de su día a día.
2. Qué hace Agntia para resolverlo.
3. Cómo pedírselo.
4. Un límite importante.

## Estructura fija

| Parte | Segundos | Contenido |
|---|---:|---|
| Gancho | 3-4 | Una frase corta que nombra el problema o la pregunta. |
| Problema | 4-6 | Por qué cuesta o qué se hace hoy a mano. |
| Qué hace | 12-18 | Lo que dice `ensena` en la ficha, con palabras sencillas. |
| Demo | 8-12 | La frase de `demo` y lo que se ve en Agntia. |
| Límite | 4-6 | Lo que dice `aviso` en la ficha. Obligatorio. |
| Cierre | 3-4 | El `cta` de la ficha. |

Total objetivo: **45 segundos** (mínimo 20, máximo recomendado 75).
Formato: **vertical 1080×1920**. Subtítulos en español.

## Lo que se puede decir y lo que no

Las 167 capacidades **leen, calculan, comprueban o preparan borradores**. No
escriben en Odoo, no emiten facturas, no firman, no presentan modelos y no
envían nada a la AEAT. Cada ficha lleva su `aviso`; el guion no puede salir de
ese marco.

Reglas de verdad:

- No prometas resultados que la ficha no diga («menos multas», «cero errores»).
- No digas «presenta el modelo» ni «envía a la AEAT». Di «prepara», «calcula»,
  «revisa», «borrador».
- Las 63 capacidades marcadas con `requiere_odoo: true` necesitan una conexión
  Odoo 19 validada. El aviso lo dice: «Sin conexión, avisa y no inventa datos».
  El guion no puede aclarar si el usuario no explica la función.
- Las cifras de ejemplo (modelo 303, 130) usan el motor AEAT 2026 de la ficha.
  Si el guion da un número concreto, debe salir de una ejecución real o de la
  ficha; nunca inventado.
- No muestres datos de clientes reales. Usa datos sintéticos.
- No uses capturas de Odoo, bancos, AEAT ni software ajeno como si fueran de
  Agntia sin permiso.

## Bloques del curso

Los IDs se asignan por orden del catálogo de gestoría (por id de capacidad), no
por bloque. Por eso un bloque puede tener dos tramos de IDs.

| Bloque | Fichas | IDs | Quién |
|---|---:|---|---|
| Facturación y cobros | 15 | G-001 a G-003 y G-027 a G-038 | autónomos y pymes |
| Contabilidad | 14 | G-004 a G-017 | pymes y asesorías |
| Fiscal | 21 | G-039 a G-059 | autónomos y pymes |
| Laboral | 10 | G-060 a G-069 | pymes con empleados |
| Legal | 3 | G-070 a G-072 | autónomos y pymes |
| Empresa | 9 | G-018 a G-026 | pymes y asesorías |
| VeriFactu | 18 | G-073 a G-090 | autónomos y pymes obligados |
| Odoo 19 | 77 | O-001 a O-077 | empresas con Odoo 19 |

Orden recomendado para un curso:

1. Facturación y cobros.
2. Fiscal.
3. VeriFactu.
4. Contabilidad.
5. Laboral y Legal.
6. Empresa.
7. Odoo 19 (solo para quien usa Odoo).

## De dónde salen las fichas

- Catálogo: paquete `agntia-gestoria` 1.0.0, digest
  `9aacbf70475e7f8a294f90c0c2d85fb2426612a3bdf810fdc9a6b724d05f2adb`.
  Foto en `reels/fichas/_fuente/capacidades-gestoria.json`.
- 90 capacidades propias de gestoría (`gestoria.*`) y 77 de Odoo 19
  (`odoo.*`). De las 77, 63 necesitan conexión Odoo validada; las 14 restantes
  son catálogo local o cálculos.
- El repositorio antiguo de `agntia-formacion` sigue en sus carpetas como
  baseline documental. De allí se conserva el criterio de formación
  verificable, límites y derechos; **no** se usa la maquinaria de 42 campañas.

## Aviso legal (para presentar el curso)

El contenido es educativo y no sustituye el asesoramiento fiscal, laboral o
legal de un profesional. Tipos impositivos, plazos y criterios pueden cambiar;
comprueba la norma vigente antes de publicar o aplicar un dato. Las capacidades
de gestoría son de lectura, cálculo y preparación de borradores: no presentan
modelos ni realizan trámites ante la AEAT ni ante otros organismos.

## Estado de este material

- Fichas simples: **hechas** para las 167 capacidades.
- Guiones completos: **pendientes** (los escribe el equipo a partir de las
  fichas).
- Infra y plantillas del editor: **hechas**, validadas solo con Node; todavía no
  se han probado en el editor de vídeo de Agntia Code.
