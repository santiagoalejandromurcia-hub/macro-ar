'use client';

import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';
import ChartCard from '@/components/ChartCard';
import { useChartTheme, ThemedTooltip } from './useChartTheme';
import { pbiDesestacionalizadoData } from '@/data/macroData';
import { useIndicatorData } from '@/hooks/useIndicatorData';

/**
 * PBI — Serie desestacionalizada (Base I-17 = 100)
 * Fuente: Econométrica en base a INDEC.
 * III-26: −1,6% trim. desest. (INDEC 16/12/2026); II-26 revisado a −1,0%.
 */
export default function PBIDesestacionalizadoChart() {
  const t = useChartTheme();
  const { data: liveData, isLive, updatedAt } = useIndicatorData(
    'pbi-desestacionalizado', pbiDesestacionalizadoData, (raw) => raw as typeof pbiDesestacionalizadoData,
  );
  const csvData = liveData as unknown as Record<string, unknown>[];

  return (
    <ChartCard
      title="PBI — Serie desestacionalizada"
      subtitle={isLive ? `Base I-17 = 100 · Actualizado ${updatedAt} · INDEC` : 'Base I-17 = 100 · Trimestral 2017–2026 · Fuente: Econométrica en base a INDEC'}
      isLive={isLive}
      csvData={csvData}
      csvFileName="pbi-desestacionalizado"
    >
      <ResponsiveContainer width="100%" height={340}>
        <ComposedChart data={liveData} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
          <defs>
            <linearGradient id="pbiFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0099FF" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#0099FF" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid {...t.grid} />
          <XAxis dataKey="quarter" tick={t.axis} interval={3} />
          <YAxis tick={t.axis} domain={[75, 110]} />
          <Tooltip content={<ThemedTooltip />} />

          <ReferenceLine x="IV-19" stroke={t.refLine} strokeDasharray="4 3" label={{ value: 'Fernández', position: 'insideTopLeft', fill: t.textSecondary, fontSize: 10 }} />
          <ReferenceLine x="IV-23" stroke={t.refLine} strokeDasharray="4 3" label={{ value: 'Milei', position: 'insideTopRight', fill: t.textSecondary, fontSize: 10 }} />
          <ReferenceLine y={100} stroke={t.refLine} strokeDasharray="2 4" />

          <Area
            type="monotone"
            dataKey="value"
            name="PBI (I-17=100)"
            stroke="#0099FF"
            strokeWidth={2.5}
            fill="url(#pbiFill)"
            dot={false}
          />
          <Line type="monotone" dataKey="value" name="PBI (I-17=100)" stroke="#0099FF" strokeWidth={0} dot={{ r: 2.5, fill: '#0099FF', strokeWidth: 0 }} legendType="none" />
        </ComposedChart>
      </ResponsiveContainer>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono text-theme-muted">
        <span><span className="inline-block w-2 h-2 rounded-full mr-1" style={{ background: '#E73F25' }} />J×C</span>
        <span><span className="inline-block w-2 h-2 rounded-full mr-1" style={{ background: '#0099FF' }} />Fernández (pico II-22 ~104)</span>
        <span><span className="inline-block w-2 h-2 rounded-full mr-1" style={{ background: '#0070C2' }} />Milei (mín II-24 ~95)</span>
        <span className="ml-auto text-theme-primary font-semibold">III-26 vs III-24: <span className="text-ar-green">+4,3%</span> · s.e. −1,6%</span>
      </div>
    </ChartCard>
  );
}
