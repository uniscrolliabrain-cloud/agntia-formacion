# Mini auditoría + campaña de instalación de agntia-formacion
Fecha 2026-12-03; inspección estática README/package.json; NO se han ejecutado builds ni instalado módulos.

## Evidencia y brechas específicas
README DOCUMENTATION_ONLY, sin package.json raíz.
Acción prioritaria: Crear manifiesto registrable y scaffold solo tras inspeccionar árbol/ramas; LMS opt-in.

## Oleadas y patchsets de Codex
P0: inspeccionar SHA main, ramas exclusivas, árbol, manifiestos, SDK, APIs, CI, permisos, tests y compatibilidad host solo lectura; enumerar archivos/hunks reales.
P1: reutilizar o crear manifest versionado con dominio, SOPs, capacidades y estado DECLARED/INSTALLED/CONNECTED/VERIFIED/ENABLED (sin capacidades falsas).
P2: construir o reparar paquete/SDK/adaptador HTTP y mecanismo idempotente consumible desde agente, trabajando solo aquí; si falta interfaz del padre, registrar bloqueo sin tocarlo.
P3: mapa por capacidad de Composio/MCP/API directa, scopes OAuth, cuentas manuales, secretos, límites, pruebas dry-run; adaptadores opt-in sin credenciales.
P4: pruebas de consumidor limpio, build, contratos, healthcheck, aislamiento tenant, fail-closed, efectos deshabilitados y rollback; reporte GO/NO_GO.

## Prompt de ejecución
Codex: realiza P0 primero y contrasta README con código; no dupliques paquetes, herramientas, conectores ni runtime. Propón hunks y patchsets con rutas antes de implementar. Ejecuta cambios seguros SOLO en agntia-formacion; agente es lectura exclusivamente. Documenta comandos reproducibles, evidencia, riesgos, y cualquier contrato requerido del padre. No despliegues ni habilites efectos reales. La instalación no implica habilitación.

## Macroturno de código · 2026-12-03

- Base inspeccionada: `c0298d351b9a924c14ed8f5b99813e2516c85206`.
- Paquete declarativo: `@agntia-install/agntia-formacion`, en `integration/agente-module`. Expone el manifiesto y calcula huellas de artefactos previamente construidos. El host conserva registro, identidad, permisos, auditoría y ejecución.
- Fuentes reutilizadas: `docs/01-producto.md`.
- Estado: DECLARED. Pendientes las pruebas en consumidor aislado, la certificación y la decisión GO/NO_GO.
- Pendiente de integración: Definir con el host el SOP formativo y su contrato de lectura/propuesta antes de añadir ejecución.

### Conectores y acciones manuales

- **LMS**. Proveedor, cuenta, scopes, permisos, secretos y prueba controlada se deben fijar con el operador tras elegir el adaptador. Estado DECLARED. Sin credenciales configuradas.

### Empaquetado y rollback

Construir el paquete declarativo con `npm pack ./integration/agente-module --ignore-scripts`. En el macroturno de verificación, instalar el tarball en un consumidor temporal e importar `@agntia-install/agntia-formacion`. Para revertir el ensayo, quitar la dependencia y restaurar el lockfile desde el punto de partida del consumidor. Los artefactos de servicio usan sus mecanismos nativos. La huella SHA-256 identifica bytes y requiere cotejo con procedencia fiable antes de instalar.

## Macroturno de verificación · 2026-12-03

- **GO condicionado · declaración.** Paquete declarativo validado en consumidor aislado.
- Base de campaña en GitHub: `0c90d84cf2600d973aac73c97d0681208760712a`.
- Evidencia común: Empaquetado npm del módulo declarativo, instalación offline en un consumidor temporal, importación ESM, estados deshabilitados, huellas reproducibles con ficheros sintéticos, rechazo de entradas inválidas y retirada del paquete comprobados.
- Pendiente: Fijar los contratos de SOP y LMS antes de incorporar ejecución.
- La calificación corresponde al alcance indicado. La integración con el registro y las autorizaciones de agente queda pendiente. Sin cambios de estado en el host, conectores reales ni despliegue.
