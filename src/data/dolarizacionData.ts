// Dolarización de Portafolios — Argentina 2016-2026
// Fuente: BCRA API de estadísticas v4.0, última observación de cada mes completo.
// Depósitos de los sectores público y privado no financieros: en USD (var 107), en pesos (var 91).
// Tipo de cambio mayorista de referencia: BCRA var 5, misma fecha.
// Blue venta: ArgentinaDatos https://api.argentinadatos.com/v1/cotizaciones/dolares/blue
// Última cotización disponible al día de cierre de los depósitos de cada mes.
// IPC interanual: INDEC, Nivel General Nacional. No hay IPC nacional interanual antes de diciembre de 2017.
// Metodología: (Dep.USD × TC) / (Dep.USD × TC + Dep.ARS) × 100

export interface DolarizacionPoint {
  fecha: string;         // "YYYY-MM"
  dolarOf: number;       // % dolarización a TC oficial
  dolarBlue: number;     // % dolarización a TC blue (con brecha)
  depUsd: number;        // Depósitos en USD (millones de dólares)
  ipc: number | null;    // IPC interanual INDEC (%)
}

export interface DolarizacionSummary {
  actual: number;
  maximo: number;
  maximoFecha: string;
  minimo: number;
  minimoFecha: string;
  hace12meses: number;
  variacion12m: number;
  depUsdActual: number;
  fechaActualizacion: string;
}

export const dolarizacionData: DolarizacionPoint[] = [
  { fecha: "2016-10", dolarOf: 22.92, dolarBlue: 23.87, depUsd: 25715, ipc: null },
  { fecha: "2016-11", dolarOf: 21.37, dolarBlue: 21.54, depUsd: 23895, ipc: null },
  { fecha: "2016-12", dolarOf: 20.6, dolarBlue: 21.77, depUsd: 24607, ipc: null },
  { fecha: "2017-01", dolarOf: 24.94, dolarBlue: 26.2, depUsd: 31225, ipc: null },
  { fecha: "2017-02", dolarOf: 24.26, dolarBlue: 24.9, depUsd: 31793, ipc: null },
  { fecha: "2017-03", dolarOf: 26.06, dolarBlue: 26.82, depUsd: 34644, ipc: null },
  { fecha: "2017-04", dolarOf: 22.38, dolarBlue: 23.02, depUsd: 28677, ipc: null },
  { fecha: "2017-05", dolarOf: 22.22, dolarBlue: 22.07, depUsd: 27060, ipc: null },
  { fecha: "2017-06", dolarOf: 21.21, dolarBlue: 21.61, depUsd: 26052, ipc: null },
  { fecha: "2017-07", dolarOf: 24.43, dolarBlue: 24.77, depUsd: 29219, ipc: null },
  { fecha: "2017-08", dolarOf: 25.18, dolarBlue: 25.86, depUsd: 31200, ipc: null },
  { fecha: "2017-09", dolarOf: 24.44, dolarBlue: 25.16, depUsd: 30236, ipc: null },
  { fecha: "2017-10", dolarOf: 23.57, dolarBlue: 23.91, depUsd: 28653, ipc: null },
  { fecha: "2017-11", dolarOf: 24.07, dolarBlue: 24.72, depUsd: 30682, ipc: null },
  { fecha: "2017-12", dolarOf: 23.77, dolarBlue: 23.99, depUsd: 30388, ipc: 24.8 },
  { fecha: "2018-01", dolarOf: 25.64, dolarBlue: 25.97, depUsd: 33352, ipc: 25.0 },
  { fecha: "2018-02", dolarOf: 22.37, dolarBlue: 22.27, depUsd: 29554, ipc: 25.4 },
  { fecha: "2018-03", dolarOf: 22.53, dolarBlue: 23.27, depUsd: 29856, ipc: 25.4 },
  { fecha: "2018-04", dolarOf: 23.02, dolarBlue: 23.28, depUsd: 30399, ipc: 25.5 },
  { fecha: "2018-05", dolarOf: 25.69, dolarBlue: 26.49, depUsd: 29680, ipc: 26.3 },
  { fecha: "2018-06", dolarOf: 28.42, dolarBlue: 28.52, depUsd: 30883, ipc: 29.5 },
  { fecha: "2018-07", dolarOf: 26.61, dolarBlue: 27.77, depUsd: 30749, ipc: 31.2 },
  { fecha: "2018-08", dolarOf: 32.54, dolarBlue: 33.64, depUsd: 31818, ipc: 34.4 },
  { fecha: "2018-09", dolarOf: 33.53, dolarBlue: 33.58, depUsd: 30616, ipc: 40.5 },
  { fecha: "2018-10", dolarOf: 29.99, dolarBlue: 30.45, depUsd: 30651, ipc: 45.9 },
  { fecha: "2018-11", dolarOf: 30.67, dolarBlue: 31.21, depUsd: 31718, ipc: 48.5 },
  { fecha: "2018-12", dolarOf: 31.33, dolarBlue: 32.56, depUsd: 33101, ipc: 47.6 },
  { fecha: "2019-01", dolarOf: 30.32, dolarBlue: 30.87, depUsd: 32870, ipc: 49.3 },
  { fecha: "2019-02", dolarOf: 31.57, dolarBlue: 31.57, depUsd: 33020, ipc: 51.3 },
  { fecha: "2019-03", dolarOf: 35.22, dolarBlue: 35.56, depUsd: 34933, ipc: 54.7 },
  { fecha: "2019-04", dolarOf: 35.07, dolarBlue: 36.08, depUsd: 34462, ipc: 55.8 },
  { fecha: "2019-05", dolarOf: 35.71, dolarBlue: 36.28, depUsd: 35324, ipc: 57.3 },
  { fecha: "2019-06", dolarOf: 33.02, dolarBlue: 33.82, depUsd: 34174, ipc: 55.8 },
  { fecha: "2019-07", dolarOf: 33.71, dolarBlue: 34.28, depUsd: 35089, ipc: 54.4 },
  { fecha: "2019-08", dolarOf: 36.29, dolarBlue: 37.42, depUsd: 29488, ipc: 54.5 },
  { fecha: "2019-09", dolarOf: 31.12, dolarBlue: 32.38, depUsd: 23807, ipc: 53.5 },
  { fecha: "2019-10", dolarOf: 30.04, dolarBlue: 32.83, depUsd: 21459, ipc: 50.5 },
  { fecha: "2019-11", dolarOf: 28.32, dolarBlue: 31.6, depUsd: 20787, ipc: 52.1 },
  { fecha: "2019-12", dolarOf: 27.97, dolarBlue: 33.58, depUsd: 21885, ipc: 53.8 },
  { fecha: "2020-01", dolarOf: 25.81, dolarBlue: 31.02, depUsd: 21290, ipc: 52.9 },
  { fecha: "2020-02", dolarOf: 25.38, dolarBlue: 29.9, depUsd: 21044, ipc: 50.3 },
  { fecha: "2020-03", dolarOf: 24.12, dolarBlue: 29.28, depUsd: 20611, ipc: 48.4 },
  { fecha: "2020-04", dolarOf: 23.33, dolarBlue: 35.33, depUsd: 20219, ipc: 45.6 },
  { fecha: "2020-05", dolarOf: 21.4, dolarBlue: 33.18, depUsd: 19242, ipc: 43.4 },
  { fecha: "2020-06", dolarOf: 20.54, dolarBlue: 31.62, depUsd: 19123, ipc: 42.8 },
  { fecha: "2020-07", dolarOf: 20.45, dolarBlue: 32.59, depUsd: 19296, ipc: 42.4 },
  { fecha: "2020-08", dolarOf: 20.69, dolarBlue: 32.35, depUsd: 19445, ipc: 40.7 },
  { fecha: "2020-09", dolarOf: 19.6, dolarBlue: 31.85, depUsd: 18401, ipc: 36.6 },
  { fecha: "2020-10", dolarOf: 18.62, dolarBlue: 33.05, depUsd: 16995, ipc: 37.2 },
  { fecha: "2020-11", dolarOf: 19.02, dolarBlue: 30.93, depUsd: 16991, ipc: 35.8 },
  { fecha: "2020-12", dolarOf: 19.95, dolarBlue: 32.96, depUsd: 18708, ipc: 36.1 },
  { fecha: "2021-01", dolarOf: 19.83, dolarBlue: 30.25, depUsd: 18354, ipc: 38.5 },
  { fecha: "2021-02", dolarOf: 19.84, dolarBlue: 28.55, depUsd: 18352, ipc: 40.7 },
  { fecha: "2021-03", dolarOf: 19.6, dolarBlue: 27.2, depUsd: 18513, ipc: 42.6 },
  { fecha: "2021-04", dolarOf: 19.27, dolarBlue: 27.68, depUsd: 18594, ipc: 46.3 },
  { fecha: "2021-05", dolarOf: 19.17, dolarBlue: 28.23, depUsd: 18817, ipc: 48.8 },
  { fecha: "2021-06", dolarOf: 18.65, dolarBlue: 28.69, depUsd: 18821, ipc: 50.2 },
  { fecha: "2021-07", dolarOf: 18.58, dolarBlue: 29.82, depUsd: 18958, ipc: 51.8 },
  { fecha: "2021-08", dolarOf: 18.3, dolarBlue: 29.43, depUsd: 19044, ipc: 51.4 },
  { fecha: "2021-09", dolarOf: 17.94, dolarBlue: 29.16, depUsd: 19147, ipc: 52.5 },
  { fecha: "2021-10", dolarOf: 17.26, dolarBlue: 29.29, depUsd: 18945, ipc: 52.1 },
  { fecha: "2021-11", dolarOf: 16.35, dolarBlue: 28.13, depUsd: 18186, ipc: 51.2 },
  { fecha: "2021-12", dolarOf: 16.05, dolarBlue: 27.91, depUsd: 18912, ipc: 50.9 },
  { fecha: "2022-01", dolarOf: 16.05, dolarBlue: 27.94, depUsd: 18549, ipc: 50.7 },
  { fecha: "2022-02", dolarOf: 15.79, dolarBlue: 26.92, depUsd: 18345, ipc: 52.3 },
  { fecha: "2022-03", dolarOf: 15.82, dolarBlue: 25.3, depUsd: 18373, ipc: 55.1 },
  { fecha: "2022-04", dolarOf: 15.65, dolarBlue: 24.35, depUsd: 18454, ipc: 58.0 },
  { fecha: "2022-05", dolarOf: 15.45, dolarBlue: 23.86, depUsd: 18431, ipc: 60.7 },
  { fecha: "2022-06", dolarOf: 14.73, dolarBlue: 24.73, depUsd: 18514, ipc: 64.0 },
  { fecha: "2022-07", dolarOf: 14.27, dolarBlue: 27.3, depUsd: 17681, ipc: 71.0 },
  { fecha: "2022-08", dolarOf: 14.26, dolarBlue: 25.8, depUsd: 17406, ipc: 78.5 },
  { fecha: "2022-09", dolarOf: 13.75, dolarBlue: 23.77, depUsd: 17472, ipc: 83.0 },
  { fecha: "2022-10", dolarOf: 14.13, dolarBlue: 23.31, depUsd: 17592, ipc: 88.0 },
  { fecha: "2022-11", dolarOf: 14.73, dolarBlue: 24.5, depUsd: 18347, ipc: 92.4 },
  { fecha: "2022-12", dolarOf: 15.24, dolarBlue: 25.99, depUsd: 19445, ipc: 94.8 },
  { fecha: "2023-01", dolarOf: 15.61, dolarBlue: 27.39, depUsd: 19638, ipc: 98.8 },
  { fecha: "2023-02", dolarOf: 15.5, dolarBlue: 25.87, depUsd: 19412, ipc: 102.5 },
  { fecha: "2023-03", dolarOf: 15.17, dolarBlue: 25.26, depUsd: 18835, ipc: 104.3 },
  { fecha: "2023-04", dolarOf: 14.28, dolarBlue: 25.99, depUsd: 17892, ipc: 108.8 },
  { fecha: "2023-05", dolarOf: 14.15, dolarBlue: 25.23, depUsd: 17791, ipc: 114.2 },
  { fecha: "2023-06", dolarOf: 13.88, dolarBlue: 23.68, depUsd: 17566, ipc: 115.6 },
  { fecha: "2023-07", dolarOf: 14.17, dolarBlue: 24.8, depUsd: 17984, ipc: 113.4 },
  { fecha: "2023-08", dolarOf: 15.46, dolarBlue: 27.74, depUsd: 17075, ipc: 124.4 },
  { fecha: "2023-09", dolarOf: 14.36, dolarBlue: 27.71, depUsd: 17054, ipc: 138.3 },
  { fecha: "2023-10", dolarOf: 13.62, dolarBlue: 29.3, depUsd: 16696, ipc: 142.7 },
  { fecha: "2023-11", dolarOf: 14.22, dolarBlue: 29.39, depUsd: 16484, ipc: 160.9 },
  { fecha: "2023-12", dolarOf: 24.17, dolarBlue: 28.78, depUsd: 18155, ipc: 211.4 },
  { fecha: "2024-01", dolarOf: 23.0, dolarBlue: 30.17, depUsd: 18565, ipc: 254.2 },
  { fecha: "2024-02", dolarOf: 22.09, dolarBlue: 25.75, depUsd: 18484, ipc: 276.2 },
  { fecha: "2024-03", dolarOf: 21.37, dolarBlue: 24.25, depUsd: 18924, ipc: 287.9 },
  { fecha: "2024-04", dolarOf: 20.74, dolarBlue: 23.69, depUsd: 19213, ipc: 289.4 },
  { fecha: "2024-05", dolarOf: 20.08, dolarBlue: 25.58, depUsd: 19607, ipc: 276.4 },
  { fecha: "2024-06", dolarOf: 19.41, dolarBlue: 26.51, depUsd: 19757, ipc: 271.5 },
  { fecha: "2024-07", dolarOf: 20.38, dolarBlue: 27.33, depUsd: 20950, ipc: 263.4 },
  { fecha: "2024-08", dolarOf: 20.36, dolarBlue: 25.94, depUsd: 21465, ipc: 236.7 },
  { fecha: "2024-09", dolarOf: 27.67, dolarBlue: 32.73, depUsd: 33573, ipc: 209 },
  { fecha: "2024-10", dolarOf: 28.71, dolarBlue: 32.6, depUsd: 36777, ipc: 193 },
  { fecha: "2024-11", dolarOf: 26.74, dolarBlue: 28.77, depUsd: 34718, ipc: 166 },
  { fecha: "2024-12", dolarOf: 26.0, dolarBlue: 29.51, depUsd: 33836, ipc: 117.8 },
  { fecha: "2025-01", dolarOf: 25.91, dolarBlue: 28.83, depUsd: 34019, ipc: 84.5 },
  { fecha: "2025-02", dolarOf: 25.05, dolarBlue: 27.86, depUsd: 32721, ipc: 66.9 },
  { fecha: "2025-03", dolarOf: 24.0, dolarBlue: 28.04, depUsd: 31657, ipc: 55.9 },
  { fecha: "2025-04", dolarOf: 25.58, dolarBlue: 25.79, depUsd: 32830, ipc: 47.3 },
  { fecha: "2025-05", dolarOf: 25.23, dolarBlue: 24.98, depUsd: 32979, ipc: 43.5 },
  { fecha: "2025-06", dolarOf: 24.51, dolarBlue: 24.83, depUsd: 33426, ipc: 39.4 },
  { fecha: "2025-07", dolarOf: 28.07, dolarBlue: 27.81, depUsd: 35415, ipc: 36.6 },
  { fecha: "2025-08", dolarOf: 27.16, dolarBlue: 27.48, depUsd: 35001, ipc: 33.6 },
  { fecha: "2025-09", dolarOf: 27.87, dolarBlue: 29.01, depUsd: 36455, ipc: 31.8 },
  { fecha: "2025-10", dolarOf: 29.77, dolarBlue: 29.79, depUsd: 37438, ipc: 31.3 },
  { fecha: "2025-11", dolarOf: 29.45, dolarBlue: 29.23, depUsd: 38712, ipc: 31.4 },
  { fecha: "2025-12", dolarOf: 29.73, dolarBlue: 30.73, depUsd: 39781, ipc: 31.5 },
  { fecha: "2026-01", dolarOf: 30.62, dolarBlue: 30.94, depUsd: 41122, ipc: 32.4 },
  { fecha: "2026-02", dolarOf: 29.83, dolarBlue: 30.07, depUsd: 41574, ipc: 33.1 },
  { fecha: "2026-03", dolarOf: 29.04, dolarBlue: 29.44, depUsd: 41666, ipc: 32.6 },
  { fecha: "2026-04", dolarOf: 28.26, dolarBlue: 28.53, depUsd: 41789, ipc: 32.4 },
  { fecha: "2026-05", dolarOf: 27.78, dolarBlue: 28.06, depUsd: 41466, ipc: 33.2 },
  { fecha: "2026-06", dolarOf: 28.62, dolarBlue: 29.06, depUsd: 42207, ipc: 33.5 },
  { fecha: "2026-07", dolarOf: 28.65, dolarBlue: 29.62, depUsd: 43215, ipc: 33.8 },
  { fecha: "2026-08", dolarOf: 28.82, dolarBlue: 29.43, depUsd: 43488, ipc: 33.5 },
  { fecha: "2026-09", dolarOf: 28.86, dolarBlue: 29.43, depUsd: 44752, ipc: 33.4 },
  { fecha: "2026-10", dolarOf: 29.13, dolarBlue: 29.5, depUsd: 45882, ipc: 33.1 },
  { fecha: "2026-11", dolarOf: 29.74, dolarBlue: 30.66, depUsd: 46665, ipc: 31.9 },
];

export const dolarizacionSummary: DolarizacionSummary = {
  actual: 29.74,
  maximo: 36.29,
  maximoFecha: "2019-08",
  minimo: 13.62,
  minimoFecha: "2023-10",
  hace12meses: 29.45,
  variacion12m: 0.29,
  depUsdActual: 46665,
  fechaActualizacion: "Nov 2026",
};

export interface EventoPoint {
  fecha: string;
  label: string;
  color: string;
}

export const eventosHistoricos: EventoPoint[] = [
  { fecha: "2018-09", label: "Crisis TC", color: "#ef4444" },
  { fecha: "2019-08", label: "Post-PASO", color: "#B02E19" },
  { fecha: "2019-10", label: "Cepo 2.0", color: "#D63A21" },
  { fecha: "2020-03", label: "COVID", color: "#0070C2" },
  { fecha: "2023-12", label: "Deval. Milei", color: "#F28C7A" },
  { fecha: "2024-03", label: "Normalización", color: "#22c55e" },
];
