#!/usr/bin/env node
// Genera el catalogo C8 de agntia-formacion a partir de las fichas simples de
// reels y de los contratos de formacion-core.ts.
//
// Uso: node scripts/export_capacidades_c8.mjs
// Escribe (versionados):
//   - integration/capability-export-c8/catalog.generated.ts
//   - integration/capability-export-c8/catalog.manifest.json
// No toca otros repositorios. Los archivos generados se copian a mano al padre
// (agente) solo si coinciden su SHA-256; las pruebas de ambos repos lo comprueban.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FORM_CONTRACTS, FORM_PACKAGE } from "../integration/capability-export-c8/formacion-core.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dirFichas = join(root, "reels", "fichas", "gestoria");
const out = join(root, "integration", "capability-export-c8");
const CATALOG_VERSION = "1.0.0";

// Mismo JSON canonico que apps/server/src/engine/cognition/v2/storage.ts (digest).
function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, val]) => [key, canonical(val)]));
  }
  return value;
}
const digest = (value) => createHash("sha256").update(JSON.stringify(canonical(value))).digest("hex");

const archivos = readdirSync(dirFichas).filter((n) => /^[GO]-\d{3}\.json$/.test(n)).sort();
const fichas = archivos.map((n) => JSON.parse(readFileSync(join(dirFichas, n), "utf8")));
if (fichas.length !== 167) throw new Error(`Se esperaban 167 fichas y hay ${fichas.length}`);

const catalogDigest = digest(fichas);
const manifest = {
  packageName: FORM_PACKAGE.packageName,
  version: FORM_PACKAGE.version,
  contractVersion: FORM_PACKAGE.contractVersion,
  origin: FORM_PACKAGE.origin,
  capabilities: FORM_CONTRACTS,
};

const generado = [
  "// Generado por scripts/export_capacidades_c8.mjs. No editar a mano.",
  `export const FORMACION_CATALOG_VERSION = ${JSON.stringify(CATALOG_VERSION)};`,
  `export const FORMACION_CATALOG_DIGEST = ${JSON.stringify(catalogDigest)};`,
  "export const FORMACION_FICHAS: unknown[] = " + JSON.stringify(fichas) + ";",
  "",
].join("\n");
writeFileSync(join(out, "catalog.generated.ts"), generado, "utf8");
writeFileSync(join(out, "catalog.manifest.json"), JSON.stringify(manifest, null, 2) + "\n", "utf8");

console.log("capacidades:", FORM_CONTRACTS.length);
console.log("fichas:", fichas.length);
console.log("catalogDigest:", catalogDigest);
console.log("manifestDigest:", digest(manifest));
