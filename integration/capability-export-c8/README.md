# Paquete C8 de agntia-formacion

Paquete C8 de **lectura y propuesta** para el curso de reels: 11 capacidades
deterministas sobre las 167 fichas simples de `reels/fichas/gestoria/`.
Trabajo nuevo de diciembre 2026; la documentación antigua del repositorio
(`docs/`, `FreeBuff/`, `AGENTS.md`) se conserva sin cambios como baseline.

Sin portal, sin base de datos propia, sin servicio HTTP y sin emitir
certificados. La lógica es pura: no hace red, no toca disco, no usa reloj ni
aleatoriedad y no guarda estado. Cada respuesta lleva `status: "ok"` y `flags`
a `false` (`published`, `uploaded`, `sent`, `certificates_issued`, `persisted`,
`external_side_effects`).

## Archivos

| Archivo | Qué es |
|---|---|
| `formacion-core.ts` | Lógica pura y contratos de las 11 capacidades. **Copia idéntica** en `agente/apps/server/src/engine/capabilities/formacion-core.ts`. |
| `catalog.generated.ts` | Generado: versión, digest del catálogo y las 167 fichas. **Copia idéntica** en `agente/apps/server/src/engine/capabilities/formacion-catalog.generated.ts`. |
| `catalog.manifest.json` | Generado: manifiesto C8 (`agntia-formacion` 1.0.0), el mismo que compone el padre. |
| `candidate.mjs` | Candidato C8 de solo fuente: `createFormacionCatalogCandidate({ fichas? })` devuelve `{ manifest, executors }`. |
| `candidate.test.mjs` | Pruebas con Node (`node --test`), sin dependencias. |

El manifiesto no incluye `catalogDigest`; el digest del catálogo se exporta
como `FORMACION_CATALOG_DIGEST`. Así el `manifestDigest` que imprime
`agente/scripts/pin-formacion.ts` es el mismo en los dos repositorios.

## Capacidades

| Capacidad | Entrada | Resultado |
|---|---|---|
| `formacion.ficha.listar` | `bloque`, `area`, `requiere_odoo`, `q`, `limite` (opcionales) | Total, filtros y resumen de fichas. |
| `formacion.ficha.obtener` | `id` | Ficha completa (copia). |
| `formacion.ficha.validar` | `id` o `ficha` (exactamente uno) | `valida`, `errores`, `avisos`. |
| `formacion.guion.validar` | `ficha`, `guion` | `valida`, `errores`, `avisos`, `total_s`, `escenas`. |
| `formacion.guion.borrador` | `ficha` | Borrador `reel-guion/1` de 41 s (`borrador: true`). |
| `formacion.objetivo.proponer` | `ficha` | Objetivo general, específicos y criterio de logro. |
| `formacion.pistas.dar` | `ficha`, `nivel` (1-3, por defecto 1) | Pistas graduadas. |
| `formacion.rubrica.proponer` | `ficha` | 6 criterios × 3 niveles (máximo 18). |
| `formacion.licencias.revisar` | `medios` (1-100) | Estado `apto` / `revisar` / `rechazado` por medio. |
| `formacion.editor.plan` | `guion` | Briefing, `settings` vertical y `plan_parcial.overlays`. |
| `formacion.curso.temario` | `bloques` (opcional), `incluir_odoo` (opcional) | Bloques, fichas y orden recomendado. |

Reglas de contenido que aplica el validador de guion:

- `reel-guion/1` con las seis escenas (`gancho`, `problema`, `ensena`, `demo`,
  `limite`, `cta`), sin tipos repetidos; gancho de 4 s o menos; total entre 20 y
  75 s.
- Texto en pantalla: más de 5 palabras es un aviso (igual que
  `reels/video/guion-a-editor.mjs`).
- La escena `limite` debe recoger palabras significativas del `aviso` de la
  ficha. Si la ficha marca `requiere_odoo`, el guion debe decir «Odoo».
- Verbos de efecto (`emite`, `presenta`, `envía`, `firma`, `cobra`, `modifica`)
  solo son error cuando se atribuyen a Agntia, el sistema, la capacidad, la
  herramienta o el agente, o en pasiva refleja sin negación («se envía»). Las
  formas negadas («no envía», «ni firma») y el imperativo al cliente («Cobra
  sin escribir a mano») están permitidos.
- Promesas prohibidas: «el mejor», «cero errores», «no pagarás más».

Licencias: libres (`CC0`, `CC0 1.0`, `dominio público`, `licencia propia`),
con atribución (`CC BY` / `CC BY-SA` 3.0 o 4.0, exigen `autor` y `fuente_url`),
no aptas (`CC BY-NC`, `CC BY-ND`, «todos los derechos reservados»,
`copyright`) y voz solo «voz sintética propia». Una licencia desconocida queda
en `revisar`; sin licencia queda en `rechazado`. No descarga ni comprueba la
licencia real: es una revisión documental.

## Regenerar y probar

```sh
# 1. Regenera fichas e índice (si cambiaste el contenido escrito)
node reels/scripts/generar-fichas.mjs
node reels/scripts/validar-fichas.mjs

# 2. Regenera catálogo C8 y manifiesto
node scripts/export_capacidades_c8.mjs

# 3. Ejecuta las pruebas del candidato
node --test integration/capability-export-c8/candidate.test.mjs
```

El generador imprime `catalogDigest` y `manifestDigest`. Copia
`formacion-core.ts` y `catalog.generated.ts` a `agente/apps/server/src/engine/capabilities/`
(como `formacion-core.ts` y `formacion-catalog.generated.ts`) y actualiza los
SHA-256 y el digest del manifiesto en `candidate.test.mjs` y en
`agente/tests/capacidades/formacion-package.test.ts`. Las dos pruebas deben
pasar: así se garantiza que ambos repositorios tienen los mismos archivos.

## Límites

- Solo lee y propone. No publica, no sube medios, no llama al editor de vídeo,
  no renderiza, no envía correo, no matricula ni emite certificados.
- `formacion.editor.plan` devuelve un **plan parcial**: el agente debe leer el
  proyecto del editor y fusionar los overlays conservando los `segments` que ya
  tenga (ver `reels/video/README.md`).
- El borrador de guion no sustituye la revisión humana: voz, música, stock y
  licencias los completa y valida el equipo.
- Los textos de las fichas y del curso son educativo/orientativos; no
  sustituyen asesoramiento fiscal, laboral o legal.
