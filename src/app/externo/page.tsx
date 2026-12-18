import type { Metadata } from 'next';
import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import HideOnError from '@/components/HideOnError';
import RiesgoPaisVivo from '@/components/RiesgoPaisVivo';
import {
  TradeChart,
  ReservasChart,
  TCRChart,
  RiesgoPaisChart,
  ExportacionesChart,
} from '@/components/Charts';

export const metadata: Metadata = {
  alternates: { canonical: 'https://macrolibre.com/externo' },
  title: { absolute: 'Sector externo Argentina: ICA oct-26 saldo USD 3.394 M | MacroLibre' },
  description: 'ICA octubre 2026: expo USD 10.061 M (+26,4% i.a.; precios +19,7%, cantidades +5,6%), impo USD 6.668 M (−6,7% i.a.; precios +12,8%, cantidades −17,3%), saldo USD 3.394 M. Acumulado ene–oct: expo 87.328 (+22,1%), impo 62.760 (−2,9%), saldo 24.568 (INDEC, 19/11). Reservas y riesgo país.',
};

export default function ExternoPage() {
  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      <h1 className="mb-6 font-display text-[26px] sm:text-[30px] leading-tight text-[var(--fg-0)]">
        ICA noviembre 2026: saldo comercial USD 3.259 M (INDEC)
      </h1>
      <SectionHeader
        id="externo"
        title="Sector externo"
        subtitle="Comercio, reservas y riesgo país"
        accent="celeste"
      />
      <div className="space-y-6">
        <div id="ica" className="scroll-mt-24">
          <p className="mb-3 text-[13px] text-[var(--fg-1)]">
            Balanza comercial de noviembre 2026: superávit de USD 3.259 M (INDEC, publicado el 18/12/2026)
          </p>
          <p className="-mt-2 mb-3 text-[12px] text-[var(--fg-2)]">
            Exportaciones USD 9.202 M (+13,1% i.a.; precios +24,1%, cantidades −8,8%), importaciones USD 5.943 M (+6,2% i.a.; precios +8,0%, cantidades −1,8%), intercambio USD 15.145 M (+10,3% i.a.). Dato provisorio: el 17,4% de la documentación aduanera de exportaciones de noviembre estaba pendiente al cierre del informe.
          </p>
          <p className="mb-3 text-[13px] text-[var(--fg-1)]">
            En el acumulado enero–noviembre de 2026, las exportaciones alcanzaron USD 96.586 M (+21,3% i.a.), las importaciones USD 68.710 M (−2,2% i.a.) y el saldo comercial USD 27.876 M, según el Intercambio comercial argentino del INDEC (publicado el 18/12/2026).
          </p>
          <p className="-mt-2 mb-3 text-[12px] text-[var(--fg-2)]">
            En noviembre, la serie desestacionalizada de las exportaciones cayó 4,3% mensual y la de las importaciones, 0,6%. Combustibles y energía: exportaciones USD 1.918 M (+88,3% i.a.); importaciones de combustibles y lubricantes USD 139 M (−6,7% i.a.). Los términos del intercambio mejoraron 14,9% interanual. Fuente:{' '}
            <a href="https://www.indec.gob.ar/uploads/informesdeprensa/ica_12_264501AB5F85.pdf" className="underline" rel="noopener" target="_blank">INDEC, Intercambio comercial argentino (bienes), noviembre 2026</a> (publicado el 18/12/2026).
          </p>
          <p className="mb-3 text-[13px] text-[var(--fg-1)]">
            Revisión de octubre 2026: el saldo mensual pasó de USD 3.394 M a 3.443 M; las exportaciones se corrigieron de 10.061 a 10.118 (+27,1% i.a.) y las importaciones, de 6.668 a 6.675 (−6,6% i.a.).
          </p>
          <p className="-mt-2 mb-3 text-[12px] text-[var(--fg-2)]">
            En el acumulado enero–octubre, las exportaciones pasaron de USD 87.328 M a 87.385 M (+22,2% i.a.), las importaciones de 62.760 a 62.767 (−2,9% i.a.) y el saldo de 24.568 a 24.618. Los meses de enero a septiembre de 2026 no cambiaron respecto del informe anterior.
          </p>
          <p className="mb-3 text-[13px] text-[var(--fg-1)]">
            En el tercer trimestre de 2026, los precios de exportación subieron 15,2% interanual y los de importación 10,5%, por lo que los términos del intercambio mejoraron 4,2%, según el INDEC (publicado el 03/11/2026).
          </p>
          <p className="-mt-2 mb-3 text-[12px] text-[var(--fg-2)]">
            En el 3T 2026 las cantidades exportadas crecieron 1,3% i.a. y las importadas cayeron 9,5%; en valor, las exportaciones subieron 16,7% y las importaciones 0,1%. El saldo del trimestre fue de USD 7.234 M y la ganancia por términos del intercambio, USD 1.016 M. Fuente:{' '}
            <a href="https://www.indec.gob.ar/uploads/informesdeprensa/ipcext_11_260C47AFE7FE.pdf" className="underline" rel="noopener" target="_blank">INDEC, Índices de precios y cantidades del comercio exterior, 3T 2026</a> (publicado el 03/11/2026).
          </p>
          <HideOnError><TradeChart /></HideOnError>
        </div>
        <div id="reservas" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HideOnError><ReservasChart /></HideOnError>
          <div id="fx" className="scroll-mt-24">
            <HideOnError><TCRChart /></HideOnError>
          </div>
        </div>
        <HideOnError><ExportacionesChart /></HideOnError>
        {/*
          Una sola serie viva de riesgo país: EMBIGD (RiesgoPaisVivo + historia).
          EmbiDashboard calcula otro spread y no entra.
          Si el fetch falla, RiesgoPaisVivo devuelve null.
        */}
        <div id="riesgo" className="scroll-mt-24 space-y-6">
          <HideOnError><RiesgoPaisVivo /></HideOnError>
          <HideOnError><RiesgoPaisChart /></HideOnError>
        </div>
        <Link
          href="/dolares"
          className="inline-flex items-center h-10 px-4 rounded-md border border-[var(--line-1)] text-[13px] font-mono text-[var(--fg-1)] hover:border-[var(--celeste)]/40 hover:text-[var(--fg-0)] transition"
        >
          Dólares: MULC, ITCRM, cuenta corriente →
        </Link>

        {/*
          #fed: el repo no tiene embed de TradingView (solo un comentario de estilo
          en la calculadora). No se inventa el widget ni la tasa.
        */}
        <section id="fed" className="scroll-mt-24 pt-4">
          <h2 className="font-display text-[22px] text-[var(--fg-0)]">Tasas de EE.UU.</h2>
          <p className="mt-2 text-[13px] text-[var(--fg-2)]">Sin serie cargada.</p>
        </section>
      </div>
    </div>
  );
}
