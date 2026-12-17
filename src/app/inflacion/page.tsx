import Link from 'next/link';
import {
  InflacionMensualChart, InflacionInteranualChart, REMChart,
} from '@/components/Charts';
import InflacionMayoristaChart from '@/components/InflacionMayoristaChart';
import { inflacionData, inflacionMayoristaData } from '@/data/macroData';
import { indec, num } from '@/data/indec';

export const metadata = {
  title: 'Inflación Argentina en tiempo real — IPC, IPIM y REM',
  description: 'IPC noviembre 2026: 1,5% mensual · núcleo 1,4% · 31,9% interanual · 28,3% acumulado. IPIM noviembre -0,0% · 27,7% i.a. · 24,7% acum. REM del BCRA. Datos INDEC.',
  alternates: { canonical: 'https://macrolibre.com/inflacion' },
};

export default function InflacionPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      {/* Header */}
      <div className="mb-10">
        <Link href="/" className="text-sm text-theme-muted hover:text-ar-celeste transition-colors mb-4 inline-block">
          ← Volver al Dashboard
        </Link>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl">🏷️</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-theme-primary" style={{ fontFamily: "'Instrument Serif', serif" }}>
            Inflación en Argentina mes a mes 2026 (INDEC)
          </h1>
        </div>
        <p className="text-theme-secondary ml-11">
          IPC mensual, interanual, núcleo, inflación mayorista (IPIM) y expectativas REM del BCRA. Fuente: INDEC, BCRA.
        </p>
        <p className="text-theme-primary font-medium ml-11 mt-2">
          Inflación de noviembre 2026: 1,5% mensual (INDEC, publicado el 15/12)
        </p>
        <div className="mt-5 h-px bg-gradient-to-r from-ar-celeste/30 via-ar-gold/20 to-transparent" />
      </div>

      {(() => {
        const ipc = inflacionData[inflacionData.length - 1];
        const ipim = inflacionMayoristaData[inflacionMayoristaData.length - 1];
        return (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {[
              { k: 'IPC general', v: `${ipc.mensual.toFixed(1)}%`, s: `${ipc.date} · mens.` },
              { k: 'IPC núcleo', v: `${ipc.nucleo.toFixed(1)}%`, s: 'sin regulados ni estacionales' },
              { k: 'IPC interanual', v: `${ipc.interanual.toFixed(1)}%`, s: 'vs. mismo mes año anterior' },
              { k: 'IPIM mayorista', v: `${ipim.mensual.toFixed(1)}%`, s: `${ipim.date} · ${ipim.interanual.toFixed(1)}% i.a.` },
            ].map((x) => (
              <div key={x.k} className="bg-theme-surface border border-theme rounded-xl p-3">
                <p className="text-[10px] font-mono uppercase tracking-wider text-theme-muted">{x.k}</p>
                <p className="text-xl font-semibold text-theme-primary font-mono mt-0.5">{x.v}</p>
                <p className="text-[11px] text-theme-muted mt-0.5">{x.s}</p>
              </div>
            ))}
          </div>
        );
      })()}

      {/* Tabla serie mensual 2026 (SSR) */}
      <div className="bg-theme-surface border border-theme rounded-xl p-5 mb-8 overflow-x-auto">
        <h2 className="text-sm font-semibold text-theme-primary mb-3">IPC 2026 mes a mes (INDEC)</h2>
        <table className="w-full text-sm font-mono">
          <thead>
            <tr className="text-theme-muted text-xs uppercase">
              <th className="text-left py-1 pr-4">Mes</th>
              <th className="text-right py-1 pr-4">Mensual</th>
              <th className="text-right py-1 pr-4">Interanual</th>
              <th className="text-right py-1 pr-4">Núcleo</th>
              <th className="text-right py-1">Acumulada</th>
            </tr>
          </thead>
          <tbody>
            {inflacionData.filter((r) => r.date.endsWith(' 26')).map((r) => (
              <tr key={r.date} className="border-t border-theme text-theme-primary">
                <td className="py-1 pr-4">{r.date}</td>
                <td className="text-right py-1 pr-4">{r.mensual.toFixed(1).replace('.', ',')}%</td>
                <td className="text-right py-1 pr-4">{r.interanual.toFixed(1).replace('.', ',')}%</td>
                <td className="text-right py-1 pr-4">{r.nucleo.toFixed(1).replace('.', ',')}%</td>
                <td className="text-right py-1">{r.acumulada != null ? `${r.acumulada.toFixed(1).replace('.', ',')}%` : ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-[11px] text-theme-muted mt-2">Fuente: <a href="https://www.indec.gob.ar/uploads/informesdeprensa/ipc_12_26B18011914A.pdf" className="underline" rel="noopener" target="_blank">INDEC, Índice de precios al consumidor, noviembre de 2026</a> (publicado el 15/12/2026). Nivel general nacional, base dic-2016=100.</p>
      </div>

      {/* IPC por región y por división (último mes, SSR) — solo filas con dato */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {[
          { t: 'IPC por región', rows: indec.ipc.regiones.map((r) => ({ k: r.region, ...r })) },
          { t: 'IPC por división (COICOP)', rows: indec.ipc.divisiones.map((r) => ({ k: r.descripcion, ...r })) },
        ].map((tab) => (
          <div key={tab.t} className="bg-theme-surface border border-theme rounded-xl p-5 overflow-x-auto">
            <h2 className="text-sm font-semibold text-theme-primary mb-3">{tab.t} · {inflacionData[inflacionData.length - 1].date}</h2>
            <table className="w-full text-sm font-mono">
              <thead>
                <tr className="text-theme-muted text-xs uppercase">
                  <th className="text-left py-1 pr-4"></th>
                  <th className="text-right py-1 pr-4">Mensual</th>
                  <th className="text-right py-1 pr-4">Interanual</th>
                  <th className="text-right py-1">Acumulada</th>
                </tr>
              </thead>
              <tbody>
                {tab.rows.filter((r) => r.mensual != null && r.interanual != null && r.acumulada != null).map((r) => (
                  <tr key={r.k} className="border-t border-theme text-theme-primary">
                    <td className="py-1 pr-4 font-sans text-[13px]">{r.k}</td>
                    <td className="text-right py-1 pr-4">{num(r.mensual)}%</td>
                    <td className="text-right py-1 pr-4">{num(r.interanual)}%</td>
                    <td className="text-right py-1">{num(r.acumulada)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-[11px] text-theme-muted mt-2">Fuente: <a href="https://www.indec.gob.ar/uploads/informesdeprensa/ipc_12_26B18011914A.pdf" className="underline" rel="noopener" target="_blank">INDEC, Índice de precios al consumidor, noviembre de 2026</a> (publicado el 15/12/2026).</p>
          </div>
        ))}
      </div>

      {/* All charts */}
      <div className="space-y-6">

        {/* IPC Mensual + Interanual */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <InflacionMensualChart />
          <InflacionInteranualChart />
        </div>

        {/* Mayorista */}
        <InflacionMayoristaChart />

        {/* REM */}
        <REMChart />

        {/* Nota metodológica */}
        <div className="bg-theme-surface border border-theme rounded-xl p-5">
          <h3 className="text-sm font-semibold text-theme-primary mb-3">📐 Sobre los indicadores</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <p className="text-xs font-medium text-ar-celeste mb-1">IPC — Nivel General</p>
              <p className="text-[11px] text-theme-muted leading-relaxed">Índice de Precios al Consumidor. Mide la variación de precios de una canasta representativa de bienes y servicios. Fuente: INDEC.</p>
            </div>
            <div>
              <p className="text-xs font-medium text-ar-celeste mb-1">IPC Núcleo</p>
              <p className="text-[11px] text-theme-muted leading-relaxed">Excluye precios regulados y estacionales. Refleja la tendencia subyacente de la inflación. Fuente: INDEC.</p>
            </div>
            <div>
              <p className="text-xs font-medium text-ar-gold mb-1">IPIM — Mayorista</p>
              <p className="text-[11px] text-theme-muted leading-relaxed">Índice de Precios Internos al por Mayor. Mide la evolución de precios de productos nacionales e importados a nivel mayorista. Fuente: INDEC.</p>
            </div>
            <div>
              <p className="text-xs font-medium text-ar-green mb-1">REM — Expectativas</p>
              <p className="text-[11px] text-theme-muted leading-relaxed">Relevamiento de Expectativas de Mercado. Encuesta mensual del BCRA a analistas y consultoras sobre inflación esperada.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
