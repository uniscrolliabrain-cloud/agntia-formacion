#!/usr/bin/env node
// Convierte un guion de reel (reel-guion/1) en el bloque que necesita el
// editor de vídeo de Agntia Code / agntia-video: briefing, ajustes verticales
// y overlays de texto con tiempos.
//
// No sube archivos, no crea proyectos, no llama a ningún servidor y no renderiza.
// Devuelve un plan PARCIAL: el agente debe leer el proyecto, fusionar
// `plan_parcial.overlays` con su `plan` actual y enviar la revisión leída.
//
// Uso: node reels/video/guion-a-editor.mjs ruta/guion.json [--out salida.json]
import { readFileSync, writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const entrada = args.find((a) => !a.startsWith("--"));
const iOut = args.indexOf("--out");
const salida = iOut >= 0 ? args[iOut + 1] : null;

if (!entrada) {
  console.error("Uso: node reels/video/guion-a-editor.mjs ruta/guion.json [--out salida.json]");
  process.exit(2);
}

const errores = [];
const avisos = [];
let g;
try {
  g = JSON.parse(readFileSync(entrada, "utf8"));
} catch (e) {
  console.error(`No puedo leer el guion: ${e.message}`);
  process.exit(1);
}

if (g.schema !== "reel-guion/1") errores.push("schema debe ser «reel-guion/1»");
if (typeof g.ficha !== "string" || !/^[GO]-\d{3}$/.test(g.ficha)) errores.push("ficha debe tener formato G-000 u O-000");
if (typeof g.titulo !== "string" || !g.titulo.trim()) errores.push("falta titulo");
if (!Array.isArray(g.escenas) || g.escenas.length === 0) errores.push("escenas debe ser una lista con al menos una escena");

const subtitulosValidos = new Set(["off", "original", "es", "en", "fr"]);
const subtitulos = g.subtitulos ?? "original";
if (!subtitulosValidos.has(subtitulos)) errores.push("subtitulos debe ser off, original, es, en o fr");

let t = 0;
const overlays = [];
const escenas = [];
const r2 = (n) => Math.round(n * 100) / 100;

(g.escenas || []).forEach((e, i) => {
  const n = i + 1;
  if (!e || typeof e !== "object") return errores.push(`escena ${n}: debe ser un objeto`);
  if (typeof e.tipo !== "string" || !e.tipo.trim()) errores.push(`escena ${n}: falta tipo`);
  if (typeof e.duracion_s !== "number" || !Number.isFinite(e.duracion_s) || e.duracion_s <= 0) {
    errores.push(`escena ${n}: duracion_s debe ser un número mayor que 0`);
    return;
  }
  const inicio = r2(t);
  const fin = r2(t + e.duracion_s);
  if (typeof e.texto === "string" && e.texto.trim()) {
    const palabras = e.texto.trim().split(/\s+/);
    if (palabras.length > 5) avisos.push(`escena ${n}: el texto en pantalla tiene ${palabras.length} palabras (máximo recomendado: 5)`);
    overlays.push({ kind: "text", text: e.texto.trim(), start: inicio, end: fin, box: true, fade: true });
  }
  escenas.push({ n, tipo: e.tipo, inicio_s: inicio, fin_s: fin });
  t = fin;
});

const total = r2(t);
if (total < 20) avisos.push(`el reel dura ${total} s; para vertical se recomienda al menos 20 s`);
if (total > 75) avisos.push(`el reel dura ${total} s; revisa si cabe en un reel (máximo recomendado 75 s)`);
if (g.escenas && g.escenas[0] && typeof g.escenas[0].duracion_s === "number" && g.escenas[0].duracion_s > 5) {
  avisos.push("la primera escena (gancho) supera 5 s; el gancho funciona mejor en 3-4 s");
}

const voz = (g.escenas || []).map((e) => (e && typeof e.voz === "string" ? e.voz.trim() : "")).filter(Boolean);
const briefing = typeof g.briefing === "string" && g.briefing.trim()
  ? g.briefing.trim()
  : `${g.titulo || ""}. Reel vertical de ${total} s. Voz en off: ${voz.join(" ")}`.trim();

const musica = g.musica && typeof g.musica === "object" ? g.musica : {};
const settings = {
  source_language: "es",
  subtitles: subtitulos,
  fit: "crop",
  format: "vertical",
  voice_enhancement: "ai",
  voice_strength: 0.8,
  music: {
    asset_id: null,
    volume: typeof musica.volumen === "number" ? musica.volumen : 0.15,
    start: 0,
    loop: true,
    ducking: musica.ducking !== false,
    fade_seconds: 0.5,
  },
};

if (errores.length) {
  for (const e of errores) console.error(`ERROR: ${e}`);
  process.exit(1);
}

const resultado = {
  schema: "reel-editor-payload/1",
  ficha: g.ficha,
  titulo: g.titulo,
  duracion_total_s: total,
  briefing,
  settings,
  escenas,
  plan_parcial: { overlays },
  avisos,
};

const texto = JSON.stringify(resultado, null, 2) + "\n";
if (salida) {
  writeFileSync(salida, texto);
  console.log(`Escrito ${salida} (${escenas.length} escenas, ${total} s, ${overlays.length} textos).`);
} else {
  process.stdout.write(texto);
}
for (const a of avisos) console.error(`AVISO: ${a}`);
