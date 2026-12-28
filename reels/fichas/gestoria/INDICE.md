# Índice de fichas simples de reels (serie gestoría)

Total: **167** fichas simples. Una por capacidad del paquete `agntia-gestoria` 1.0.0 (digest `9aacbf70475e7f8a294f90c0c2d85fb2426612a3bdf810fdc9a6b724d05f2adb`).

Cada ficha es un JSON con los datos mínimos del reel. El guion completo lo escribe el equipo (ver `reels/GUIA-GUION.md`).
Archivo de la ficha: `reels/fichas/gestoria/<ID>.json`.

| Bloque | Fichas |
|---|---:|
| Facturación y cobros | 15 |
| Contabilidad | 14 |
| Fiscal | 21 |
| Laboral | 10 |
| Legal | 3 |
| Empresa | 9 |
| VeriFactu | 18 |
| Odoo 19 | 77 |

El asterisco en «Odoo» marca las capacidades que necesitan una conexión Odoo 19 validada.

## Facturación y cobros

| ID | Ficha | Qué enseña | Capacidad | Odoo |
|---|---|---|---|---|
| [G-001](G-001.json) | Ficha resumida de cliente | Agntia reúne los borradores y las operaciones de un cliente en una ficha corta. Dejas de abrir cinco pantallas. | `gestoria.cliente.ficha` |  |
| [G-002](G-002.json) | Antigüedad de saldos | Clasifica lo que te deben en tramos de vencimiento. Ves de un vistazo qué cobros están atrasados. | `gestoria.cobro.antiguedad` |  |
| [G-003](G-003.json) | Plan de recordatorios | Propone qué recordatorio enviar a cada cliente según el tramo de deuda. Tú revisas y decides; Agntia no envía nada. | `gestoria.cobro.recordatorios` |  |
| [G-027](G-027.json) | Chequeo de borrador de factura | Lista los campos que faltan en un borrador de factura. Evitas devoluciones y retrasos. | `gestoria.factura.borrador_chequeo` |  |
| [G-028](G-028.json) | Listar borradores de factura | Lista los borradores guardados de la empresa. Ves qué está pendiente sin revisar carpeta por carpeta. | `gestoria.factura.borradores_listar` |  |
| [G-029](G-029.json) | Conversión de divisa | Convierte un importe con el tipo de cambio que tú indicas. El resultado queda claro antes de facturar. | `gestoria.factura.cambio_divisa` |  |
| [G-030](G-030.json) | Descuento sobre base | Calcula el descuento y el neto a partir de la base. Compruebas el precio antes de enviarlo. | `gestoria.factura.descuento` |  |
| [G-031](G-031.json) | Desglose por tipo de impuesto | Agrupa bases y cuotas por tipo de impuesto. Ves cuánto es 21 %, cuánto es 10 % y cuánto es 4 %. | `gestoria.factura.desglose_impuestos` |  |
| [G-032](G-032.json) | Interés por pago vencido | Calcula el interés simple por días sobre el principal. Tienes una cifra para reclamar con criterio. | `gestoria.factura.interes_demora` |  |
| [G-033](G-033.json) | Línea de factura | Calcula base, cuota y total de una línea de factura. Sin errores de redondeo a mano. | `gestoria.factura.linea` |  |
| [G-034](G-034.json) | Vista previa de numeración | Propone el próximo número de la serie sin reservarlo ni asignarlo. Ves la serie antes de emitir. | `gestoria.factura.numero_preview` |  |
| [G-035](G-035.json) | Diferencia de rectificativa | Compara los importes originales con los nuevos de una rectificativa. Ves la diferencia antes de prepararla. | `gestoria.factura.rectificativa_calcular` |  |
| [G-036](G-036.json) | Retención sobre factura | Calcula la retención y el neto sobre una base. Sabes lo que cobras de verdad. | `gestoria.factura.retencion` |  |
| [G-037](G-037.json) | Totales de borrador | Calcula base, impuesto, retención y total por líneas con redondeo correcto. Compruebas el borrador completo. | `gestoria.factura.totales_borrador` |  |
| [G-038](G-038.json) | Fecha de vencimiento | Suma los días de pago a la fecha de emisión. Fijas el vencimiento sin mirar el calendario. | `gestoria.factura.vencimiento` |  |

## Contabilidad

| ID | Ficha | Qué enseña | Capacidad | Odoo |
|---|---|---|---|---|
| [G-004](G-004.json) | Valor neto contable de un activo | Calcula el valor neto de un activo: adquisición menos amortización y deterioro. Ves lo que vale hoy en tus libros. | `gestoria.contabilidad.activo_valor_neto` |  |
| [G-005](G-005.json) | Cuadro de amortización lineal | Genera el cuadro anual con cuota, amortización acumulada y valor neto. Lo tienes listo para revisar. | `gestoria.contabilidad.amortizacion_cuadro` |  |
| [G-006](G-006.json) | Amortización lineal | Calcula la cuota anual y el porcentaje de amortización lineal. Compruebas la cifra en segundos. | `gestoria.contabilidad.amortizacion_lineal` |  |
| [G-007](G-007.json) | Validar asiento borrador | Comprueba líneas, debe, haber y equilibrio de un asiento. Te dice qué falla antes de contabilizarlo. | `gestoria.contabilidad.asiento_validar` |  |
| [G-008](G-008.json) | Balance de sumas y saldos | Agrupa debe y haber por cuenta sobre tus borradores de asiento. Ves el balance ordenado sin exportar nada. | `gestoria.contabilidad.balance_sumas` |  |
| [G-009](G-009.json) | Propuesta de conciliación bancaria | Empareja movimientos del banco con tus registros por importe y fecha. Revisas las propuestas y decides. | `gestoria.contabilidad.banco_conciliar` |  |
| [G-010](G-010.json) | Previsión de caja | Calcula el saldo final previsto con las entradas y salidas que indiques. Ves el futuro cercano con números. | `gestoria.contabilidad.caja_prevision` |  |
| [G-011](G-011.json) | Sugerencia de clasificación de gasto | Propone cuentas contables según palabras clave del gasto. Tú revisas la propuesta antes de aceptarla. | `gestoria.contabilidad.gasto_clasificar` |  |
| [G-012](G-012.json) | Libro mayor por cuenta | Lista los movimientos y el saldo corriente de una cuenta. Ves el histórico sin buscar en el sistema. | `gestoria.contabilidad.libro_mayor` |  |
| [G-013](G-013.json) | Margen de explotación | Calcula el margen y su porcentaje con los ingresos y costes que indiques. Tienes una cifra clara para decidir. | `gestoria.contabilidad.margen_explotacion` |  |
| [G-014](G-014.json) | Validar código de cuenta PGC | Comprueba la estructura y el grupo de un código de cuenta español. Evitas usar una cuenta que no toca. | `gestoria.contabilidad.pgc_cuenta` |  |
| [G-015](G-015.json) | Desviación presupuestaria | Compara lo presupuestado con lo real por partidas. Ves dónde te desvías y cuánto. | `gestoria.contabilidad.presupuesto_desviacion` |  |
| [G-016](G-016.json) | Ratio de endeudamiento | Calcula la deuda total sobre el patrimonio neto en porcentaje. Ves tu nivel de endeudamiento. | `gestoria.contabilidad.ratio_endeudamiento` |  |
| [G-017](G-017.json) | Ratio de liquidez | Calcula el activo corriente entre el pasivo corriente. Ves si tu empresa respira en el corto plazo. | `gestoria.contabilidad.ratio_liquidez` |  |

## Fiscal

| ID | Ficha | Qué enseña | Capacidad | Odoo |
|---|---|---|---|---|
| [G-039](G-039.json) | Calendario de obligaciones | Propone las obligaciones fiscales, laborales y societarias según el perfil de tu empresa. Sabes qué toca y cuándo. | `gestoria.fiscal.calendario` |  |
| [G-040](G-040.json) | Interés de demora | Calcula el interés simple por días sobre una base. Tienes la cifra antes de que llegue la liquidación. | `gestoria.fiscal.interes_demora` |  |
| [G-041](G-041.json) | Retención de IRPF | Calcula la retención sobre una base con el tipo que indiques. Ves el importe exacto. | `gestoria.fiscal.irpf_retencion` |  |
| [G-042](G-042.json) | Límite de IVA deducible | Compara la cuota soportada con la deducible e informa del exceso. Sabes qué parte no puedes deducir. | `gestoria.fiscal.iva_deducible_limite` |  |
| [G-043](G-043.json) | Prorrata general de IVA | Calcula el porcentaje de prorrata general y las cuotas deducibles. Tienes el número sin hojas de cálculo. | `gestoria.fiscal.iva_prorrata` |  |
| [G-044](G-044.json) | Resumen de IVA por periodo | Agrupa registros de IVA por tipo, base, cuota y retención de un periodo. Llegas a la liquidación con los datos claros. | `gestoria.fiscal.iva_resumen` |  |
| [G-045](G-045.json) | Preparación del modelo 100 | Resume el ejercicio y marca los bloqueos del expediente de renta. No calcula la cuota: prepara lo que falta. | `gestoria.fiscal.modelo_100` |  |
| [G-046](G-046.json) | Preparación del modelo 111 | Agrupa las retenciones de trabajo y profesionales por contraparte. Tienes el borrador listo para revisar. | `gestoria.fiscal.modelo_111` |  |
| [G-047](G-047.json) | Preparación del modelo 115 | Agrupa las retenciones de arrendamientos por contraparte. Prepara el borrador sin repasar facturas una a una. | `gestoria.fiscal.modelo_115` |  |
| [G-048](G-048.json) | Preparación del modelo 131 | Resume y marca los bloqueos del pago fraccionado en estimación objetiva. Ves qué falta antes de presentar. | `gestoria.fiscal.modelo_131` |  |
| [G-049](G-049.json) | Preparación del modelo 180 | Resume las retenciones de arrendamientos del año. Tienes el borrador anual preparado. | `gestoria.fiscal.modelo_180` |  |
| [G-050](G-050.json) | Preparación del modelo 190 | Resume las retenciones de trabajo y profesionales del año. Llegas al modelo con los datos agrupados. | `gestoria.fiscal.modelo_190` |  |
| [G-051](G-051.json) | Preparación del modelo 200 | Resume y marca los bloqueos del Impuesto sobre Sociedades. Ves qué documentación falta. | `gestoria.fiscal.modelo_200` |  |
| [G-052](G-052.json) | Preparación del modelo 202 | Resume y marca los bloqueos de los pagos fraccionados del IS. Llegas al plazo con todo revisado. | `gestoria.fiscal.modelo_202` |  |
| [G-053](G-053.json) | Preparación del modelo 347 | Agrupa operaciones por contraparte y marca el umbral de 3.005,06 euros. Ves quién entra en el 347. | `gestoria.fiscal.modelo_347` |  |
| [G-054](G-054.json) | Preparación del modelo 349 | Agrupa las operaciones intracomunitarias declaradas. Ordena los datos antes de preparar el 349. | `gestoria.fiscal.modelo_349` |  |
| [G-055](G-055.json) | Preparación del modelo 390 | Resume el IVA anual por tipo y marca los bloqueos documentales. Compruebas qué falta antes de presentar. | `gestoria.fiscal.modelo_390` |  |
| [G-056](G-056.json) | Motor del modelo 130 | Calcula el modelo 130 para autónomo en estimación directa normal con datos oficiales 2026. Solo calcula: no guarda nada. | `gestoria.fiscal.motor_130` |  |
| [G-057](G-057.json) | Motor del modelo 303 | Calcula el modelo 303 de IVA interior en territorio común con datos oficiales 2026. Ves el resultado sin tocar la base. | `gestoria.fiscal.motor_303` |  |
| [G-058](G-058.json) | Simulación de expedientes | Simula qué expedientes se crearían desde las obligaciones de la empresa. No escribe nada: solo te enseña el resultado. | `gestoria.fiscal.obligaciones_propuesta` |  |
| [G-059](G-059.json) | Recargo de equivalencia | Calcula cuota de IVA, recargo y total con los tipos indicados. Tienes el importe exacto de la factura. | `gestoria.fiscal.recargo_equivalencia` |  |

## Laboral

| ID | Ficha | Qué enseña | Capacidad | Odoo |
|---|---|---|---|---|
| [G-060](G-060.json) | Saldo de vacaciones | Calcula los días permitidos, disfrutados y pendientes según la política de la empresa. Lo ves sin abrir tres hojas. | `gestoria.laboral.ausencia_saldo` |  |
| [G-061](G-061.json) | Solape de ausencias | Detecta si una ausencia choca con otras ya aprobadas. Evitas quedarte sin cobertura sin darte cuenta. | `gestoria.laboral.ausencia_solape` |  |
| [G-062](G-062.json) | Cierre de jornada | Ejecuta el cierre de jornada sobre una foto de los fichajes. Ves el resultado antes de guardar. | `gestoria.laboral.cierre_jornada` |  |
| [G-063](G-063.json) | Checklist de contrato laboral | Lista las comprobaciones básicas según la modalidad de contrato. Te avisa de lo que falta. | `gestoria.laboral.contrato_checklist` |  |
| [G-064](G-064.json) | Cuotas de cotización | Calcula la cuota de empresa y trabajador con los tipos que indiques. Ves el coste total de la plantilla. | `gestoria.laboral.cotizacion` |  |
| [G-065](G-065.json) | Emparejar fichajes | Empareja fichajes y calcula minutos netos e incidencias. Detecta quién olvidó fichar la salida. | `gestoria.laboral.fichaje_emparejar` |  |
| [G-066](G-066.json) | Minutos netos de fichaje | Calcula minutos brutos, pausa y netos de un intervalo. Sin restar de cabeza. | `gestoria.laboral.fichaje_minutos` |  |
| [G-067](G-067.json) | Liquidación de finiquito | Calcula el salario de los días trabajados y las vacaciones pendientes. Tienes las cifras antes de revisar el finiquito. | `gestoria.laboral.finiquito` |  |
| [G-068](G-068.json) | Cobertura de turnos | Calcula personas asignadas y huecos por día. Ves los días cojos del cuadrante antes de publicarlo. | `gestoria.laboral.turno_cobertura` |  |
| [G-069](G-069.json) | Validar cuadrante de turnos | Detecta solapes y descansos por debajo del mínimo indicado. Revisas el cuadrante antes de aprobarlo. | `gestoria.laboral.turno_validar` |  |

## Legal

| ID | Ficha | Qué enseña | Capacidad | Odoo |
|---|---|---|---|---|
| [G-070](G-070.json) | Checklist de contrato mercantil | Revisa las cláusulas básicas de un contrato propuesto. Te señala lo que conviene revisar con tu abogado. | `gestoria.legal.contrato_checklist` |  |
| [G-071](G-071.json) | Plan de conservación documental | Calcula los plazos generales fiscales, mercantiles y laborales. Sabes qué puedes guardar y hasta cuándo. | `gestoria.legal.retencion_plan` |  |
| [G-072](G-072.json) | Borrador de registro RGPD | Revisa las actividades de tratamiento y marca los campos que faltan. Te sirve de borrador para tu registro. | `gestoria.legal.rgpd_registro` |  |

## Empresa

| ID | Ficha | Qué enseña | Capacidad | Odoo |
|---|---|---|---|---|
| [G-018](G-018.json) | Listar eventos de auditoría | Devuelve los últimos eventos de la auditoría interna. Ves el rastro de la actividad reciente. | `gestoria.empresa.auditoria_listar` |  |
| [G-019](G-019.json) | Resumen de auditoría | Cuenta los eventos y comprueba la cadena de hashes. Detecta si algo se rompió. | `gestoria.empresa.auditoria_resumen` |  |
| [G-020](G-020.json) | Agenda interna ICS | Exporta los vencimientos nominales de los expedientes en formato ICS. Los importas en tu agenda en un clic. | `gestoria.empresa.calendario_ics` |  |
| [G-021](G-021.json) | Panel de negocio | Calcula métricas explicables y la calidad de los datos a partir de tus registros locales. Ves lo que hay y lo que falta. | `gestoria.empresa.dashboard` |  |
| [G-022](G-022.json) | Listar documentos | Lista los documentos guardados con su hash y su estado. Sabes qué tienes y qué está completo. | `gestoria.empresa.documentos_listar` |  |
| [G-023](G-023.json) | Resumen de expediente | Devuelve un expediente y su trazabilidad de auditoría. Ves su historia completa. | `gestoria.empresa.expediente_resumen` |  |
| [G-024](G-024.json) | Listar expedientes | Lista los expedientes internos de la empresa. Tienes la vista general en segundos. | `gestoria.empresa.expedientes_listar` |  |
| [G-025](G-025.json) | Resumen de exportación | Cuenta los objetos del expediente sin copiar todo el contenido. Revisas qué incluye antes de exportar. | `gestoria.empresa.exportar_resumen` |  |
| [G-026](G-026.json) | Listar informes | Lista los informes guardados de la empresa. Encuentras el que buscas sin abrir carpetas. | `gestoria.empresa.informes_listar` |  |

## VeriFactu

| ID | Ficha | Qué enseña | Capacidad | Odoo |
|---|---|---|---|---|
| [G-073](G-073.json) | Preparar anulación con motivo | Prepara el registro de anulación y su motivo. No envía nada a la AEAT: tú decides cuándo remitir. | `gestoria.verifactu.anulacion_preparar` |  |
| [G-074](G-074.json) | Validar cadena de huellas | Recalcula las huellas y comprueba el encadenamiento, los duplicados y los eslabones rotos. Te dice dónde falla. | `gestoria.verifactu.cadena_validar` |  |
| [G-075](G-075.json) | Checklist de preparación VeriFactu | Te da la lista de comprobación técnica y documental para adaptarte. Mantener el criterio ordenado ayuda a llegar. | `gestoria.verifactu.checklist` |  |
| [G-076](G-076.json) | Ejemplos oficiales AEAT | Tres registros publicados por la AEAT con su huella esperada. Verificas que tu cálculo coincide con el oficial. | `gestoria.verifactu.ejemplos_oficiales` |  |
| [G-077](G-077.json) | Estado VeriFactu de la empresa | Evalúa los datos del emisor y los bloqueos para preparar registros VeriFactu. Ves qué falta antes de empezar. | `gestoria.verifactu.estado` |  |
| [G-078](G-078.json) | Huella de alta VeriFactu | Calcula la huella SHA-256 de un registro de alta con la cadena oficial de la AEAT. Sirve para comprobar tu implementación. | `gestoria.verifactu.huella_alta` |  |
| [G-079](G-079.json) | Huella de anulación VeriFactu | Calcula la huella SHA-256 de un registro de anulación con la cadena oficial de la AEAT. Compruebas que coincide. | `gestoria.verifactu.huella_anulacion` |  |
| [G-080](G-080.json) | Construir lote VeriFactu | Encadena registros en un lote local sin firma ni remisión. Dejas el lote listo para revisar. | `gestoria.verifactu.lote_construir` |  |
| [G-081](G-081.json) | Resumen de lote VeriFactu | Resume altas, anulaciones, importes y huellas de un lote. Revisas el lote antes de remitirlo. | `gestoria.verifactu.lote_resumen` |  |
| [G-082](G-082.json) | Validar numeración de serie | Detecta duplicados y huecos básicos en una serie de números. Compruebas la numeración antes de continuar. | `gestoria.verifactu.numeracion_validar` |  |
| [G-083](G-083.json) | Contenido y etiquetas del QR | Devuelve la etiqueta «QR tributario», la leyenda VERI*FACTU y el contenido del QR. Compruebas que el texto es el correcto. | `gestoria.verifactu.qr_contenido` |  |
| [G-084](G-084.json) | URL del QR tributario | Genera la URL de cotejo del QR tributario para pruebas o producción. La comparas con la que imprime tu factura. | `gestoria.verifactu.qr_url` |  |
| [G-085](G-085.json) | Preparar rectificativa R1-R5 | Prepara el tipo, la factura rectificada y el motivo de una rectificativa. Tú revisas antes de emitirla. | `gestoria.verifactu.rectificativa_preparar` |  |
| [G-086](G-086.json) | Registro de alta VeriFactu | Construye un registro de alta con su huella y su encadenamiento. No firma ni envía: deja el registro preparado. | `gestoria.verifactu.registro_alta` |  |
| [G-087](G-087.json) | Registro de anulación VeriFactu | Construye un registro de anulación con su huella y su encadenamiento. Queda listo para que tú lo revises. | `gestoria.verifactu.registro_anulacion` |  |
| [G-088](G-088.json) | Simular remisión AEAT | Simula en local qué registros se aceptarían y cuáles no. No envía nada a la AEAT. | `gestoria.verifactu.simulacion_remision` |  |
| [G-089](G-089.json) | XML borrador de alta | Genera un XML borrador con los campos del registro de alta, sin firma XAdES. Te sirve para revisar el contenido. | `gestoria.verifactu.xml_alta` |  |
| [G-090](G-090.json) | XML borrador de anulación | Genera un XML borrador con los campos del registro de anulación, sin firma XAdES. Revisas el contenido antes de firmar. | `gestoria.verifactu.xml_anulacion` |  |

## Odoo 19

| ID | Ficha | Qué enseña | Capacidad | Odoo |
|---|---|---|---|---|
| [O-001](O-001.json) | Leer cuentas contables de Odoo | Lee las cuentas contables de tu Odoo validado. Consultas el plan sin cambiar de pantalla. | `odoo.account.account.list` | sí * |
| [O-002](O-002.json) | Cheques: borrador de impresión | Prepara los datos de impresión de cheques desde Odoo. No imprime ni firma: deja el borrador listo para revisar. | `odoo.account.check.printing.preview` | sí * |
| [O-003](O-003.json) | Notas de débito | Prepara una nota de débito a partir de tu Odoo validado. No la emite: tú revisas antes. | `odoo.account.debit.note.preview` | sí * |
| [O-004](O-004.json) | Facturas UBL y CII | Lista los documentos electrónicos UBL y CII de Odoo. Ves qué facturas electrónicas tienes. | `odoo.account.edi.ubl.list` | sí * |
| [O-005](O-005.json) | Facturas en Odoo | Lee las facturas de Odoo validado. Consultas estado e importes desde Agntia sin exportar. | `odoo.account.invoice.list` | sí * |
| [O-006](O-006.json) | Diarios contables de Odoo | Lee los diarios contables de tu Odoo validado. Ves sus cuentas y su configuración. | `odoo.account.journal.list` | sí * |
| [O-007](O-007.json) | Apuntes contables de Odoo | Lee los apuntes contables de Odoo validado. Revisas movimientos sin tocar la base. | `odoo.account.move.line.list` | sí * |
| [O-008](O-008.json) | Pagos de Odoo | Lee los pagos recibidos y emitidos, conciliados con facturas en Odoo. Aclaras cobros y pagos. | `odoo.account.payment.list` | sí * |
| [O-009](O-009.json) | QR SEPA de pago | Prepara el contenido de un QR SEPA de pago. No genera la factura: ves el contenido antes de usarlo. | `odoo.account.qr.sepa.preview` | sí * |
| [O-010](O-010.json) | Impuestos de Odoo | Lee los impuestos configurados en Odoo validado. Compruebas tipos y cuentas. | `odoo.account.tax.list` | sí * |
| [O-011](O-011.json) | Eventos de calendario (Odoo) | Lee las citas y reuniones de Odoo. Consultas tu agenda conectada sin abrir el calendario. | `odoo.calendar.event.list` | sí * |
| [O-012](O-012.json) | Contactos de Odoo | Lee los contactos de Odoo validado. Consultas los datos de clientes y proveedores. | `odoo.contacts.partner.list` | sí * |
| [O-013](O-013.json) | Oportunidades comerciales (Odoo) | Lee las oportunidades del embudo comercial en Odoo. Ves qué negocios siguen vivos. | `odoo.crm.lead.list` | sí * |
| [O-014](O-014.json) | Pipeline comercial ponderado | Agrupa oportunidades por etapa y probabilidad. Ves el valor ponderado sin abrir el CRM. | `odoo.crm.pipeline` |  |
| [O-015](O-015.json) | Equipos comerciales (Odoo) | Lee los equipos y comerciales de Odoo. Consultas la estructura comercial conectada. | `odoo.crm.team.list` | sí * |
| [O-016](O-016.json) | Monedas de Odoo | Lee las monedas configuradas en Odoo validado. Compruebas con qué monedas trabajas. | `odoo.currency.list` | sí * |
| [O-017](O-017.json) | Transportistas (Odoo) | Lee los métodos de envío y tarifas de Odoo. Consultas tus transportistas conectados. | `odoo.delivery.carrier.list` | sí * |
| [O-018](O-018.json) | Inscripciones a eventos (Odoo) | Lee asistentes y entradas de eventos en Odoo. Consultas las inscripciones al día. | `odoo.event.registration.list` | sí * |
| [O-019](O-019.json) | Coste por kilómetro de flota | Calcula el coste por kilómetro con los costes y kilómetros que indiques. Sirve para vehículos, reparto y rutas. | `odoo.fleet.coste_km` |  |
| [O-020](O-020.json) | Servicios de flota (Odoo) | Lee los mantenimientos y costes de vehículos en Odoo. Ves qué toca y cuánto costó. | `odoo.fleet.service.list` | sí * |
| [O-021](O-021.json) | Vehículos de flota (Odoo) | Lee vehículos, contratos y odómetro de Odoo. Consultas la flota conectada sin abrir otra pestaña. | `odoo.fleet.vehicle.list` | sí * |
| [O-022](O-022.json) | Fichajes de Odoo | Lee las presencias y salidas del módulo de asistencia de Odoo. Consultas los fichajes al día. | `odoo.hr.attendance.list` | sí * |
| [O-023](O-023.json) | Empleados de Odoo | Lee la plantilla y los datos laborales básicos de Odoo. Ves empleados y puestos activos. | `odoo.hr.employee.list` | sí * |
| [O-024](O-024.json) | Gastos de empleados (Odoo) | Lee los gastos y notas de gasto de empleados en Odoo. Ves qué hay pendiente. | `odoo.hr.expense.list` | sí * |
| [O-025](O-025.json) | Horas por encima del umbral | Suma las horas diarias y calcula el exceso sobre el umbral que indiques. Ves el exceso por persona. | `odoo.hr.horas_extra` |  |
| [O-026](O-026.json) | Ausencias y vacaciones (Odoo) | Lee solicitudes y saldos de ausencias de Odoo. Consultas el calendario de ausencias conectado. | `odoo.hr.leave.list` | sí * |
| [O-027](O-027.json) | Candidaturas (Odoo) | Lee vacantes y procesos de selección de Odoo. Sigues las candidaturas al día. | `odoo.hr.recruitment.list` | sí * |
| [O-028](O-028.json) | Registros de trabajo (Odoo) | Lee las entradas de jornada y las ausencias de Odoo. Consultas los registros del módulo conectado. | `odoo.hr.work.entry.list` | sí * |
| [O-029](O-029.json) | Módulos instalados en Odoo | Lee el inventario de módulos y la versión de tu instancia Odoo conectada. Sabes qué funciones tienes. | `odoo.installed.modules.list` | sí * |
| [O-030](O-030.json) | Plan contable español (Odoo) | Lee cuentas e impuestos del plan español en Odoo. Consultas las cuentas localizadas sin abrir el contable. | `odoo.l10n_es.chart.list` | sí * |
| [O-031](O-031.json) | Previsualizar Facturae | Genera un borrador Facturae desde Odoo. No lo envía: puedes revisar el contenido antes. | `odoo.l10n_es.facturae.preview` | sí * |
| [O-032](O-032.json) | IVA en TPV español (Odoo) | Lee el mapa de impuestos del punto de venta español en Odoo. Compruebas qué impuesto aplica cada producto. | `odoo.l10n_es.pos.list` | sí * |
| [O-033](O-033.json) | Estado SII | Lee las presentaciones y libros del SII en Odoo. Consultas el estado sin entrar en la AEAT. | `odoo.l10n_es.sii.status` | sí * |
| [O-034](O-034.json) | Estado TicketBAI | Lee los documentos y el estado de TicketBAI en Odoo. Ves si quedan facturas pendientes. | `odoo.l10n_es.tbai.status` | sí * |
| [O-035](O-035.json) | Previsualizar anulación VeriFactu (Odoo) | Prepara una anulación VeriFactu desde Odoo sin enviarla. Revisas el resultado antes de remitir. | `odoo.l10n_es.verifactu.cancel.preview` | sí * |
| [O-036](O-036.json) | Documentos VeriFactu de Odoo | Lee los registros y el estado de remisión de VeriFactu en Odoo. Ves qué se envió y qué falta. | `odoo.l10n_es.verifactu.document.list` | sí * |
| [O-037](O-037.json) | VeriFactu en TPV (Odoo) | Lee los documentos VeriFactu del punto de venta en Odoo. Consultas los tickets emitidos. | `odoo.l10n_es.verifactu.pos.list` | sí * |
| [O-038](O-038.json) | QR VeriFactu de factura (Odoo) | Lee el QR tributario de una factura concreta de Odoo. Compruebas su contenido antes de imprimir. | `odoo.l10n_es.verifactu.qr.preview` | sí * |
| [O-039](O-039.json) | Estado VeriFactu en Odoo | Lee la empresa, el certificado y la cadena VeriFactu en Odoo. Ves qué falta para emitir. | `odoo.l10n_es.verifactu.status` | sí * |
| [O-040](O-040.json) | Estado VeriFactu según perfil | Revisa el perfil español de la empresa para preparar VeriFactu. No envía nada y no cambia datos. | `odoo.l10n_es.verifactu_estado` |  |
| [O-041](O-041.json) | Pedidos de comedor (Odoo) | Lee los pedidos y usuarios de comedor en Odoo. Consultas el servicio conectado. | `odoo.lunch.order.list` | sí * |
| [O-042](O-042.json) | Mensajes y actividades (Odoo) | Lee las comunicaciones y actividades ligadas a registros de Odoo. Sigues el hilo sin abrir cada ficha. | `odoo.mail.message.list` | sí * |
| [O-043](O-043.json) | Mantenimiento (Odoo) | Lee los equipos y órdenes de mantenimiento de Odoo. Ves las solicitudes abiertas. | `odoo.maintenance.request.list` | sí * |
| [O-044](O-044.json) | Dependencias de módulo Odoo | Calcula el cierre transitivo de dependencias declaradas. Ves todo lo que necesita un módulo antes de instalarlo. | `odoo.modules.depends` |  |
| [O-045](O-045.json) | Ficha de módulo Odoo | Devuelve nombre, resumen, categoría y dependencias de un módulo. Consultas el catálogo incluido de Odoo 19. | `odoo.modules.info` |  |
| [O-046](O-046.json) | Listar módulos Odoo Community 19 | Lista los manifiestos incluidos de Odoo Community 19 con filtros. Buscas la función que necesitas. | `odoo.modules.list` |  |
| [O-047](O-047.json) | Buscar módulos Odoo | Busca módulos por nombre, resumen o categoría en el catálogo incluido. Encuentras la función sin internet. | `odoo.modules.search` |  |
| [O-048](O-048.json) | Estadísticas de módulos Odoo | Cuenta módulos y aplicaciones por categoría principal. Entiendes qué cubre Odoo Community 19. | `odoo.modules.stats` |  |
| [O-049](O-049.json) | Listas de materiales (Odoo) | Lee las listas de materiales de Odoo. Ves componentes y operaciones por producto. | `odoo.mrp.bom.list` | sí * |
| [O-050](O-050.json) | Coste de fabricación | Calcula el coste por despiece con componentes y operaciones. Inspirado en el módulo mrp de Odoo. | `odoo.mrp.coste` |  |
| [O-051](O-051.json) | Órdenes de fabricación (Odoo) | Lee las órdenes de producción y su estado en Odoo. Sigues la fábrica conectada. | `odoo.mrp.production.list` | sí * |
| [O-052](O-052.json) | Órdenes de trabajo (Odoo) | Lee las operaciones de taller y sus tiempos en Odoo. Consultas el trabajo pendiente. | `odoo.mrp.workorder.list` | sí * |
| [O-053](O-053.json) | Cambio en punto de venta | Calcula el cambio o el faltante de un cobro en mostrador. Detectas errores de caja al momento. | `odoo.pos.cambio` |  |
| [O-054](O-054.json) | Tickets de TPV (Odoo) | Lee las ventas del punto de venta en Odoo. Consultas los tickets emitidos. | `odoo.pos.order.list` | sí * |
| [O-055](O-055.json) | Sesiones de TPV (Odoo) | Lee las aperturas, cierres y arqueos de TPV en Odoo. Ves si hay diferencias de caja. | `odoo.pos.session.list` | sí * |
| [O-056](O-056.json) | Caducidades de producto (Odoo) | Lee lotes y fechas de caducidad de Odoo. Evitas vender o usar producto caducado. | `odoo.product.expiry.list` | sí * |
| [O-057](O-057.json) | Tarifas de producto (Odoo) | Lee las listas de precios y reglas de Odoo. Consultas tus tarifas configuradas. | `odoo.product.pricelist.list` | sí * |
| [O-058](O-058.json) | Hitos de proyecto (Odoo) | Lee los hitos facturables y su estado en Odoo. Consultas qué puedes facturar. | `odoo.project.milestone.list` | sí * |
| [O-059](O-059.json) | Rentabilidad de proyecto | Calcula ingresos menos horas y gastos del proyecto. Inspirado en project y hr_timesheet de Odoo. | `odoo.project.rentabilidad` |  |
| [O-060](O-060.json) | Tareas de proyecto (Odoo) | Lee las tareas, plazos y responsables de Odoo. Consultas el trabajo pendiente del equipo. | `odoo.project.task.list` | sí * |
| [O-061](O-061.json) | Partes de horas (Odoo) | Lee las horas imputadas a tareas y proyectos en Odoo. Consultas los partes sin abrir el sistema. | `odoo.project.timesheet.list` | sí * |
| [O-062](O-062.json) | Órdenes de compra (Odoo) | Lee los pedidos a proveedores y su estado en Odoo. Sigues las compras conectadas. | `odoo.purchase.order.list` | sí * |
| [O-063](O-063.json) | Solicitudes de compra (Odoo) | Lee las contrataciones y acuerdos marco de Odoo. Consultas las solicitudes abiertas. | `odoo.purchase.requisition.list` | sí * |
| [O-064](O-064.json) | Órdenes de reparación (Odoo) | Lee las reparaciones y su estado en Odoo. Sigues los trabajos del taller conectado. | `odoo.repair.order.list` | sí * |
| [O-065](O-065.json) | Gastos imputados a ventas (Odoo) | Lee los gastos reembolsables ligados a pedidos en Odoo. Ves los gastos de una venta concreta. | `odoo.sale.expense.list` | sí * |
| [O-066](O-066.json) | Programas y cupones (Odoo) | Lee las reglas de fidelización y promociones de Odoo. Consultas cupones y condiciones. | `odoo.sale.loyalty.list` | sí * |
| [O-067](O-067.json) | Resumen de ventas (Odoo) | Lee los agregados de ventas y márgenes de Odoo. Tienes el resumen sin exportar a hojas de cálculo. | `odoo.sale.management.report` | sí * |
| [O-068](O-068.json) | Margen de ventas | Calcula el margen por líneas con el coste. Inspirado en sale_margin de Odoo. | `odoo.sale.margin` |  |
| [O-069](O-069.json) | Pedidos de venta (Odoo) | Lee los pedidos de venta, su estado de entrega y facturación en Odoo. Sigues las ventas conectadas. | `odoo.sale.order.list` | sí * |
| [O-070](O-070.json) | Presupuestos (Odoo) | Lee los presupuestos enviados y aceptados en Odoo. Ves qué ofertas siguen abiertas. | `odoo.sale.quotation.list` | sí * |
| [O-071](O-071.json) | Horas facturables por pedido (Odoo) | Lee los partes de horas relacionados con ventas en Odoo. Ves las horas facturables por pedido. | `odoo.sale.timesheet.list` | sí * |
| [O-072](O-072.json) | Albaranes (Odoo) | Lee las recepciones, entregas y transferencias de Odoo. Consultas el almacén conectado. | `odoo.stock.picking.list` | sí * |
| [O-073](O-073.json) | Existencias (Odoo) | Lee las existencias por producto y ubicación en Odoo. Ves el inventario real sin contar a mano. | `odoo.stock.quant.list` | sí * |
| [O-074](O-074.json) | Punto de pedido | Calcula la cantidad a pedir con mínimo, máximo y múltiplo de compra. Evitas quedarte sin producto. | `odoo.stock.reorder` |  |
| [O-075](O-075.json) | Valoración de inventario (Odoo) | Lee la valoración de inventario de Odoo: coste y valor contable del stock. Inspirado en stock_account. | `odoo.stock.valuation` | sí * |
| [O-076](O-076.json) | Encuestas (Odoo) | Lee las respuestas y la participación de encuestas en Odoo. Consultas los resultados sin abrir el módulo. | `odoo.survey.response.list` | sí * |
| [O-077](O-077.json) | Pedidos de tienda online (Odoo) | Lee los pedidos y carritos abandonados de la tienda online en Odoo. Dejas de adivinar qué se vende. | `odoo.website.sale.order.list` | sí * |

