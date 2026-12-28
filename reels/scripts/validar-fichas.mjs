#!/usr/bin/env node
// Valida las fichas simples de reel contra el esquema y la foto del catálogo.
// Sin dependencias: solo Node. Sale con código 1 si algo falla.
//
// Uso: node reels/scripts/validar-fichas.mjs
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const fuente = join(raiz, "fichas", "_fuente");
const dir = join(raiz, "fichas", "gestoria");
const errores = [];
const err = (msg) => errores.push(msg);

const snap = JSON.parse(readFileSync(join(fuente, "capacidades-gestoria.json"), "utf8"));
const porId = new Map(snap.capacidades.map((c) => [c.id, c]));

const textos = {
  schema: "reel-ficha/1",
  estado: "ficha_simple",
  formato: "1080x1920",
};
const areas = new Set(["facturacion", "contabilidad", "fiscal", "laboral", "legal", "empresa", "verifactu", "odoo"]);
const estilos = new Set(["Dinámico", "Elegante", "Entrevista", "Anuncio"]);
const avisosOdoo = "Requiere conexión Odoo 19 validada. Sin conexión, avisa y no inventa datos.";

const archivos = readdirSync(dir).filter((n) => n.endsWith(".json") && n !== "indice.json").sort();
const vistos = new Map();
const ids = new Set();
const capacidades = new Set();

const limite = (f, campo, max) => {
  const v = f[campo];
  if (typeof v !== "string" || !v.trim()) return err(`${f.id}: falta «${campo}»`);
  if (v.length > max) err(`${f.id}: «${campo}» demasiado largo (${v.length} > ${max})`);
};

for (const nombre of archivos) {
  if (!/^[GO]-\d{3}\.json$/.test(nombre)) {
    err(`Archivo inesperado: ${nombre}`);
    continue;
  }
  let f;
  try {
    f = JSON.parse(readFileSync(join(dir, nombre), "utf8"));
  } catch (e) {
    err(`${nombre}: JSON inválido (${e.message})`);
    continue;
  }
  if (`${f.id}.json` !== nombre) err(`${nombre}: el id «${f.id}» no coincide con el archivo`);
  for (const [k, v] of Object.entries(textos)) if (f[k] !== v) err(`${f.id}: «${k}» debe ser «${v}»`);
  if (ids.has(f.id)) err(`${f.id}: id duplicado`);
  ids.add(f.id);
  if (capacidades.has(f.capacidad)) err(`${f.id}: capacidad duplicada (${f.capacidad})`);
  capacidades.add(f.capacidad);

  const cap = porId.get(f.capacidad);
  if (!cap) {
    err(`${f.id}: capacidad desconocida (${f.capacidad})`);
    continue;
  }
  vistos.set(f.capacidad, f.id);
  const serie = f.capacidad.startsWith("odoo.") ? "odoo" : "gestoria";
  if (f.serie !== serie) err(`${f.id}: serie debe ser «${serie}»`);
  if (!/^[GO]-\d{3}$/.test(f.id)) err(`${f.id}: id con formato inválido`);
  if (f.id[0] !== (serie === "gestoria" ? "G" : "O")) err(`${f.id}: prefijo de id incorrecto para ${serie}`);
  if (!areas.has(f.area) || f.area !== cap.area) err(`${f.id}: area no coincide con el catálogo (${f.area} != ${cap.area})`);
  if (typeof f.reqiere_odoo !== "undefined") err(`${f.id}: campo «reqiere_odoo» no existe; usa «requiere_odoo»`);
  if (f.requiere_odoo !== cap.requiresOdoo) err(`${f.id}: requiere_odoo no coincide con el catálogo`);
  if (f.capacidad_titulo !== cap.title) err(`${f.id}: capacidad_titulo no coincide con el catálogo`);
  if (f.resumen_capacidad !== cap.summary) err(`${f.id}: resumen_capacidad no coincide con el catálogo`);
  if (!estilos.has(f.estilo_agntia_code)) err(`${f.id}: estilo_agntia_code no es un estilo válido`);
  if (f.requiere_odoo && f.aviso !== avisosOdoo) err(`${f.id}: el aviso de Odoo debe ser el texto estándar`);
  if (!f.requiere_odoo && !f.aviso) err(`${f.id}: falta aviso`);

  limite(f, "titulo", 52);
  limite(f, "gancho", 72);
  limite(f, "ensena", 230);
  limite(f, "demo", 140);
  limite(f, "publico", 60);
  limite(f, "cta", 60);
  limite(f, "aviso", 110);
  limite(f, "voz", 60);
  limite(f, "musica", 40);
  limite(f, "bloque", 30);
  limite(f, "tema", 40);

  if (f.duracion_objetivo_s !== 45) err(`${f.id}: duracion_objetivo_s debe ser 45`);
  if (!Array.isArray(f.texto_pantalla) || f.texto_pantalla.length !== 3) err(`${f.id}: texto_pantalla debe tener 3 frases`);
  else for (const t of f.texto_pantalla) {
    if (typeof t !== "string" || !t.trim()) err(`${f.id}: texto_pantalla contiene una frase vacía`);
    else if (t.length > 30) err(`${f.id}: texto_pantalla demasiado largo («${t}»)`);
  }
  if (!Array.isArray(f.stock) || f.stock.length < 2 || f.stock.length > 4) err(`${f.id}: stock debe tener entre 2 y 4 búsquedas`);
  else for (const s of f.stock) if (typeof s !== "string" || !s.trim()) err(`${f.id}: stock contiene un término vacío`);
  if (f.guion !== null && typeof f.guion !== "object") err(`${f.id}: guion debe ser null o un objeto`);
}

for (const cap of snap.capacidades) {
  if (!vistos.has(cap.id)) err(`Falta ficha para la capacidad ${cap.id}`);
}

const indicePath = join(dir, "indice.json");
if (!existsSync(indicePath)) err("Falta fichas/gestoria/indice.json");
else {
  const indice = JSON.parse(readFileSync(indicePath, "utf8"));
  if (indice.total !== archivos.length) err(`indice.json: total ${indice.total} != ${archivos.length} archivos`);
  const idsIndice = new Set((indice.fichas || []).map((f) => f.id));
  for (const id of ids) if (!idsIndice.has(id)) err(`indice.json: falta ${id}`);
  for (const f of indice.fichas || []) if (!ids.has(f.id)) err(`indice.json: sobra ${f.id}`);
}

if (errores.length) {
  console.error(`FALLAN ${errores.length} comprobaciones:`);
  for (const e of errores.slice(0, 40)) console.error(`- ${e}`);
  if (errores.length > 40) console.error(`... y ${errores.length - 40} más`);
  process.exit(1);
}
console.log(`OK: ${archivos.length} fichas válidas (${snap.capacidades.length} capacidades cubiertas, 0 duplicados).`);
