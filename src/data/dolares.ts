/** Dólares: stock (reservas) y flujo (MULC). ITCRM BCRA. CC INDEC. */

export const ACTUALIZADO_AL = '2026-09-17';

export const RESERVAS_NETAS_METODO = {
  titulo: 'Reservas netas — proxy, no serie oficial diaria',
  texto:
    'El BCRA publica reservas brutas diarias (API var 1). No publica en la API la resta FMI (swaps, DEG, encajes en ME, oro a valor de programa, depósitos de entidades). MacroLibre no inventa esa resta día a día. Última referencia de mercado sobre datos BCRA: reservas netas ~USD 420 M a fin de agosto 2026 (Criteria, gráfico 15 del IMM ago-26). Swap China ~USD 19.000 M renovado en agosto; no se resta acá porque ya está fuera de esa definición neta.',
  snapshotUsdM: 420,
  snapshotAsOf: '2026-08-31',
  snapshotSource: 'Criteria en base a Informe Monetario BCRA ago-26',
};

export const CUENTA_CORRIENTE = {
  period: '3T 26',
  released: '2026-12-22',
  usdM: 790,
  bienes: 8455,
  servicios: -2979,
  ingresoPrimario: -5414,
  ingresoSecundario: 728,
  source: 'INDEC, Balanza de pagos 3T 2026 (22/12/2026)',
  note: 'En el 3T 2026 la cuenta corriente tuvo un superávit de USD 790 M: los saldos positivos de bienes (+USD 8.455 M) y del ingreso secundario (+USD 728 M) superaron los saldos negativos del ingreso primario (−USD 5.414 M) y de servicios (−USD 2.979 M). En el 3T 2025 había sido un déficit de USD 2.100 M.',
};

/** ICA mensual — mismo corte que tradeData. cc = cuenta corriente INDEC (balanza de pagos 3T 2026). */
export const COMERCIAL_VS_CC = [
  { period: 'Q1 25', comercial: 1060, cc: -5158 as number | null, label: 'Q1 25' },
  { period: 'Q1 26', comercial: 5567, cc: -2411, label: 'Q1 26' }, // Q1 26 revisado por INDEC (antes −1.651 en la publicación de jun-26)
  { period: 'Q2 26', comercial: 8398, cc: 2230, label: 'Q2 26' }, // Q2 26 revisado (antes +2.214)
  { period: 'Q3 26', comercial: 7209, cc: 790, label: 'Q3 26' },
];

export const SERVICIOS_Q1 = [
  { rubro: 'Bienes (FOB)', usdM: 8455, note: 'X 27.773 − M 19.318' },
  { rubro: 'Servicios', usdM: -2979, note: 'X 4.895 − M 7.874' },
  { rubro: 'Ingreso primario', usdM: -5414, note: 'intereses, utilidades' },
  { rubro: 'Ingreso secundario', usdM: 728, note: 'transferencias netas' },
  { rubro: 'Cuenta corriente', usdM: 790, note: 'suma' },
];

/** ITCRM mes (último obs del mes). Base 17/12/2015=100. BCRA itcrm.txt */
/** Diciembre 2026: último dato disponible al 28/12/2026. */
export const ITCRM_MES: { mes: string; valor: number }[] = [
  { mes: 'Dic 24', valor: 79.15 },
  { mes: 'Ene 25', valor: 80.9 },
  { mes: 'Feb 25', valor: 80.39 },
  { mes: 'Mar 25', valor: 79.63 },
  { mes: 'Abr 25', valor: 85.84 },
  { mes: 'May 25', valor: 86.08 },
  { mes: 'Jun 25', valor: 88.49 },
  { mes: 'Jul 25', valor: 97.74 },
  { mes: 'Ago 25', valor: 95.62 },
  { mes: 'Sep 25', valor: 96.72 },
  { mes: 'Oct 25', valor: 97.99 },
  { mes: 'Nov 25', valor: 96.49 },
  { mes: 'Dic 25', valor: 94.3 },
  { mes: 'Ene 26', valor: 92.99 },
  { mes: 'Feb 26', valor: 89.12 },
  { mes: 'Mar 26', valor: 84.17 },
  { mes: 'Abr 26', valor: 84.74 },
  { mes: 'May 26', valor: 83.98 },
  { mes: 'Jun 26', valor: 85.69 },
  { mes: 'Jul 26', valor: 85.31 },
  { mes: 'Ago 26', valor: 85.32 },
  { mes: 'Sep 26', valor: 83.45 },
  { mes: 'Oct 26', valor: 81.12 },
  { mes: 'Nov 26', valor: 82.48 },
  { mes: 'Dic 26', valor: 81.53 },
];

export const ITCRM_REFS = {
  avg2017: 88.05,
  avg2019: 121.22,
  last: 81.5255,
  lastAsOf: '2026-12-28',
  source: 'BCRA ITCRM (base 17/12/2015=100)',
};

export const MULC_MENSUAL_2026: { mes: string; usdM: number; note?: string }[] = [
  { mes: 'Jun 26', usdM: 1418, note: 'Informe Monetario BCRA' },
  { mes: 'Jul 26', usdM: 2162, note: 'prensa en base a MULC' },
  { mes: 'Ago 26', usdM: 768, note: 'BCRA / IMM ~USD 770 M' },
  { mes: 'Sep 26', usdM: 474, note: 'Informe Monetario BCRA septiembre 2026' },
  { mes: 'Oct 26', usdM: 1396, note: 'Informe Monetario BCRA octubre 2026' },
  { mes: 'Nov 26', usdM: 518, note: 'Informe Monetario BCRA noviembre 2026' },
];
