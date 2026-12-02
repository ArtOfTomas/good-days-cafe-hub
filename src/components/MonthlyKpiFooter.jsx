import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'

export default function MonthlyKpiFooter({ monthlyKpis, meta, client }) {
  const tiles = monthlyKpis?.tiles || []

  return (
    <footer className="mt-12 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Monthly KPI Scorecard */}
        {monthlyKpis && (
          <section id="kpi-scorecard" className="scroll-mt-24 space-y-6">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
                Section 05 · Monthly KPI Scorecard
              </p>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                {monthlyKpis.sectionTitle}
              </h2>
              {monthlyKpis.sectionSubtitle && (
                <p className="max-w-3xl text-sm text-slate-600">
                  {monthlyKpis.sectionSubtitle}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {tiles.map((tile, idx) => (
                <div
                  key={tile.label}
                  className="print-break-avoid flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4 transition hover:border-emerald-300 hover:bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 tabular-nums">
                        KPI 0{idx + 1}
                      </span>
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    </div>
                    <h3 className="mt-2 text-sm font-bold text-slate-900">
                      {tile.label}
                    </h3>

                    {/* Baseline -> Target Trajectory */}
                    <div className="mt-3 rounded-lg border border-slate-200 bg-white p-2.5">
                      <div className="flex items-center justify-between gap-1 text-xs tabular-nums">
                        <span className="font-medium text-slate-500">
                          {tile.baseline}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span className="font-extrabold text-emerald-700">
                          {tile.target}
                        </span>
                      </div>
                    </div>

                    {tile.detail && (
                      <p className="mt-3 text-xs leading-relaxed text-slate-600">
                        {tile.detail}
                      </p>
                    )}
                  </div>

                  {tile.cadence && (
                    <div className="mt-4 border-t border-slate-200/70 pt-2.5 text-[11px] font-semibold text-slate-500">
                      {tile.cadence}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Hub Sign-Off Footer */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
            <span className="font-semibold text-slate-800">
              {meta?.footerText ||
                `Local SEO & Brand Growth Hub — Prepared for ${client?.shortName || client?.name}`}
            </span>
          </div>
          {meta?.confidentialNote && (
            <p className="text-slate-400">{meta.confidentialNote}</p>
          )}
        </div>
      </div>
    </footer>
  )
}
