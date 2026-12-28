// Candidato C8 de solo fuente para agntia-formacion.
//
// El host decide admision, permisos, tenant y ejecucion. Este modulo solo
// compone el manifiesto y los ejecutores puros: leen y proponen sobre el
// catalogo de fichas incrustado; no hacen red, no tocan disco y no conceden
// autoridad. Nada se publica, se sube, se envia ni se certifica.
import { createFormacionPackage } from "./formacion-core.ts";
import { FORMACION_CATALOG_DIGEST, FORMACION_CATALOG_VERSION, FORMACION_FICHAS } from "./catalog.generated.ts";

export { FORMACION_CATALOG_DIGEST, FORMACION_CATALOG_VERSION };

export function createFormacionCatalogCandidate({ fichas = FORMACION_FICHAS } = {}) {
  const pkg = createFormacionPackage(fichas);
  return { manifest: pkg.manifest, executors: pkg.executors };
}
