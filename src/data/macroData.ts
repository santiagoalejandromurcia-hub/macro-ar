import { indec, emaeUltimo, ipcUltimo, num } from './indec';
// ============================================================
// MacroLibre — Datos Macroeconómicos de Argentina
// ============================================================
// Estos datos son MOCK estáticos para la primera versión.
// Más adelante se pueden reemplazar por fetch a APIs reales:
//   - https://apis.datos.gob.ar
//   - https://api.bcra.gob.ar
//   - https://api.bluelytics.com.ar/v2/latest
// ============================================================

export interface KPICard {
  id: string;
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  unit?: string;
  icon: string;
  /** Texto corto para mostrar en lugar de "Static", ej: "Abr 26" o "hace 2 días" */
  updatedAt?: string;
  /** Fuente OFICIAL que publica el dato, ej: "INDEC", "MECON" */
  source?: string;
}

export const kpiCards: KPICard[] = [
  {
    // API del INDEC (EMAE). Sin dato → se arma la etiqueta solo con lo que hay.
    id: 'emae',
    title: 'EMAE',
    value: emaeUltimo.ia != null ? `${emaeUltimo.ia > 0 ? '+' : ''}${emaeUltimo.ia.toFixed(1)}%` : '',
    change: emaeUltimo.mmDesest != null ? Math.round(emaeUltimo.mmDesest * 10) / 10 : 0,
    changeLabel: [
      `var. i.a. (${emaeUltimo.date})`,
      num(emaeUltimo.mmDesest, 1, true) && `${num(emaeUltimo.mmDesest, 1, true)}% s.e.`,
      num(emaeUltimo.mmTendencia, 1, true) && `tend-ciclo ${num(emaeUltimo.mmTendencia, 1, true)}%`,
    ].filter(Boolean).join(' · '),
    unit: 'Índice 2004=100',
    icon: '📊',
    updatedAt: emaeUltimo.date,
    source: 'INDEC',
  },
  {
    id: 'pbi',
    title: 'PBI Real',
    value: '-1.3%',
    change: -1.6,
    changeLabel: 'var. i.a. (Q3-26) · −1,6% s.e.',
    icon: '📈',
    updatedAt: 'Q3-26',
    source: 'INDEC',
  },
  {
    // API del INDEC (IPC nacional)
    id: 'inflacion',
    title: 'Inflación Mensual',
    value: `${ipcUltimo.mensual?.toFixed(1) ?? ''}%`,
    change: (() => {
      const prev = indec.ipc.serie[indec.ipc.serie.length - 2];
      return ipcUltimo.mensual != null && prev?.mensual != null ? Math.round((ipcUltimo.mensual - prev.mensual) * 10) / 10 : 0;
    })(),
    changeLabel: (() => {
      const prev = indec.ipc.serie[indec.ipc.serie.length - 2];
      return [
        prev?.mensual != null ? `${ipcUltimo.date} (vs ${prev.date.split(' ')[0]} ${prev.mensual.toFixed(1)}%)` : ipcUltimo.date,
        num(ipcUltimo.nucleo) && `núcleo ${num(ipcUltimo.nucleo)}%`,
      ].filter(Boolean).join(' · ');
    })(),
    icon: '🏷️',
    updatedAt: ipcUltimo.date,
    source: 'INDEC',
  },
  {
    id: 'superavit',
    title: 'Superávit Primario',
    value: '1.5%',
    change: 0.4,
    changeLabel: 'Ene–Nov 26 (% PIB, aprox.) · financiero ≈ 0,4% · MECON 17/12/2026',
    unit: '% PIB',
    icon: '✅',
    updatedAt: 'Nov 26',
    source: 'MECON',
  },
  {
    id: 'reservas',
    title: 'Reservas BCRA',
    value: 'USD 50.492M',
    change: 18.0,
    changeLabel: 'vs. Dic 2025',
    icon: '🏦',
    updatedAt: '2 Sep 26',
    source: 'BCRA',
  },
  {
    id: 'tamar',
    title: 'TAMAR Diaria',
    value: '23.00% n.a.',
    change: 0,
    changeLabel: 'Tasa activa mercado bancos privados · BCRA',
    unit: '% n.a.',
    icon: '📉',
    updatedAt: 'hoy',
    source: 'BCRA',
  },
];

// EMAE — Estimador Mensual de Actividad Económica
// Fuente: API del INDEC (estimador-mensual-de-actividad-economica-nivel-general), snapshot en data/indec/.
// value = serie original · desest = desestacionalizada · trend = tendencia-ciclo (índice 2004=100).
export const emaeData: Array<{ date: string; value: number; desest?: number; trend?: number }> = indec.emae.serie
  .filter((r) => r.periodo >= '202301' && r.original != null)
  .map((r) => ({
    date: r.date,
    value: r.original as number,
    ...(r.desest != null ? { desest: r.desest } : {}),
    ...(r.tendencia != null ? { trend: r.tendencia } : {}),
  }));

// PBI Trimestral (variación interanual % YoY)
// Último: INDEC Informe de Avance 16/12/2026 · Q3-26 −1,3% i.a. · −1,6% s.e. · acumulado ene–sep +1,0%
// Q2-26 revisado en el informe del 16/12/2026: +1,9% i.a. (antes +2,0%) · −1,0% s.e. (antes −0,6%).
// Serie completa cotejada con INDEC, Oferta y demanda globales, 16/12/2026, cuadro 2.
// https://www.indec.gob.ar/ftp/cuadros/economia/sh_oferta_demanda_12_26.xls
export const pbiData = [
  { quarter: 'Q1 23', yoy: 0.9 },
  { quarter: 'Q2 23', yoy: -5.7 },
  { quarter: 'Q3 23', yoy: -0.6 },
  { quarter: 'Q4 23', yoy: -1.7 },
  { quarter: 'Q1 24', yoy: -5.1 },
  { quarter: 'Q2 24', yoy: -1.1 },
  { quarter: 'Q3 24', yoy: -2.0 },
  { quarter: 'Q4 24', yoy: 2.7 },
  { quarter: 'Q1 25', yoy: 6.1 },
  { quarter: 'Q2 25', yoy: 6.5 },
  { quarter: 'Q3 25', yoy: 3.2 },
  { quarter: 'Q4 25', yoy: 2.2 },
  { quarter: 'Q1 26', yoy: 2.4 },     // INDEC 16/12/2026 (revisado) · +0,7% trim. desest.
  { quarter: 'Q2 26', yoy: 1.9 },     // INDEC 16/12/2026 (revisado; 17/09/2026: +2,0%) · −1,0% trim. desest.
  { quarter: 'Q3 26', yoy: -1.3 },    // INDEC 16/12/2026 · −1,6% trim. desest. · acumulado ene–sep +1,0%
];

/** Demanda: PIB = C + I + X − M. INDEC Q3-26 (16/12/2026). Existencias no publicadas (///). semestre = acumulado ene–sep. */
export const pbiDemandaQ2 = {
  period: 'Q3 26',
  released: '2026-12-16',
  semestre: 1.0,
  tendenciaCiclo: -0.2,
  yoy: { pbi: -1.3, consPriv: -0.8, consPub: -3.9, fbcf: -11.3, x: 1.2, m: -6.9 },
  qoq: { pbi: -1.6, consPriv: 0.9, consPub: 0.2, fbcf: -4.1, x: -3.0, m: 0.1 },
};

export const pbiQoqData = [
  // Variación trimestral desestacionalizada, serie vigente INDEC 16/12/2026.
  { quarter: 'III-25', pbi: 0.9, consumoPriv: 0.6, fbcf: -3.9 },
  { quarter: 'IV-25', pbi: 0.7, consumoPriv: 0.8, fbcf: -3.5 },
  { quarter: 'I-26', pbi: 0.7, consumoPriv: 0.3, fbcf: -2.5 },
  { quarter: 'II-26', pbi: -1.0, consumoPriv: -2.5, fbcf: -1.8 },
  { quarter: 'III-26', pbi: -1.6, consumoPriv: 0.9, fbcf: -4.1 },
];

// PIB por sector — Variación interanual (%)
// Fuente: INDEC — PIB Q3 2026 (16/12/2026)
export const sectorData = [
  { sector: 'Pesca', value: 10.5, color: '#10B981' },
  { sector: 'Minería', value: 10.3, color: '#B02E19' },
  { sector: 'Agro', value: -0.1, color: '#22C55E' },
  { sector: 'Industria', value: -3.7, color: '#0099FF' },
  { sector: 'Adm. pública', value: -1.7, color: '#0070C2' },
  { sector: 'Otros servicios', value: -1.2, color: '#F28C7A' },
];
// Resultado Fiscal (% del PIB) — acumulado 12 meses
// Fuente: MECON + UBA IIEP (serie 12m comparable, excl. privatizaciones hidro)
export const fiscalData = [
  { period: 'Ene 24', primario: 2.0, financiero: 0.5 },
  { period: 'Mar 24', primario: 0.6, financiero: 0.2 },
  { period: 'May 24', primario: 2.3, financiero: 1.1 },
  { period: 'Jul 24', primario: 0.9, financiero: -0.1 },
  { period: 'Sep 24', primario: 0.8, financiero: 0.4 },
  { period: 'Nov 24', primario: 1.3, financiero: 0.3 },
  { period: 'Dic 24', primario: -1.3, financiero: -1.5 },
  { period: 'Ene 25', primario: 2.4, financiero: 0.6 },
  { period: 'Mar 25', primario: 0.7, financiero: 0.4 },
  { period: 'May 25', primario: 1.6, financiero: 0.6 },
  { period: 'Jul 25', primario: 1.7, financiero: -0.1 },
  { period: 'Sep 25', primario: 0.6, financiero: 0.3 },
  { period: 'Nov 25', primario: 2.1, financiero: 0.5 },
  { period: 'Dic 25', primario: 2.0, financiero: 1.1 },
  { period: 'Ene 26', primario: 3.0, financiero: 1.1 },   // Pico por ingresos extraordinarios
  { period: 'Feb 26', primario: 1.4, financiero: 0.1 },
  { period: 'Mar 26', primario: 0.9, financiero: 0.4 },
  { period: 'Abr 26', primario: 0.6, financiero: 0.2 },
  { period: 'May 26', primario: 1.8, financiero: 0.45 },
  { period: 'Jun 26', primario: 1.1, financiero: -0.1 },  // UBA IIEP · déficit mensual aguinaldo
  { period: 'Jul 26', primario: 1.2, financiero: -0.1 },  // UBA IIEP ago-26 · 12m (Ago-26 12m aún no publicado)
];

// Resultado fiscal nominal mensual (millones de ARS) — SPN
export const fiscalNominalData = [
  { period: 'Abr 26', primario:   632844, financiero:   268103, intereses:  364741 },
  { period: 'May 26', primario:  1924367, financiero:   478613, intereses: 1445754 },
  { period: 'Jun 26', primario:  -696843, financiero: -1024891, intereses:  328049 }, // déficit estacional (aguinaldo)
  { period: 'Jul 26', primario:  2960333, financiero:   244897, intereses: 2715436 },
  { period: 'Ago 26', primario:  1990322, financiero:   635529, intereses: 1354793 },
  // Oct 26 — Ministerio de Economía, Secretaría de Hacienda, publicado el 16/11/2026
  // https://www.argentina.gob.ar/noticias/en-octubre-el-sector-publico-nacional-volvio-registrar-superavit-financiero-1578627-0
  // Base caja (xlsx): valores redondeados al millón, como en la noticia (primario 1.931.156,3; financiero 1.578.626,8; intereses netos 352.529,5)
  // Acum. ene–oct: financiero en torno a 0,4% del PIB · primario de aproximadamente 1,4% del PIB
  // Sep 26 — hoja «Mensualizacion» del xlsx oficial publicado el 17/12/2026 (imig_noviembre_2026-12.xlsx):
  // primario 1.427.640,0; financiero 977.173,4; intereses netos 450.466,6. Oct 26 sin revisión en ese archivo.
  { period: 'Sep 26', primario:  1427640, financiero:   977173, intereses:  450467 },
  { period: 'Oct 26', primario:  1931156, financiero:  1578627, intereses:  352530 },
  // Nov 26 — Ministerio de Economía, Secretaría de Hacienda, publicado el 17/12/2026
  // https://www.argentina.gob.ar/noticias/en-noviembre-el-sector-publico-nacional-continuo-registrando-superavit-financiero-33148
  // Base caja (xlsx): primario 2.025.403,6; financiero 33.147,6; intereses netos 1.992.256,0
  // Acum. ene–nov: financiero en torno a 0,4% del PIB · primario de aproximadamente 1,5% del PIB
  { period: 'Nov 26', primario:  2025404, financiero:    33148, intereses: 1992256 },
];

// Composición del gasto primario — variación interanual real (agosto 2026)
// Fuente: Ministerio de Economía, 18/09/2026. Solo rubros publicados; no se arrastran los de julio.
// El informe de octubre (16/11/2026) publica variaciones nominales, no reales; esta tabla no se actualiza con esas cifras.
export const fiscalGastoRealData: Array<{ concepto: string; variacionReal: string; destacado?: boolean }> = [
  { concepto: 'Gasto primario total', variacionReal: '-0,5%', destacado: true },
  { concepto: 'Transferencias a universidades', variacionReal: '+9,7%' },
  { concepto: 'Prestaciones PAMI', variacionReal: '+4,9%' },
  { concepto: 'Asignación Universal por Hijo (AUH)', variacionReal: '+4,7%' },
  { concepto: 'Pensiones no contributivas', variacionReal: '+4,2%' },
];

// Recaudación Tributaria Nacional (millones de pesos) — Octubre 2026
// Fuente oficial: ARCA — informe mensual octubre 2026 (publicado 02/11/2026)
// https://www.afip.gob.ar/institucional/documentos/ARCA-Recaudacion-102026.pdf
// Acumulado ene–oct: $196.013.106 M (+29,8% i.a.)
export const taxData = [
  { concepto: 'IVA', monto: '7.032.743', pctPIB: '-', variacion: '+21,8%' },
  { concepto: 'Ganancias', monto: '5.085.492', pctPIB: '-', variacion: '+55,1%' },
  { concepto: 'Seg. Social', monto: '5.033.064', pctPIB: '-', variacion: '+33,8%' },
  { concepto: 'Créditos y Débitos', monto: '1.631.977', pctPIB: '-', variacion: '+21,5%' },
  { concepto: 'Der. Exportación', monto: '870.052', pctPIB: '-', variacion: '+238,4%' },
  { concepto: 'Combustibles', monto: '688.197', pctPIB: '-', variacion: '+51,1%' },
  { concepto: 'Bienes Personales', monto: '122.441', pctPIB: '-', variacion: '+26,6%' },
  { concepto: 'TOTAL', monto: '21.608.201', pctPIB: '-', variacion: '+33,7%' },
];

// Balanza Comercial (USD millones)
// Actualizado al 18-dic-2026 (ICA nov-26) · Fuente: INDEC — Intercambio Comercial Argentino
export const tradeData = [
  { month: 'Ene 25', exports: 5915, imports: 5753, balance: 162 },
  { month: 'Feb 25', exports: 6140, imports: 5864, balance: 275 },
  { month: 'Mar 25', exports: 6642, imports: 6019, balance: 623 },
  { month: 'Abr 25', exports: 6674, imports: 6460, balance: 214 },
  { month: 'May 25', exports: 7095, imports: 6488, balance: 607 },
  { month: 'Jun 25', exports: 7275, imports: 6396, balance: 879 },
  { month: 'Jul 25', exports: 7761, imports: 6854, balance: 907 },
  { month: 'Ago 25', exports: 7903, imports: 6463, balance: 1440 },
  { month: 'Sep 25', exports: 8128, imports: 7191, balance: 937 },
  { month: 'Oct 25', exports: 7963, imports: 7150, balance: 813 },
  { month: 'Nov 25', exports: 8133, imports: 5598, balance: 2535 },
  { month: 'Dic 25', exports: 7482, imports: 5556, balance: 1927 },
  { month: 'Ene 26', exports: 7245, imports: 5057, balance: 2189 }, // revisado ICA 19/10/2026
  { month: 'Feb 26', exports: 5963, imports: 5167, balance: 797 }, // revisado ICA 19/10/2026
  { month: 'Mar 26', exports: 8697, imports: 6116, balance: 2581 }, // revisado ICA 19/10/2026
  { month: 'Abr 26', exports: 8916, imports: 6203, balance: 2713 }, // revisado ICA 19/10/2026
  { month: 'May 26', exports: 9578, imports: 6128, balance: 3450 }, // récord mensual · ICA revisado ago-26
  { month: 'Jun 26', exports: 9112, imports: 6877, balance: 2235 },
  { month: 'Jul 26', exports: 8854, imports: 6756, balance: 2098 }, // revisado ICA 19/10/2026
  { month: 'Ago 26', exports: 8866, imports: 6707, balance: 2159 }, // revisado ICA 19/10/2026 (antes 8883/6696/2187)
  { month: 'Sep 26', exports: 10036, imports: 7083, balance: 2952 }, // revisado ICA 19/11/2026 (antes 7.060 / 2.976; v.i.a. M −1,5%)
  { month: 'Oct 26', exports: 10118, imports: 6675, balance: 3443 }, // revisado ICA 18/12/2026 (antes 10.061 / 6.668 / 3.394; v.i.a. X +27,1%, M −6,6%)
  { month: 'Nov 26', exports: 9202, imports: 5943, balance: 3259 }, // INDEC ICA 18/12/2026 · dato provisorio (17,4% de doc. aduanera de exportaciones pendiente) · acum. ene–nov X 96.586 · M 68.710 · saldo 27.876
];

// Reservas Internacionales BCRA (USD millones) - Actualizado 17/10/2026 (dato al 14/10/2026)
export const reservasData = [
  { date: 'Dic 23', value: 23068 },
  { date: 'Feb 24', value: 26400 },
  { date: 'Abr 24', value: 28700 },
  { date: 'Jun 24', value: 29600 },
  { date: 'Ago 24', value: 26900 },
  { date: 'Oct 24', value: 28100 },
  { date: 'Dic 24', value: 30500 },
  { date: 'Feb 25', value: 28800 },
  { date: 'Abr 25', value: 31200 },
  { date: 'May 25', value: 32450 },
  { date: 'Jul 25', value: 34800 },
  { date: 'Sep 25', value: 37200 },
  { date: 'Nov 25', value: 40100 },
  { date: 'Dic 25', value: 42800 },
  { date: 'Feb 26', value: 46905 },   // Pico histórico
  { date: 'Mar 26', value: 43808 },
  { date: 'Abr 26', value: 44516 },   // 30/04/2026 · BCRA
  { date: 'May 26', value: 48193 },   // 29/05/2026
  { date: 'Jun 26', value: 44870 },   // 30/06/2026
  { date: 'Jul 26', value: 47599 },   // 31/07/2026
  { date: 'Ago 26', value: 48259 },   // 31/08/2026
  { date: 'Sep 26', value: 46092 },   // 30/09/2026 · BCRA API v4 (var. 1)
  { date: 'Oct 26', value: 49723 },   // ← ÚLTIMO (14/10/2026) · BCRA API v4 (var. 1)
];

// Tipo de cambio (ARS/USD) - Actualizado 16/03/2026
// Fuente: Banco Nación + Ámbito + Cronista + Rava Bursátil
export const tcrData = [
  { date: 'Dic 23', oficial: 808, blue: 1050, mep: 985 },
  { date: 'Feb 24', oficial: 852, blue: 1175, mep: 1120 },
  { date: 'Abr 24', oficial: 895, blue: 1080, mep: 1050 },
  { date: 'Jun 24', oficial: 939, blue: 1350, mep: 1290 },
  { date: 'Ago 24', oficial: 983, blue: 1350, mep: 1300 },
  { date: 'Oct 24', oficial: 1027, blue: 1220, mep: 1180 },
  { date: 'Dic 24', oficial: 1071, blue: 1150, mep: 1120 },
  { date: 'Feb 25', oficial: 1088, blue: 1190, mep: 1150 },
  { date: 'Abr 25', oficial: 1100, blue: 1188, mep: 1148 },
  { date: 'May 25', oficial: 1105, blue: 1185, mep: 1142 },
  { date: 'Jul 25', oficial: 1180, blue: 1220, mep: 1195 },
  { date: 'Sep 25', oficial: 1250, blue: 1280, mep: 1260 },
  { date: 'Nov 25', oficial: 1320, blue: 1345, mep: 1330 },
  { date: 'Dic 25', oficial: 1365, blue: 1380, mep: 1370 },
  { date: 'Feb 26', oficial: 1410, blue: 1425, mep: 1418 },
  { date: 'Mar 26', oficial: 1420, blue: 1415, mep: 1424 },
  { date: 'Abr 26', oficial: 1445, blue: 1450, mep: 1448 },
  { date: 'May 26', oficial: 1385, blue: 1395, mep: 1424 },
  { date: 'Sep 26', oficial: 1511, blue: 1540, mep: 1524 }, // 02–07/09/2026 · mayorista / blue / MEP
];

// Inflación IPC
// Fuente: API del INDEC (ipc_nacional, región Nacional), snapshot en data/indec/.
// Se omiten los meses sin dato completo (nunca se rellena).
export const inflacionData: Array<{ date: string; mensual: number; interanual: number; nucleo: number; acumulada?: number; regulados?: number; estacional?: number; bienes?: number; servicios?: number }> = indec.ipc.serie
  .filter((r) => r.mensual != null && r.interanual != null && r.nucleo != null)
  .map((r) => ({
    date: r.date,
    mensual: r.mensual as number,
    interanual: r.interanual as number,
    nucleo: r.nucleo as number,
    ...(r.acumulada != null ? { acumulada: r.acumulada } : {}),
    ...(r.regulados != null ? { regulados: r.regulados } : {}),
    ...(r.estacional != null ? { estacional: r.estacional } : {}),
    ...(r.bienes != null ? { bienes: r.bienes } : {}),
    ...(r.servicios != null ? { servicios: r.servicios } : {}),
  }));

// REM — IPC nivel general, var. % mensual
// Fuente: BCRA REM noviembre 2026 (publicado 04/12; encuesta 26–30/11) + INDEC.
// Sep-26 y oct-26: mediana y percentiles del REM de ese mes (sep-26 y oct-26).
// Pasado: mediana = nowcast de ese mes; bandas colapsadas (el fan de un REM viejo
// no se reescribe). Desde ago-26: percentiles oficiales p10/p25/p75/p90.
export const remData = [
  { period: 'Dic 25', mediana: 2.9, actual: 2.9, r25: 2.9, r75: 2.9, r10: 2.9, r90: 2.9 },
  { period: 'Ene 26', mediana: 2.8, actual: 2.9, r25: 2.8, r75: 2.8, r10: 2.8, r90: 2.8 },
  { period: 'Feb 26', mediana: 2.9, actual: 2.9, r25: 2.9, r75: 2.9, r10: 2.9, r90: 2.9 },
  { period: 'Mar 26', mediana: 3.4, actual: 3.4, r25: 3.4, r75: 3.4, r10: 3.4, r90: 3.4 },
  { period: 'Abr 26', mediana: 2.6, actual: 2.6, r25: 2.6, r75: 2.6, r10: 2.6, r90: 2.6 },
  { period: 'May 26', mediana: 2.3, actual: 2.1, r25: 2.3, r75: 2.3, r10: 2.3, r90: 2.3 },
  { period: 'Jun 26', mediana: 2.1, actual: 1.9, r25: 2.1, r75: 2.1, r10: 2.1, r90: 2.1 },
  { period: 'Jul 26', mediana: 2.0, actual: 2.1, r25: 2.0, r75: 2.0, r10: 2.0, r90: 2.0 },
  { period: 'Ago 26', mediana: 1.7, actual: 1.7, r25: 1.7, r75: 1.8, r10: 1.6, r90: 2.0 },
  { period: 'Sep 26', mediana: 1.9, actual: 1.9, r25: 1.8, r75: 2.0, r10: 1.6, r90: 2.0 }, // REM sep-26 · IPC INDEC 1.9%
  { period: 'Oct 26', mediana: 1.8, actual: 2.2, r25: 1.7, r75: 1.9, r10: 1.7, r90: 2.0 }, // REM oct-26 · IPC INDEC 2.2%
  { period: 'Nov 26', mediana: 1.8, actual: 1.5, r25: 1.8, r75: 1.9, r10: 1.7, r90: 2.0 }, // REM nov-26 · IPC INDEC 1.5% (15/12/2026)
  { period: 'Dic 26', mediana: 1.9, actual: null, r25: 1.8, r75: 2.0, r10: 1.7, r90: 2.2 },
  { period: 'Ene 27', mediana: 1.8, actual: null, r25: 1.7, r75: 1.9, r10: 1.6, r90: 2.1 },
  { period: 'Feb 27', mediana: 1.7, actual: null, r25: 1.6, r75: 1.8, r10: 1.5, r90: 1.9 },
  { period: 'Mar 27', mediana: 1.8, actual: null, r25: 1.7, r75: 2.0, r10: 1.6, r90: 2.4 },
  { period: 'Abr 27', mediana: 1.7, actual: null, r25: 1.6, r75: 1.8, r10: 1.5, r90: 2.1 },
  { period: 'May 27', mediana: 1.6, actual: null, r25: 1.5, r75: 1.7, r10: 1.3, r90: 1.8 },
];
// Inflación Mayorista — IPIM (INDEC) - Interanuales corregidos con datos oficiales INDEC
export const inflacionMayoristaData = [
  { date: 'Dic 23', mensual: 54.0, interanual: 276.4 },     // Pico post-devaluación
  { date: 'Feb 24', mensual: 10.2, interanual: 310.5 },     // Máximo histórico reciente
  { date: 'Abr 24', mensual: 5.4, interanual: 289.4 },
  { date: 'Jun 24', mensual: 2.8, interanual: 245.1 },
  { date: 'Ago 24', mensual: 2.1, interanual: 197.8 },
  { date: 'Oct 24', mensual: 1.5, interanual: 148.2 },
  { date: 'Dic 24', mensual: 1.4, interanual: 67.3 },
  { date: 'Ene 25', mensual: 1.6, interanual: 67.3 },       // Transición
  { date: 'Feb 25', mensual: 1.6, interanual: 42.1 },       // Baja fuerte
  { date: 'Mar 25', mensual: 1.5, interanual: 55.9 },       // Corregido (no 67.3 repetido)
  { date: 'Abr 25', mensual: 2.7, interanual: 30.8 },
  { date: 'May 25', mensual: -0.3, interanual: 26.4 },
  { date: 'Jun 25', mensual: 1.6, interanual: 25.7 },
  { date: 'Jul 25', mensual: 2.8, interanual: 24.3 },
  { date: 'Ago 25', mensual: 3.1, interanual: 22.8 },
  { date: 'Sep 25', mensual: 3.7, interanual: 21.5 },
  { date: 'Oct 25', mensual: 1.1, interanual: 21.0 },
  { date: 'Nov 25', mensual: 1.6, interanual: 20.8 },
  { date: 'Dic 25', mensual: 2.4, interanual: 26.2 },
  { date: 'Ene 26', mensual: 1.7, interanual: 26.4 },
  { date: 'Feb 26', mensual: 1.0, interanual: 25.6 },
  { date: 'Mar 26', mensual: 3.4, interanual: 27.9 },
  { date: 'Abr 26', mensual: 5.2, interanual: 31.0 },       // INDEC Informa · mens. 5,2%
  { date: 'May 26', mensual: 2.5, interanual: 34.5 },
  { date: 'Jun 26', mensual: 1.1, interanual: 33.7 },
  { date: 'Jul 26', mensual: 0.8, interanual: 31.1 },
  { date: 'Ago 26', mensual: 2.1, interanual: 29.8 },       // INDEC 16/09/2026 · acum. ene–ago 19,1%
  { date: 'Sep 26', mensual: 3.2, interanual: 29.2 },       // INDEC SIPM 16/10/2026 · acum. ene–sep 22,8%
  { date: 'Oct 26', mensual: 1.6, interanual: 29.8 },       // INDEC SIPM 17/11/2026 · acum. ene–oct 24,8% · nac. 1,6% · imp. 0,9%
  { date: 'Nov 26', mensual: -0.03, interanual: 27.7 },     // INDEC SIPM 17/12/2026 · cuadro 1: -0,0% («variación negativa cercana a cero»); -0,03 = cuadro 5 (incidencia del nivel general) · acum. ene–nov 24,7% · nac. -0,1% · imp. 0,6%
];
// ============================================================
// Consumo Privado — Serie desestacionalizada (Base I-17 = 100)
// Fuente: Econométrica en base a INDEC
// Etapas: J×C (2017-2019) · Kirchnerismo/Fernández (2019-2023) · Milei (2024-2025)
// Hitos: IV-17 ~100 · IV-19 ~94 · COVID II-20 mín · II-23 recuperación ·
//        II-24 caída · IV-25 nuevo máximo (+14% desde II-24)
// ============================================================
export type EtapaPolitica = 'jxc' | 'fdt' | 'lla';

export const consumoPrivadoData: Array<{
  quarter: string;
  value: number;
  etapa: EtapaPolitica;
}> = [
  { quarter: 'I-17',  value: 100.0, etapa: 'jxc' },
  { quarter: 'II-17', value: 100.4, etapa: 'jxc' },
  { quarter: 'III-17',value: 100.8, etapa: 'jxc' },
  { quarter: 'IV-17', value: 100.2, etapa: 'jxc' },
  { quarter: 'I-18',  value: 100.5, etapa: 'jxc' },
  { quarter: 'II-18', value:  99.6, etapa: 'jxc' },
  { quarter: 'III-18',value:  97.8, etapa: 'jxc' },
  { quarter: 'IV-18', value:  96.4, etapa: 'jxc' },
  { quarter: 'I-19',  value:  95.6, etapa: 'jxc' },
  { quarter: 'II-19', value:  95.0, etapa: 'jxc' },
  { quarter: 'III-19',value:  94.4, etapa: 'jxc' },
  { quarter: 'IV-19', value:  94.0, etapa: 'fdt' },
  { quarter: 'I-20',  value:  90.5, etapa: 'fdt' },
  { quarter: 'II-20', value:  74.8, etapa: 'fdt' },
  { quarter: 'III-20',value:  84.3, etapa: 'fdt' },
  { quarter: 'IV-20', value:  90.1, etapa: 'fdt' },
  { quarter: 'I-21',  value:  92.5, etapa: 'fdt' },
  { quarter: 'II-21', value:  93.8, etapa: 'fdt' },
  { quarter: 'III-21',value:  96.2, etapa: 'fdt' },
  { quarter: 'IV-21', value:  98.4, etapa: 'fdt' },
  { quarter: 'I-22',  value:  99.7, etapa: 'fdt' },
  { quarter: 'II-22', value: 101.2, etapa: 'fdt' },
  { quarter: 'III-22',value: 101.8, etapa: 'fdt' },
  { quarter: 'IV-22', value: 101.5, etapa: 'fdt' },
  { quarter: 'I-23',  value: 101.9, etapa: 'fdt' },
  { quarter: 'II-23', value: 102.6, etapa: 'fdt' },   // Pico kirchnerismo
  { quarter: 'III-23',value: 100.2, etapa: 'fdt' },
  { quarter: 'IV-23', value:  95.8, etapa: 'lla' },
  { quarter: 'I-24',  value:  91.4, etapa: 'lla' },
  { quarter: 'II-24', value:  90.0, etapa: 'lla' },   // Mínimo Milei
  { quarter: 'III-24',value:  92.5, etapa: 'lla' },
  { quarter: 'IV-24', value:  95.6, etapa: 'lla' },
  { quarter: 'I-25',  value:  98.4, etapa: 'lla' },
  { quarter: 'II-25', value: 100.8, etapa: 'lla' },
  { quarter: 'III-25',value: 102.5, etapa: 'lla' },
  { quarter: 'IV-25', value: 102.6, etapa: 'lla' },
  { quarter: 'I-26',  value: 103.4, etapa: 'lla' },   // INDEC Q1-26
  { quarter: 'II-26', value: 100.8, etapa: 'lla' },  // INDEC 16/12/2026 (revisado): −2,5% trim. desest. (103.4×0,9745)
  { quarter: 'III-26', value: 101.6, etapa: 'lla' }, // INDEC 16/12/2026: +0,9% trim. desest. (100.8×1,0086)
];

// ============================================================
// PBI — Serie desestacionalizada (Base I-17 = 100)
// Fuente: Econométrica en base a INDEC
// Hitos: IV-17 ~104 · IV-19 ~98 · COVID II-20 mín · II-22 ~104 (pico azul) ·
//        IV-23 · II-24 ~95 (mín Milei) · I-26 103.1 · II-26 102.5 (−0,6% s.e., +7,9% vs II-24)
// ============================================================
export const pbiDesestacionalizadoData: Array<{
  quarter: string;
  value: number;
  etapa: EtapaPolitica;
}> = [
  { quarter: 'I-17',  value: 100.0, etapa: 'jxc' },
  { quarter: 'II-17', value: 101.2, etapa: 'jxc' },
  { quarter: 'III-17',value: 102.5, etapa: 'jxc' },
  { quarter: 'IV-17', value: 103.8, etapa: 'jxc' },
  { quarter: 'I-18',  value: 104.1, etapa: 'jxc' },
  { quarter: 'II-18', value: 102.0, etapa: 'jxc' },
  { quarter: 'III-18',value: 100.4, etapa: 'jxc' },
  { quarter: 'IV-18', value:  99.0, etapa: 'jxc' },
  { quarter: 'I-19',  value:  99.4, etapa: 'jxc' },
  { quarter: 'II-19', value:  99.0, etapa: 'jxc' },
  { quarter: 'III-19',value:  98.5, etapa: 'jxc' },
  { quarter: 'IV-19', value:  98.0, etapa: 'fdt' },
  { quarter: 'I-20',  value:  93.5, etapa: 'fdt' },
  { quarter: 'II-20', value:  79.8, etapa: 'fdt' },
  { quarter: 'III-20',value:  88.6, etapa: 'fdt' },
  { quarter: 'IV-20', value:  93.2, etapa: 'fdt' },
  { quarter: 'I-21',  value:  95.8, etapa: 'fdt' },
  { quarter: 'II-21', value:  98.5, etapa: 'fdt' },
  { quarter: 'III-21',value: 100.4, etapa: 'fdt' },
  { quarter: 'IV-21', value: 102.1, etapa: 'fdt' },
  { quarter: 'I-22',  value: 103.0, etapa: 'fdt' },
  { quarter: 'II-22', value: 104.0, etapa: 'fdt' },   // Pico azul
  { quarter: 'III-22',value: 103.7, etapa: 'fdt' },
  { quarter: 'IV-22', value: 102.8, etapa: 'fdt' },
  { quarter: 'I-23',  value: 100.2, etapa: 'fdt' },
  { quarter: 'II-23', value: 100.8, etapa: 'fdt' },
  { quarter: 'III-23',value:  99.6, etapa: 'fdt' },
  { quarter: 'IV-23', value:  98.0, etapa: 'lla' },
  { quarter: 'I-24',  value:  96.0, etapa: 'lla' },
  { quarter: 'II-24', value:  95.0, etapa: 'lla' },   // Mínimo Milei
  { quarter: 'III-24',value:  96.4, etapa: 'lla' },
  { quarter: 'IV-24', value:  98.1, etapa: 'lla' },
  { quarter: 'I-25',  value:  99.5, etapa: 'lla' },
  { quarter: 'II-25', value: 100.6, etapa: 'lla' },
  { quarter: 'III-25',value: 101.5, etapa: 'lla' },
  { quarter: 'IV-25', value: 102.4, etapa: 'lla' },
  { quarter: 'I-26',  value: 103.1, etapa: 'lla' },   // INDEC Q1-26: +0,7% trim. desest.
  { quarter: 'II-26', value: 102.1, etapa: 'lla' },  // INDEC 16/12/2026 (revisado): −1,0% trim. desest. · +1,9% i.a. (103.1×0,9905)
  { quarter: 'III-26', value: 100.5, etapa: 'lla' }, // INDEC 16/12/2026: −1,6% trim. desest. · −1,3% i.a. (102.1×0,9844)
];

// ============================================================
// Pobreza en Argentina — % de la población (semestral)
// Fuente: Econométrica en base a INDEC (EPH)
// Hitos: 32,2% (II-16) · 25,7% (I-17, mín J×C) · 35,5% (II-19) ·
//        ~41,7% (2021-2023) · 52,9% (II-24, pico) · 28,2% (II-25, mín 7 años)
// ============================================================
const etapaDe = (anio: number): EtapaPolitica => (anio <= 2019 ? 'jxc' : anio <= 2023 ? 'fdt' : 'lla');
// Fuente: API del INDEC (pobreza_eph, 31 aglomerados urbanos), snapshot en data/indec/.
export const pobrezaData: Array<{
  period: string;
  value: number;
  etapa: EtapaPolitica;
  indigencia?: number;
  hogares?: number;
  observaciones?: string;
}> = indec.pobreza.serie
  .filter((r) => r.personas != null)
  .map((r) => ({
    period: r.period,
    value: r.personas as number,
    etapa: etapaDe(Number(r.periodo.slice(0, 4))),
    ...(r.indigenciaPersonas != null ? { indigencia: r.indigenciaPersonas } : {}),
    ...(r.hogares != null ? { hogares: r.hogares } : {}),
    ...(r.observaciones ? { observaciones: r.observaciones } : {}),
  }));

// ============================================================
// Exportaciones de Argentina — USD miles de millones (anual)
// Fuente: Econométrica en base a INDEC
// Hitos: 2019: 65 · 2022: 88 · 2024: 67 · 2025: 87 · 2026e: 100 (+15%)
// 2026: récord histórico, primera vez por encima de USD 100 MM
// ============================================================
export const exportacionesData: Array<{
  year: number;
  value: number;
  isEstimate?: boolean;
}> = [
  { year: 2016, value: 57.7 },
  { year: 2017, value: 58.4 },
  { year: 2018, value: 61.6 },
  { year: 2019, value: 65.1 },
  { year: 2020, value: 54.9 },
  { year: 2021, value: 77.9 },
  { year: 2022, value: 88.4 },
  { year: 2023, value: 66.8 },
  { year: 2024, value: 67.0 },
  { year: 2025, value: 87.0 },
  { year: 2026, value: 100.0, isEstimate: true },   // Proyección Abeceb/INDEC: primer año > USD 100 MM
];

// ============================================================
// Salario Real — Base Nov-23 = 100
// Fuente: INDEC SIPA + EIL · 4 series desde Nov-23 a Feb-26
// ============================================================
export const salarioRealData: Array<{
  date: string;
  privadoNoReg: number;       // Privado no Registrado (EIL)
  privadoRegSipa: number;     // Privado Registrado (SIPA)
  privadoRegEil: number;      // Privado Registrado (EIL)
  publico: number;            // Sector Público (EIL)
}> = [
  { date: 'Nov 23', privadoNoReg: 100.0, privadoRegSipa: 100.0, privadoRegEil: 100.0, publico: 100.0 },
  { date: 'Dic 23', privadoNoReg:  92.5, privadoRegSipa:  93.2, privadoRegEil:  93.5, publico:  91.8 },
  { date: 'Ene 24', privadoNoReg:  88.7, privadoRegSipa:  90.1, privadoRegEil:  90.4, publico:  86.9 },
  { date: 'Feb 24', privadoNoReg:  90.4, privadoRegSipa:  91.6, privadoRegEil:  91.5, publico:  85.4 },
  { date: 'Mar 24', privadoNoReg:  93.1, privadoRegSipa:  93.8, privadoRegEil:  93.4, publico:  84.8 },
  { date: 'Abr 24', privadoNoReg:  96.2, privadoRegSipa:  95.5, privadoRegEil:  95.1, publico:  83.9 },
  { date: 'May 24', privadoNoReg:  98.7, privadoRegSipa:  96.9, privadoRegEil:  96.2, publico:  83.4 },
  { date: 'Jun 24', privadoNoReg: 101.5, privadoRegSipa:  98.0, privadoRegEil:  97.0, publico:  83.1 },
  { date: 'Jul 24', privadoNoReg: 103.8, privadoRegSipa:  98.8, privadoRegEil:  97.6, publico:  82.5 },
  { date: 'Ago 24', privadoNoReg: 106.4, privadoRegSipa:  99.7, privadoRegEil:  98.3, publico:  82.2 },
  { date: 'Sep 24', privadoNoReg: 108.9, privadoRegSipa: 100.5, privadoRegEil:  99.0, publico:  82.0 },
  { date: 'Oct 24', privadoNoReg: 111.2, privadoRegSipa: 101.4, privadoRegEil:  99.8, publico:  81.7 },
  { date: 'Nov 24', privadoNoReg: 113.5, privadoRegSipa: 102.5, privadoRegEil: 100.6, publico:  81.4 },
  { date: 'Dic 24', privadoNoReg: 115.7, privadoRegSipa: 103.6, privadoRegEil: 101.5, publico:  81.0 },
  { date: 'Ene 25', privadoNoReg: 117.3, privadoRegSipa: 104.5, privadoRegEil: 102.4, publico:  80.8 },
  { date: 'Feb 25', privadoNoReg: 118.9, privadoRegSipa: 105.4, privadoRegEil: 103.2, publico:  80.7 },
  { date: 'Mar 25', privadoNoReg: 120.2, privadoRegSipa: 106.2, privadoRegEil: 104.0, publico:  80.6 },
  { date: 'Abr 25', privadoNoReg: 121.4, privadoRegSipa: 106.9, privadoRegEil: 104.7, publico:  80.5 },
  { date: 'May 25', privadoNoReg: 122.3, privadoRegSipa: 107.5, privadoRegEil: 105.3, publico:  80.4 },
  { date: 'Jun 25', privadoNoReg: 123.0, privadoRegSipa: 108.0, privadoRegEil: 105.8, publico:  80.5 },
  { date: 'Jul 25', privadoNoReg: 123.6, privadoRegSipa: 108.4, privadoRegEil: 106.3, publico:  80.6 },
  { date: 'Ago 25', privadoNoReg: 124.0, privadoRegSipa: 108.8, privadoRegEil: 106.7, publico:  80.7 },
  { date: 'Sep 25', privadoNoReg: 124.3, privadoRegSipa: 109.1, privadoRegEil: 107.1, publico:  81.0 },
  { date: 'Oct 25', privadoNoReg: 124.6, privadoRegSipa: 109.4, privadoRegEil: 107.4, publico:  81.4 },
  { date: 'Nov 25', privadoNoReg: 124.8, privadoRegSipa: 109.7, privadoRegEil: 107.7, publico:  82.0 },
  { date: 'Dic 25', privadoNoReg: 124.9, privadoRegSipa: 109.9, privadoRegEil: 107.9, publico:  82.6 },
  { date: 'Ene 26', privadoNoReg: 125.0, privadoRegSipa: 110.0, privadoRegEil: 108.0, publico:  83.4 },
  { date: 'Feb 26', privadoNoReg: 125.0, privadoRegSipa: 110.0, privadoRegEil: 108.0, publico:  84.5 },
];

// ============================================================
// Deuda Pública Total — % del PIB (mensual)
// Notas: media móvil 12m · estimación PIB Sec. Pol. Económica · TC fin de mes
// Fuente: Min. Economía / Sec. de Finanzas
// ============================================================
export const deudaPibData: Array<{
  date: string;
  value: number;
}> = [
  { date: 'Nov 23', value:  88.4 },
  { date: 'Dic 23', value: 156.6 },   // Pico transición / ajuste TC
  { date: 'Ene 24', value: 152.1 },
  { date: 'Feb 24', value: 145.8 },
  { date: 'Mar 24', value: 138.4 },
  { date: 'Abr 24', value: 132.0 },
  { date: 'May 24', value: 126.9 },
  { date: 'Jun 24', value: 122.3 },
  { date: 'Jul 24', value: 117.5 },
  { date: 'Ago 24', value: 113.0 },
  { date: 'Sep 24', value: 108.6 },
  { date: 'Oct 24', value: 104.5 },
  { date: 'Nov 24', value: 100.7 },
  { date: 'Dic 24', value:  97.2 },
  { date: 'Ene 25', value:  94.0 },
  { date: 'Feb 25', value:  91.0 },
  { date: 'Mar 25', value:  88.4 },
  { date: 'Abr 25', value:  86.0 },
  { date: 'May 25', value:  83.8 },
  { date: 'Jun 25', value:  81.9 },
  { date: 'Jul 25', value:  80.2 },
  { date: 'Ago 25', value:  78.7 },
  { date: 'Sep 25', value:  77.4 },
  { date: 'Oct 25', value:  76.3 },
  { date: 'Nov 25', value:  75.4 },
  { date: 'Dic 25', value:  74.6 },
  { date: 'Ene 26', value:  74.0 },
  { date: 'Feb 26', value:  73.5 },
  { date: 'Mar 26', value:  73.1 },
  { date: 'Abr 26', value:  73.8 },   // Sube levemente por TC y emisión LECAP
];

// ============================================================
// Deuda Pública Consolidada — Tesoro + BCRA (USD MM, fin de período)
// Fuente: Min. Economía + BCRA · *incluye deuda no contabilizada
// luego cancelada por Bopreal (15)
// ============================================================
export const deudaConsolidadaData: Array<{
  period: string;
  tesoro: number;
  bcra: number;
  total: number;
  highlight?: 'fdt-end' | 'lla-end';
  note?: string;
}> = [
  { period: 'Nov 19', tesoro: 313, bcra:  35, total: 349 },                          // Inicio Fernández
  { period: 'Dic 20', tesoro: 339, bcra:  47, total: 386 },
  { period: 'Dic 21', tesoro: 367, bcra:  62, total: 429 },
  { period: 'Dic 22', tesoro: 397, bcra:  82, total: 479 },
  { period: 'Nov 23', tesoro: 426, bcra: 100, total: 525, highlight: 'fdt-end',
    note: 'Fin Alberto Fernández · +177 vs Nov-19 (+44/año)' },
  { period: 'Dic 23', tesoro: 460, bcra:  92, total: 552 },
  { period: 'Jun 24', tesoro: 478, bcra:  60, total: 538 },
  { period: 'Dic 24', tesoro: 489, bcra:  41, total: 530 },
  { period: 'Jun 25', tesoro: 488, bcra:  35, total: 523 },
  { period: 'Mar 26', tesoro: 484, bcra:  31, total: 515, highlight: 'lla-end',
    note: 'Milei · -10 vs Nov-23 (Tesoro absorbe Leliqs · apreciación peso)' },
];

// Hito histórico para el cuadro auxiliar del gráfico de deuda consolidada
export const deudaConsolidadaHistoricos = {
  dic2001: 144,    // Default 2001
  nov2023: 525,    // Fin Fernández
  varTotal: 381,   // 525 - 144
};

// ============================================================
// Inflación Argentina 1990-2026 — Var. % interanual (anual)
// Fuente: Econométrica en base a INDEC (salvo 2007-2015 Bevaqua/CABA)
// Hitos: Mar-91 287,3% (hiperinflación menemista) · 33 años después
//        Abr-24 289,4% (pico reciente) · Mar-26 33,1% (descenso)
// ============================================================
export const inflacionLargoPlazoData: Array<{
  year: string;
  value: number;
  highlight?: 'pico-1991' | 'pico-2024' | 'actual';
}> = [
  { year: '1990', value: 1343.9 },
  { year: 'Mar-91', value: 287.3, highlight: 'pico-1991' },
  { year: '1991', value:  84.0 },
  { year: '1992', value:  17.5 },
  { year: '1993', value:  10.6 },
  { year: '1994', value:   4.2 },
  { year: '1995', value:   3.4 },
  { year: '1996', value:   0.2 },
  { year: '1997', value:   0.5 },
  { year: '1998', value:   0.9 },
  { year: '1999', value:  -1.2 },
  { year: '2000', value:  -0.9 },
  { year: '2001', value:  -1.1 },
  { year: '2002', value:  25.9 },
  { year: '2003', value:  13.4 },
  { year: '2004', value:   4.4 },
  { year: '2005', value:   9.6 },
  { year: '2006', value:  10.9 },
  { year: '2007', value:  25.7 },
  { year: '2008', value:  23.0 },
  { year: '2009', value:  14.8 },
  { year: '2010', value:  26.4 },
  { year: '2011', value:  22.8 },
  { year: '2012', value:  25.6 },
  { year: '2013', value:  28.4 },
  { year: '2014', value:  38.5 },
  { year: '2015', value:  26.9 },
  { year: '2016', value:  41.0 },
  { year: '2017', value:  24.8 },
  { year: '2018', value:  47.6 },
  { year: '2019', value:  53.8 },
  { year: '2020', value:  36.1 },
  { year: '2021', value:  50.9 },
  { year: '2022', value:  94.8 },
  { year: '2023', value: 211.4 },
  { year: 'Abr-24', value: 289.4, highlight: 'pico-2024' },
  { year: '2024', value: 117.8 },
  { year: '2025', value:  31.5 },
  { year: 'Mayo-26', value:  33.2 },
  { year: 'Jul-26',  value:  33.8 },
  { year: 'Ago-26',  value:  33.5, highlight: 'actual' },

];

// ============================================================
// EMAE largo plazo — Serie desestacionalizada (puntos clave 2017-2026)
// Fuente: API del INDEC, informe técnico de octubre de 2026 (publicado el 21/12/2026).
// Hitos: nov-17 J×C ~152 · COVID 2020 ~137 · jun-22 pico azul ~152 ·
//        dic-23 punto partida Milei · Oct-26 desest. 152,2 (INDEC)
// ============================================================
// Fuente: API del INDEC (EMAE serie desestacionalizada), mismos cortes que antes; se omite el corte sin dato.
const emaeLargoPlazoCortes: Array<[string, EtapaPolitica]> = [
  ['Ene 17', 'jxc'],
  ['Jul 17', 'jxc'],
  ['Nov 17', 'jxc'],
  ['May 18', 'jxc'],
  ['Nov 18', 'jxc'],
  ['May 19', 'jxc'],
  ['Nov 19', 'jxc'],
  ['Mar 20', 'fdt'],
  ['Jun 20', 'fdt'],
  ['Sep 20', 'fdt'],
  ['Dic 20', 'fdt'],
  ['Jun 21', 'fdt'],
  ['Dic 21', 'fdt'],
  ['Jun 22', 'fdt'],
  ['Dic 22', 'fdt'],
  ['Jun 23', 'fdt'],
  ['Dic 23', 'lla'],
  ['Jun 24', 'lla'],
  ['Dic 24', 'lla'],
  ['Jun 25', 'lla'],
  ['Dic 25', 'lla'],
  ['Mar 26', 'lla'],
  ['Abr 26', 'lla'],
  ['May 26', 'lla'],
  ['Jun 26', 'lla'],
  ['Jul 26', 'lla'],
  ['Ago 26', 'lla'],
  ['Sep 26', 'lla'],
  ['Oct 26', 'lla'],
];
const emaeDesestPorFecha = new Map(indec.emae.serie.map((r) => [r.date, r.desest]));
export const emaeLargoPlazoData: Array<{
  date: string;
  value: number;
  etapa: EtapaPolitica;
  isEstimate?: boolean;
}> = emaeLargoPlazoCortes.flatMap(([date, etapa]) => {
  const v = emaeDesestPorFecha.get(date);
  return v == null ? [] : [{ date, value: v, etapa }];
});

// ============================================================
// Riesgo País — EMBI+ Argentina (puntos básicos, mensual)
// Fuente: JP Morgan / Ámbito / Rava
// Hito: en feb-26 JP Morgan retiró a Argentina del EMBI+ (criterios estrictos)
// y la reclasificó en el EMBIGD (Global Diversified, criterios más laxos).
// La serie hasta ene-26 corresponde a EMBI+, y desde feb-26 al EMBIGD.
// ============================================================
export const riesgoPaisData: Array<{
  date: string;
  value: number;
  highlight?: 'pico' | 'minimo' | 'actual';
  note?: string;
}> = [
  { date: 'Dic 23', value: 1907, highlight: 'pico', note: 'Asunción Milei' },
  { date: 'Mar 24', value: 1620 },
  { date: 'Jun 24', value: 1450 },
  { date: 'Sep 24', value: 1240 },
  { date: 'Dic 24', value: 635 },
  { date: 'Mar 25', value: 745 },
  { date: 'Jun 25', value: 690 },
  { date: 'Sep 25', value: 580 },
  { date: 'Dic 25', value: 540, highlight: 'minimo', note: 'Mínimo del ciclo' },
  { date: 'Ene 26', value: 565 },
  { date: 'Feb 26', value: 590, note: 'JP Morgan: EMBI+ → EMBIGD' },
  { date: 'Mar 26', value: 550 },
  { date: 'Abr 26', value: 557 },
  { date: 'May 26', value: 490 },
  { date: 'Jun 26', value: 470, note: 'Mínimo reciente EMBIGD' },
  { date: 'Sep 26', value: 490, note: 'JP Morgan EMBIGD · 07/09/2026' },
  { date: 'Nov 26', value: 855, highlight: 'actual', note: 'EMBIGD · cierre 16/11/2026 · ArgentinaDatos' },
];

// Última actualización
export const lastUpdate = new Date().toLocaleDateString('es-AR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
