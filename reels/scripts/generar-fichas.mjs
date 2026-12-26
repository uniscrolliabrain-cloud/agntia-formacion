#!/usr/bin/env node
// Genera las fichas simples de reel a partir del contenido escrito y de la
// foto del catálogo de gestoría. Sin dependencias: solo Node.
//
// Uso: node reels/scripts/generar-fichas.mjs
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const fuente = join(raiz, "fichas", "_fuente");
const salida = join(raiz, "fichas", "gestoria");

const snap = JSON.parse(readFileSync(join(fuente, "capacidades-gestoria.json"), "utf8"));

const contenido = {};
for (const nombre of readdirSync(fuente).filter((n) => /^\d+-.*\.json$/.test(n)).sort()) {
  for (const c of JSON.parse(readFileSync(join(fuente, nombre), "utf8"))) {
    if (contenido[c.capacidad]) throw new Error(`Contenido duplicado: ${c.capacidad}`);
    contenido[c.capacidad] = c;
  }
}

const porArea = {
  facturacion: {
    bloque: "Facturación y cobros",
    publico: "autónomos y pymes",
    cta: "Pide esta revisión en Agntia.",
    musica: "acústica ligera",
  },
  contabilidad: {
    bloque: "Contabilidad",
    publico: "pymes y asesorías",
    cta: "Prueba este cálculo en Agntia.",
    musica: "acústica tranquila",
  },
  fiscal: {
    bloque: "Fiscal",
    publico: "autónomos y pymes",
    cta: "Pide este cálculo en Agntia.",
    musica: "acústica tranquila",
  },
  laboral: {
    bloque: "Laboral",
    publico: "pymes con empleados",
    cta: "Prueba este cálculo en Agntia.",
    musica: "acústica ligera",
  },
  legal: {
    bloque: "Legal",
    publico: "autónomos y pymes",
    cta: "Revisa este punto en Agntia.",
    musica: "piano suave",
  },
  empresa: {
    bloque: "Empresa",
    publico: "pymes y asesorías",
    cta: "Míralo en Agntia.",
    musica: "corporativa suave",
  },
  verifactu: {
    bloque: "VeriFactu",
    publico: "autónomos y pymes con obligación VeriFactu",
    cta: "Prepara tu VeriFactu con Agntia.",
    musica: "electrónica suave",
  },
  odoo: {
    bloque: "Odoo 19",
    publico: "empresas con Odoo 19",
    cta: "Conecta tu Odoo y pídelo en Agntia.",
    musica: "electrónica suave",
  },
};

const estiloPorKind = {
  calculation: "Dinámico",
  check: "Dinámico",
  read: "Elegante",
  preparation: "Entrevista",
};

function aviso(cap) {
  if (cap.requiresOdoo) {
    return "Requiere conexión Odoo 19 validada. Sin conexión, avisa y no inventa datos.";
  }
  if (cap.id.includes("verifactu")) {
    return "Calcula o prepara en local. No firma ni envía nada a la AEAT.";
  }
  if (cap.kind === "read") return "Solo lectura: no cambia ni guarda nada.";
  if (cap.kind === "calculation") return "Solo cálculo: no guarda ni presenta nada.";
  if (cap.kind === "check") return "Solo revisa y avisa: no modifica nada.";
  return "Prepara un borrador para que lo revises: no envía, no firma y no presenta nada.";
}

const contadores = { gestoria: 0, odoo: 0 };
const fichas = [];
const faltan = [];
const sobran = [];

for (const cap of snap.capacidades) {
  const m = contenido[cap.id];
  if (!m) {
    faltan.push(cap.id);
    continue;
  }
  const serie = cap.id.startsWith("odoo.") ? "odoo" : "gestoria";
  contadores[serie] += 1;
  const id = serie === "gestoria" ? `G-${String(contadores[serie]).padStart(3, "0")}` : `O-${String(contadores[serie]).padStart(3, "0")}`;
  const area = porArea[cap.area];
  if (!area) throw new Error(`Área desconocida: ${cap.area} (${cap.id})`);
  const ficha = {
    schema: "reel-ficha/1",
    id,
    serie,
    bloque: area.bloque,
    capacidad: cap.id,
    capacidad_titulo: cap.title,
    resumen_capacidad: cap.summary,
    area: cap.area,
    tema: serie === "gestoria" ? cap.id.split(".")[1] : cap.odooModule || "general",
    modulo_odoo: serie === "odoo" ? cap.odooModule : null,
    requiere_odoo: cap.requiresOdoo,
    titulo: m.titulo,
    gancho: m.gancho,
    ensena: m.ensena,
    demo: m.demo,
    texto_pantalla: m.texto,
    publico: area.publico,
    cta: area.cta,
    aviso: aviso(cap),
    duracion_objetivo_s: 45,
    formato: "1080x1920",
    estilo_agntia_code: estiloPorKind[cap.kind] || "Dinámico",
    voz: "es-ES, cercana, ritmo medio",
    musica: area.musica,
    stock: m.stock,
    estado: "ficha_simple",
    guion: null,
  };
  fichas.push(ficha);
}

for (const id of Object.keys(contenido)) {
  if (!snap.capacidades.some((c) => c.id === id)) sobran.push(id);
}
if (faltan.length || sobran.length) {
  console.error("Faltan fichas para:", faltan.join(", ") || "ninguna");
  console.error("Contenido sin capacidad:", sobran.join(", ") || "ninguno");
  process.exit(1);
}

mkdirSync(salida, { recursive: true });
for (const n of readdirSync(salida)) {
  if (/^[GO]-\d{3}\.json$/.test(n)) rmSync(join(salida, n));
}
for (const f of fichas) {
  writeFileSync(join(salida, `${f.id}.json`), JSON.stringify(f, null, 2) + "\n");
}

const ordenBloques = [
  "Facturación y cobros", "Contabilidad", "Fiscal", "Laboral", "Legal", "Empresa", "VeriFactu", "Odoo 19",
];
const bloques = {};
for (const b of ordenBloques) {
  const n = fichas.filter((f) => f.bloque === b).length;
  if (n) bloques[b] = n;
}

const indice = {
  schema: "reel-indice/1",
  generado_por: "reels/scripts/generar-fichas.mjs",
  origen_capacidades: snap.origen,
  total: fichas.length,
  bloques,
  fichas: fichas.map((f) => ({
    id: f.id,
    archivo: `${f.id}.json`,
    bloque: f.bloque,
    capacidad: f.capacidad,
    titulo: f.titulo,
    area: f.area,
    requiere_odoo: f.requiere_odoo,
    estado: f.estado,
    guion: f.guion ? "escrito" : "pendiente",
  })),
};
writeFileSync(join(salida, "indice.json"), JSON.stringify(indice, null, 2) + "\n");

const lineas = [
  "# Índice de fichas simples de reels (serie gestoría)",
  "",
  `Total: **${fichas.length}** fichas simples. Una por capacidad del paquete \`agntia-gestoria\` ${snap.origen.version} (digest \`${snap.origen.digest}\`).`,
  "",
  "Cada ficha es un JSON con los datos mínimos del reel. El guion completo lo escribe el equipo (ver `reels/GUIA-GUION.md`).",
  "Archivo de la ficha: `reels/fichas/gestoria/<ID>.json`.",
  "",
  "| Bloque | Fichas |",
  "|---|---:|",
  ...Object.entries(bloques).map(([b, n]) => `| ${b} | ${n} |`),
  "",
  "El asterisco en «Odoo» marca las capacidades que necesitan una conexión Odoo 19 validada.",
  "",
];
for (const bloque of Object.keys(bloques)) {
  lineas.push(`## ${bloque}`, "", "| ID | Ficha | Qué enseña | Capacidad | Odoo |", "|---|---|---|---|---|");
  for (const f of fichas.filter((x) => x.bloque === bloque)) {
    const odoo = f.requiere_odoo ? "sí *" : "";
    lineas.push(`| [${f.id}](${f.id}.json) | ${f.titulo} | ${f.ensena} | \`${f.capacidad}\` | ${odoo} |`);
  }
  lineas.push("");
}
writeFileSync(join(salida, "INDICE.md"), lineas.join("\n") + "\n");

console.log(`Fichas generadas: ${fichas.length}`);
console.log(JSON.stringify(bloques, null, 2));
