# Guía de la ficha simple

Cada ficha es un archivo JSON en `fichas/gestoria/<ID>.json` con lo mínimo para
producir un reel: qué capacidad explica, qué se dice y con qué ajustes.

## Campos

| Campo | Quién lo escribe | Para qué |
|---|---|---|
| `schema` | sistema | Identificador de formato: `reel-ficha/1`. |
| `id` | sistema | `G-001`…`G-090` (gestoría) u `O-001`…`O-077` (Odoo 19). |
| `serie` | sistema | `gestoria` u `odoo`. |
| `bloque` | sistema | Bloque del curso («Fiscal», «VeriFactu», «Odoo 19»…). |
| `capacidad` | sistema | Id de la capacidad en `agntia-gestoria`. No se toca. |
| `capacidad_titulo` | sistema | Nombre de la capacidad en el catálogo. |
| `resumen_capacidad` | sistema | Resumen del catálogo, para no inventar funciones. |
| `area`, `tema`, `modulo_odoo` | sistema | Clasificación y módulo Odoo si lo tiene. |
| `requiere_odoo` | sistema | `true` si necesita conexión Odoo 19 validada (63 fichas). |
| `titulo` | equipo | Título corto del reel (con acentos). |
| `gancho` | equipo | Frase de entrada (máximo 72 caracteres). |
| `ensena` | equipo | Qué hace y para qué sirve, en lenguaje llano. |
| `demo` | equipo | Frase que se pide a Agntia en la demo. |
| `texto_pantalla` | equipo | Tres textos cortos para pantalla (máximo 30 caracteres cada uno). |
| `publico` | sistema | A quién va dirigido. |
| `cta` | sistema | Llamada a la acción del cierre. |
| `aviso` | sistema | Límite obligatorio que el guion debe decir. |
| `duracion_objetivo_s` | sistema | 45 segundos. |
| `formato` | sistema | `1080x1920`. |
| `estilo_agntia_code` | sistema | Estilo de «Déjalo guapo» sugerido: Dinámico, Elegante o Entrevista. |
| `voz` | sistema | Tono de la voz en off. |
| `musica` | sistema | Ambiente musical sugerido. |
| `stock` | equipo | 3 búsquedas de material gratuito (en inglés, para los bancos de stock). |
| `estado` | sistema | `ficha_simple` hasta que exista guion. |
| `guion` | equipo | `null` mientras no haya guion; luego, ruta o resumen del guion aprobado. |

## Cómo escribir o cambiar fichas

- Para cambiar textos de una ficha: edita el archivo de `fichas/_fuente/` que
  contiene esa capacidad y ejecuta `node reels/scripts/generar-fichas.mjs`.
  No edites a mano los JSON de `fichas/gestoria/` si vas a regenerar: se
  sobrescriben.
- Si prefieres editar directamente `fichas/gestoria/G-0xx.json`, no ejecutes el
  generador y pasa siempre `node reels/scripts/validar-fichas.mjs`.
- No cambies a mano `capacidad`, `area`, `requiere_odoo` ni `aviso`: salen del
  catálogo. Si el catálogo cambia, actualiza
  `fichas/_fuente/capacidades-gestoria.json` y regenera.
- Límites que comprueba el validador: gancho ≤ 72, ensena ≤ 230, demo ≤ 140,
  título ≤ 52 caracteres; `texto_pantalla` con 3 frases de ≤ 30 caracteres;
  `stock` con 2 a 4 términos.

## Lo que la ficha NO es

No es el guion, ni la ficha de licencias, ni la orden de montaje. Sirve de
entrada para escribir el guion completo (ver `GUIA-GUION.md`) y para no perder
el límite de verdad de cada capacidad.
