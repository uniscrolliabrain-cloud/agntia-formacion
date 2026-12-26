// Pruebas del candidato C8 de agntia-formacion (solo Node, sin dependencias).
// Uso: node --test integration/capability-export-c8/candidate.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  createFormacionCatalogCandidate, FORMACION_CATALOG_DIGEST, FORMACION_CATALOG_VERSION,
} from "./candidate.mjs";
import { FORM_CAPABILITY_IDS, FORM_CONTRACTS, FORM_PACKAGE } from "./formacion-core.ts";
import { FORMACION_FICHAS } from "./catalog.generated.ts";

// Los dos archivos compartidos con agente deben ser identicos en ambos repos.
const FORMACION_CORE_SHA256 = "95c7eaa2d80e7bd40b1c8eaf4f0aa18d06b9173f560367605f3c50d9aa6f9fb7";
const FORMACION_CATALOG_SHA256 = "067b795799f7e541dc385ca107a3e65823d999055127e492693692e73fc36b83";
const FORMACION_MANIFEST_SHA256 = "7049133aef98a2deca5f1ce38fa50691aff734f86f81265f9dd736cd9f716d94";
const FORMACION_CATALOG_DIGEST_ESPERADO = "4b23ae0a19a1676176bf596b6ca5ff7133c832f99a1df409679a6fca004bdd79";

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, "..", "..");
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, val]) => [key, canonical(val)]));
  }
  return value;
}
const digest = (value) => sha256(JSON.stringify(canonical(value)));

const ctx = { tenantId: "tenant-demo", actorId: "actor-demo", idempotencyKey: "demo-1", signal: new AbortController().signal };
const { manifest, executors } = createFormacionCatalogCandidate();
async function ejecutar(id, input, contexto = ctx) {
  const { output } = await executors[id](input, contexto);
  assert.equal(output.capability_id, id);
  assert.equal(output.status, "ok");
  assert.deepEqual(output.flags, {
    published: false, uploaded: false, sent: false, certificates_issued: false,
    persisted: false, external_side_effects: false,
  });
  assert.match(output.notice, /no publica/);
  return output.result;
}
const rechaza = (id, input, codigo, contexto = ctx) =>
  assert.rejects(executors[id](input, contexto), new RegExp(codigo));

test("manifiesto y archivos compartidos con agente", () => {
  assert.equal(sha256(readFileSync(join(aqui, "formacion-core.ts"))), FORMACION_CORE_SHA256);
  assert.equal(sha256(readFileSync(join(aqui, "catalog.generated.ts"))), FORMACION_CATALOG_SHA256);
  assert.equal(FORMACION_CATALOG_VERSION, "1.0.0");
  assert.equal(FORMACION_CATALOG_DIGEST, FORMACION_CATALOG_DIGEST_ESPERADO);
  assert.equal(FORMACION_CATALOG_DIGEST, digest(FORMACION_FICHAS));
  assert.equal(FORMACION_FICHAS.length, 167);
  assert.deepEqual(FORM_CONTRACTS, manifest.capabilities);
  assert.deepEqual(manifest.capabilities.map((c) => c.id), [...FORM_CAPABILITY_IDS]);
  assert.deepEqual(Object.keys(executors).sort(), [...FORM_CAPABILITY_IDS].sort());
  assert.deepEqual(manifest.capabilities.map((c) => c.id), Object.keys(executors));
  assert.deepEqual(manifest, JSON.parse(readFileSync(join(aqui, "catalog.manifest.json"), "utf8")));
  assert.equal(digest(manifest), FORMACION_MANIFEST_SHA256);
  assert.equal(manifest.packageName, "agntia-formacion");
  assert.equal(manifest.version, "1.0.0");
  assert.equal(manifest.contractVersion, 1);
  assert.equal(manifest.origin, "agntia-formacion");
  assert.deepEqual(FORM_PACKAGE, {
    packageName: "agntia-formacion", version: "1.0.0", contractVersion: 1, origin: "agntia-formacion",
  });
  for (const cap of manifest.capabilities) {
    assert.equal(cap.kind, "tool");
    assert.equal(cap.requiresApproval, false);
    assert.equal(cap.idempotency, "idempotent");
    assert.equal(cap.sideEffects.length, 1);
    assert.equal(cap.sideEffects[0].kind, "read");
    assert.equal(cap.sideEffects[0].target, "agntia-formacion");
    assert.ok(cap.tags.includes("formacion"));
  }
  assert.ok(manifest.capabilities.every((c) => c.risk === "low"));
});

test("fichas: listar, obtener y validar las 167", async () => {
  const todas = await ejecutar("formacion.ficha.listar", { limite: 167 });
  assert.equal(todas.total, 167);
  assert.equal(todas.devueltas, 167);
  assert.equal(todas.fichas.length, 167);
  assert.deepEqual(Object.keys(todas.fichas[0]), [
    "id", "titulo", "bloque", "capacidad", "capacidad_titulo", "resumen_capacidad",
    "area", "requiere_odoo", "estado", "guion",
  ]);
  assert.equal((await ejecutar("formacion.ficha.listar", { area: "fiscal", limite: 167 })).total, 21);
  assert.equal((await ejecutar("formacion.ficha.listar", { bloque: "VeriFactu", limite: 167 })).total, 18);
  assert.equal((await ejecutar("formacion.ficha.listar", { requiere_odoo: true, limite: 167 })).total, 63);
  assert.equal((await ejecutar("formacion.ficha.listar", { requiere_odoo: false, limite: 167 })).total, 104);
  assert.equal((await ejecutar("formacion.ficha.listar", { q: "huella" })).total >= 1, true);
  assert.equal((await ejecutar("formacion.ficha.listar", { limite: 5 })).fichas.length, 5);
  assert.equal((await ejecutar("formacion.ficha.listar", {})).devueltas, 25);
  assert.equal((await ejecutar("formacion.ficha.listar", { q: "zzzz-no-existe" })).total, 0);

  const g001 = await ejecutar("formacion.ficha.obtener", { id: "G-001" });
  assert.equal(g001.ficha.id, "G-001");
  assert.equal(g001.ficha.capacidad, "gestoria.cliente.ficha");
  assert.equal(g001.ficha.titulo, "Ficha resumida de cliente");
  await rechaza("formacion.ficha.obtener", { id: "G-999" }, "FORMACION_FICHA_NOT_FOUND");
  await rechaza("formacion.ficha.obtener", { id: "X-1" }, "FORMACION_INVALID_INPUT");

  for (const ficha of FORMACION_FICHAS) {
    const revision = await ejecutar("formacion.ficha.validar", { id: ficha.id });
    assert.equal(revision.valida, true, `${ficha.id}: ${revision.errores.join("; ")}`);
    assert.equal(revision.errores.length, 0);
  }
  const copia = structuredClone(g001.ficha);
  copia.titulo = "x".repeat(60);
  const mala = await ejecutar("formacion.ficha.validar", { ficha: copia });
  assert.equal(mala.valida, false);
  assert.ok(mala.errores.some((e) => e.includes("titulo")));
  const odoo = await ejecutar("formacion.ficha.obtener", { id: "O-001" });
  const odooMala = structuredClone(odoo.ficha);
  odooMala.aviso = "Solo lectura.";
  const revisionOdoo = await ejecutar("formacion.ficha.validar", { ficha: odooMala });
  assert.equal(revisionOdoo.valida, false);
  assert.ok(revisionOdoo.errores.some((e) => e.includes("Odoo")));
  await rechaza("formacion.ficha.validar", { id: "G-001", ficha: g001.ficha }, "FORMACION_INVALID_INPUT");
  await rechaza("formacion.ficha.validar", {}, "FORMACION_INVALID_INPUT");
});

test("guion: borrador valido para las 167 fichas y deteccion de fallos", async () => {
  const guiones = new Map();
  for (const ficha of FORMACION_FICHAS) {
    const borrador = await ejecutar("formacion.guion.borrador", { ficha: ficha.id });
    assert.equal(borrador.borrador, true);
    assert.equal(borrador.guion.ficha, ficha.id);
    assert.equal(borrador.guion.escenas.length, 6);
    assert.equal(borrador.guion.duracion_total_s, 41);
    const revision = await ejecutar("formacion.guion.validar", { ficha: ficha.id, guion: borrador.guion });
    assert.equal(revision.valida, true, `${ficha.id}: ${revision.errores.join("; ")}`);
    assert.equal(revision.total_s, 41);
    assert.equal(revision.escenas, 6);
    assert.deepEqual(revision.avisos, [], `${ficha.id}: ${revision.avisos.join("; ")}`);
    guiones.set(ficha.id, borrador.guion);
  }
  const g001 = guiones.get("G-001");
  const determinista = await ejecutar("formacion.guion.borrador", { ficha: "G-001" });
  assert.deepEqual(determinista.guion, g001);

  const conVerbo = structuredClone(g001);
  conVerbo.escenas[2].voz = "Agntia emite la factura y la presenta por ti.";
  const rVerbo = await ejecutar("formacion.guion.validar", { ficha: "G-001", guion: conVerbo });
  assert.equal(rVerbo.valida, false);
  assert.ok(rVerbo.errores.some((e) => e.includes("emite")));

  const sinLimite = structuredClone(g001);
  sinLimite.escenas = sinLimite.escenas.filter((e) => e.tipo !== "limite");
  const rLimite = await ejecutar("formacion.guion.validar", { ficha: "G-001", guion: sinLimite });
  assert.equal(rLimite.valida, false);
  assert.ok(rLimite.errores.some((e) => e.includes("limite")));

  const limiteVacio = structuredClone(g001);
  limiteVacio.escenas.find((e) => e.tipo === "limite").voz = "Nada que añadir.";
  limiteVacio.escenas.find((e) => e.tipo === "limite").texto = "Fin";
  const rAviso = await ejecutar("formacion.guion.validar", { ficha: "G-001", guion: limiteVacio });
  assert.equal(rAviso.valida, false);
  assert.ok(rAviso.errores.some((e) => e.includes("aviso de la ficha")));

  const largo = structuredClone(g001);
  largo.escenas[2].duracion_s = 60;
  const rLargo = await ejecutar("formacion.guion.validar", { ficha: "G-001", guion: largo });
  assert.equal(rLargo.valida, false);
  assert.ok(rLargo.errores.some((e) => e.includes("máximo es 75")));

  const textoLargo = structuredClone(g001);
  textoLargo.escenas[2].texto = "Esto es un texto demasiado largo";
  const rTexto = await ejecutar("formacion.guion.validar", { ficha: "G-001", guion: textoLargo });
  assert.equal(rTexto.valida, true);
  assert.ok(rTexto.avisos.some((a) => a.includes("palabras")));

  const promesa = structuredClone(g001);
  promesa.escenas[5].voz = "Con Agntia tendrás cero errores.";
  const rPromesa = await ejecutar("formacion.guion.validar", { ficha: "G-001", guion: promesa });
  assert.equal(rPromesa.valida, false);
  assert.ok(rPromesa.errores.some((e) => e.includes("superlativo")));

  const fichaOdoo = FORMACION_FICHAS.find((f) => f.requiere_odoo === true);
  const borradorOdoo = await ejecutar("formacion.guion.borrador", { ficha: fichaOdoo.id });
  const sinOdoo = JSON.parse(JSON.stringify(borradorOdoo.guion).replace(/Odoo 19/gi, "el sistema").replace(/Odoo/gi, "el sistema"));
  const rOdoo = await ejecutar("formacion.guion.validar", { ficha: fichaOdoo.id, guion: sinOdoo });
  assert.equal(rOdoo.valida, false);
  assert.ok(rOdoo.errores.some((e) => e.includes("Odoo")));

  await rechaza("formacion.guion.validar", { ficha: "G-001", guion: [] }, "FORMACION_INVALID_INPUT");
  await rechaza("formacion.guion.borrador", { ficha: "G-999" }, "FORMACION_FICHA_NOT_FOUND");
});

test("editor.plan coincide con guion-a-editor.mjs para el guion de ejemplo", async () => {
  const ejemplo = join(raiz, "reels", "plantillas", "guion.ejemplo.json");
  const script = join(raiz, "reels", "video", "guion-a-editor.mjs");
  const salidaScript = JSON.parse(execFileSync(process.execPath, [script, ejemplo], { encoding: "utf8" }));
  const guion = JSON.parse(readFileSync(ejemplo, "utf8"));
  const plan = await ejecutar("formacion.editor.plan", { guion });
  assert.deepEqual(plan, salidaScript);
  assert.equal(plan.schema, "reel-editor-payload/1");
  assert.equal(plan.duracion_total_s, 41);
  assert.equal(plan.settings.format, "vertical");
  assert.equal(plan.plan_parcial.overlays.length, 6);
  assert.deepEqual(plan.avisos, []);

  const roto = structuredClone(guion);
  roto.schema = "otra-cosa";
  await rechaza("formacion.editor.plan", { guion: roto }, "FORMACION_GUION_INVALIDO");
  const conVoz = structuredClone(guion);
  delete conVoz.briefing;
  const generado = await ejecutar("formacion.editor.plan", { guion: conVoz });
  assert.match(generado.briefing, /Reel vertical de 41 s/);
  assert.deepEqual(generado.plan_parcial.overlays, plan.plan_parcial.overlays);
});

test("aprendizaje: objetivo, pistas y rubrica salen de la ficha", async () => {
  const ficha = FORMACION_FICHAS.find((f) => f.id === "G-001");
  const objetivo = await ejecutar("formacion.objetivo.proponer", { ficha: "G-001" });
  assert.match(objetivo.objetivo_general, /Ficha resumida de cliente/);
  assert.equal(objetivo.objetivos_especificos.length, 3);
  assert.ok(objetivo.objetivos_especificos[2].includes(ficha.aviso));
  assert.match(objetivo.nota, /no es una acreditación/);
  const pista1 = await ejecutar("formacion.pistas.dar", { ficha: "G-001" });
  assert.equal(pista1.nivel, 1);
  assert.equal(pista1.pistas.length, 1);
  assert.ok(pista1.pistas[0].pista.includes(ficha.gancho));
  const pista3 = await ejecutar("formacion.pistas.dar", { ficha: "G-001", nivel: 3 });
  assert.equal(pista3.pistas.length, 3);
  assert.ok(pista3.pistas[2].pista.includes(ficha.aviso));
  await rechaza("formacion.pistas.dar", { ficha: "G-001", nivel: 4 }, "FORMACION_INVALID_INPUT");
  const rubrica = await ejecutar("formacion.rubrica.proponer", { ficha: "G-001" });
  assert.equal(rubrica.criterios.length, 6);
  assert.equal(rubrica.puntuacion_maxima, 18);
  for (const criterio of rubrica.criterios) assert.deepEqual(Object.keys(criterio.niveles), ["1", "2", "3"]);
  assert.ok(rubrica.criterios.find((c) => c.id === "limite").niveles["3"].includes(ficha.aviso));
  assert.match(rubrica.nota, /No asigna nota oficial/);
});

test("licencias: apto, revisar y rechazado sin descargar nada", async () => {
  const revision = await ejecutar("formacion.licencias.revisar", {
    medios: [
      { archivo: "stock/a.mp4", tipo: "stock", titulo: "Oficina", licencia: "CC0" },
      { archivo: "stock/b.mp4", tipo: "stock", licencia: "CC BY 4.0", autor: "Ana", fuente_url: "https://ejemplo.test/b" },
      { archivo: "stock/c.mp4", tipo: "stock", licencia: "CC BY 4.0" },
      { archivo: "stock/d.mp4", tipo: "stock", licencia: "CC BY-NC 4.0" },
      { archivo: "musica/e.mp3", tipo: "musica", licencia: "Licencia propia", fuente_url: "ftp://mal" },
      { archivo: "musica/f.mp3", tipo: "musica" },
      { archivo: "musica/g.mp3", tipo: "musica", licencia: "Música de biblioteca X" },
      { archivo: "voces/G-001.mp3", tipo: "voz", licencia: "voz sintética propia" },
      { archivo: "voces/G-002.mp3", tipo: "voz", licencia: "CC0" },
    ],
  });
  assert.equal(revision.total, 9);
  assert.equal(revision.aptos, 3);
  assert.equal(revision.por_revisar, 4);
  assert.equal(revision.rechazados, 2);
  assert.equal(revision.todo_apto, false);
  assert.deepEqual(revision.medios.map((m) => m.estado), [
    "apto", "apto", "revisar", "rechazado", "revisar", "rechazado", "revisar", "apto", "revisar",
  ]);
  assert.ok(revision.medios[2].motivos.some((m) => m.includes("autor y fuente_url")));
  assert.ok(revision.medios[3].motivos.some((m) => m.includes("no apta")));
  assert.ok(revision.medios[4].motivos.some((m) => m.includes("URL")));
  assert.match(revision.nota, /sin descargas/);
  const soloApto = await ejecutar("formacion.licencias.revisar", {
    medios: [{ tipo: "stock", licencia: "CC0" }],
  });
  assert.equal(soloApto.todo_apto, true);
  await rechaza("formacion.licencias.revisar", { medios: [] }, "FORMACION_INVALID_INPUT");
  await rechaza("formacion.licencias.revisar", { medios: [{ tipo: "otro", licencia: "CC0" }] }, "FORMACION_INVALID_INPUT");
  await rechaza("formacion.licencias.revisar", { medios: [{ tipo: "stock", licencia: "CC0", extra: 1 }] }, "FORMACION_INVALID_INPUT");
});

test("temario: bloques, orden recomendado y filtro", async () => {
  const temario = await ejecutar("formacion.curso.temario", {});
  assert.equal(temario.total_fichas, 167);
  assert.equal(temario.bloques.length, 8);
  assert.deepEqual(temario.bloques.map((b) => b.nombre), [
    "Facturación y cobros", "Contabilidad", "Fiscal", "Laboral", "Legal", "Empresa", "VeriFactu", "Odoo 19",
  ]);
  assert.equal(temario.bloques.find((b) => b.nombre === "Odoo 19").requieren_odoo, 63);
  assert.equal(temario.orden_recomendado[0], "Facturación y cobros");
  assert.equal(temario.orden_recomendado.at(-1), "Odoo 19");
  const sinOdoo = await ejecutar("formacion.curso.temario", { incluir_odoo: false });
  assert.equal(sinOdoo.total_fichas, 90);
  assert.ok(!sinOdoo.bloques.some((b) => b.nombre === "Odoo 19"));
  const soloVeri = await ejecutar("formacion.curso.temario", { bloques: ["VeriFactu"] });
  assert.equal(soloVeri.total_fichas, 18);
  assert.deepEqual(soloVeri.orden_recomendado, ["VeriFactu"]);
  await rechaza("formacion.curso.temario", { bloques: ["No existe"] }, "FORMACION_INVALID_INPUT");
  await rechaza("formacion.curso.temario", { bloques: ["Fiscal", "Fiscal"] }, "FORMACION_INVALID_INPUT");
});

test("entrada invalida, claves peligrosas, tamanio, contexto y aislamiento del catalogo", async () => {
  await rechaza("formacion.ficha.listar", [], "FORMACION_INVALID_INPUT");
  await rechaza("formacion.ficha.listar", null, "FORMACION_INVALID_INPUT");
  await rechaza("formacion.ficha.listar", JSON.parse('{"__proto__":{"x":1}}'), "FORMACION_INVALID_INPUT");
  await rechaza("formacion.ficha.listar", { constructor: 1 }, "FORMACION_INVALID_INPUT");
  await rechaza("formacion.ficha.listar", { noExiste: 1 }, "FORMACION_INVALID_INPUT");
  await rechaza("formacion.ficha.listar", { area: "otra" }, "FORMACION_INVALID_INPUT");
  await rechaza("formacion.ficha.listar", { limite: 0 }, "FORMACION_INVALID_INPUT");
  await rechaza("formacion.ficha.listar", { q: "x".repeat(100 * 1024) }, "FORMACION_INPUT_TOO_LARGE");
  await rechaza("formacion.ficha.listar", {}, "FORMACION_INVALID_CONTEXT", { ...ctx, idempotencyKey: " " });
  await rechaza("formacion.ficha.listar", {}, "FORMACION_INVALID_CONTEXT", { ...ctx, actorId: "" });
  const abortado = new AbortController();
  abortado.abort();
  await assert.rejects(executors["formacion.ficha.listar"]({}, { ...ctx, signal: abortado.signal }));

  const primera = await ejecutar("formacion.ficha.obtener", { id: "G-001" });
  primera.ficha.titulo = "Cambiado";
  const segunda = await ejecutar("formacion.ficha.obtener", { id: "G-001" });
  assert.equal(segunda.ficha.titulo, "Ficha resumida de cliente");
});
