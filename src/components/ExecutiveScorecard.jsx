import { ArrowUpRight, BarChart3, Target, TrendingUp } from 'lucide-react'

function getStatusStyles(status) {
  switch (status) {
    case 'critical':
      return {
        bar: 'bg-rose-600',
        badge: 'bg-rose-50 text-rose-700 border-rose-200',
        label: 'Critical Gap',
        text: 'text-rose-600',
      }
    case 'warning':
      return {
        bar: 'bg-amber-500',
        badge: 'bg-amber-50 text-amber-800 border-amber-200',
        label: 'Below Benchmark',
        text: 'text-amber-600',
      }
    case 'good':
    case 'target':
      return {
        bar: 'bg-emerald-600',
        badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        label: 'Strong',
        text: 'text-emerald-600',
      }
    default:
      return {
        bar: 'bg-slate-600',
        badge: 'bg-slate-100 text-slate-700 border-slate-200',
        label: 'Baseline',
        text: 'text-slate-700',
      }
  }
}

export default function ExecutiveScorecard({ scorecard }) {
  if (!scorecard) return null
  const { current, benchmark, target, metrics = [] } = scorecard

  const currentTone =
    current?.score < 40
      ? {
          ring: 'border-rose-200 bg-white',
          topBar: 'bg-rose-600',
          codeBg: 'bg-rose-50 text-rose-700 border-rose-200',
          scoreColor: 'text-rose-600',
          badgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
        }
      : {
          ring: 'border-amber-200 bg-white',
          topBar: 'bg-amber-500',
          codeBg: 'bg-amber-50 text-amber-700 border-amber-200',
          scoreColor: 'text-amber-600',
          badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
        }

  return (
    <section id="scorecard" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col gap-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
          Section 01 · X / Z / Y Executive Scorecard
        </p>
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          {scorecard.sectionTitle}
        </h2>
        {scorecard.sectionSubtitle && (
          <p className="max-w-3xl text-sm text-slate-600">
            {scorecard.sectionSubtitle}
          </p>
        )}
      </div>

      {/* Hero X / Z / Y Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Card X: Current */}
        <div
          className={`print-break-avoid relative overflow-hidden rounded-xl border ${currentTone.ring} p-5 shadow-xs`}
        >
          <div className={`absolute inset-x-0 top-0 h-1 ${currentTone.topBar}`} />
          <div className="flex items-start justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {current?.label}
            </span>
            <span
              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold ${currentTone.codeBg}`}
            >
              {current?.code || 'X'}
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-1.5 tabular-nums">
            <span
              className={`text-4xl font-extrabold tracking-tight sm:text-5xl ${currentTone.scoreColor}`}
            >
              {current?.displayScore ?? current?.score}
            </span>
            {current?.maxScore != null && (
              <span className="text-lg font-semibold text-slate-400">
                /{current.maxScore}
              </span>
            )}
          </div>

          {current?.badge && (
            <div className="mt-3">
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${currentTone.badgeColor}`}
              >
                <BarChart3 className="h-3 w-3 shrink-0" />
                {current.badge}
              </span>
            </div>
          )}

          {current?.summary && (
            <p className="mt-3.5 text-xs leading-relaxed text-slate-600">
              {current.summary}
            </p>
          )}
        </div>

        {/* Card Z: Benchmark */}
        <div className="print-break-avoid relative overflow-hidden rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="absolute inset-x-0 top-0 h-1 bg-slate-700" />
          <div className="flex items-start justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {benchmark?.label}
            </span>
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-xs font-bold text-slate-700">
              {benchmark?.code || 'Z'}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-baseline gap-2 tabular-nums">
            <span className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {benchmark?.displayScore ?? benchmark?.score}
            </span>
            {benchmark?.maxScore != null ? (
              <span className="text-lg font-semibold text-slate-400">
                /{benchmark.maxScore}
              </span>
            ) : benchmark?.unitLabel ? (
              <span className="text-sm font-semibold text-slate-500">
                {benchmark.unitLabel}
              </span>
            ) : null}
          </div>

          {benchmark?.badge && (
            <div className="mt-3">
              <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                <Target className="h-3 w-3 shrink-0" />
                {benchmark.badge}
              </span>
            </div>
          )}

          {benchmark?.summary && (
            <p className="mt-3.5 text-xs leading-relaxed text-slate-600">
              {benchmark.summary}
            </p>
          )}
        </div>

        {/* Card Y: 90-Day Target */}
        <div className="print-break-avoid relative overflow-hidden rounded-xl border border-emerald-200 bg-emerald-50/35 p-5 shadow-xs">
          <div className="absolute inset-x-0 top-0 h-1 bg-emerald-600" />
          <div className="flex items-start justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-900">
              {target?.label}
            </span>
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-100 text-xs font-bold text-emerald-800">
              {target?.code || 'Y'}
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-1.5 tabular-nums">
            <span className="text-4xl font-extrabold tracking-tight text-emerald-600 sm:text-5xl">
              {target?.displayScore ?? target?.score}
            </span>
            {target?.maxScore != null && (
              <span className="text-lg font-semibold text-emerald-700/50">
                /{target.maxScore}
              </span>
            )}
          </div>

          {target?.badge && (
            <div className="mt-3">
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-100/80 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                <TrendingUp className="h-3 w-3 shrink-0" />
                {target.badge}
              </span>
            </div>
          )}

          {target?.summary && (
            <p className="mt-3.5 text-xs leading-relaxed text-slate-700">
              {target.summary}
            </p>
          )}
        </div>
      </div>

      {/* 6-Row Metric Comparison Table */}
      <div className="print-break-avoid overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
          <h3 className="text-sm font-bold text-slate-900">
            Visibility Dimension Breakdown
          </h3>
          <span className="text-xs font-medium text-slate-500">
            Current vs. Local Benchmark vs. 90-Day Target
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-white text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 pl-5 pr-4">Visibility Pillar</th>
                <th className="px-4 py-3">Current Baseline</th>
                <th className="w-36 px-4 py-3">Progress</th>
                <th className="px-4 py-3">Local Benchmark</th>
                <th className="py-3 pl-4 pr-5 text-right">90-Day Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {metrics.map((row) => {
                const styles = getStatusStyles(row.status)
                const clampedPct = Math.max(0, Math.min(100, Number(row.currentValue) || 0))
                return (
                  <tr
                    key={row.name}
                    className="align-middle transition-colors hover:bg-slate-50/70"
                  >
                    <td className="py-3.5 pl-5 pr-4">
                      <div className="font-semibold text-slate-900">{row.name}</div>
                      {row.sublabel && (
                        <div className="mt-0.5 text-xs text-slate-500">
                          {row.sublabel}
                        </div>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-bold tabular-nums ${styles.badge}`}
                      >
                        {row.currentDisplay}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${styles.bar}`}
                          style={{
                            width: `${Math.max(clampedPct, clampedPct === 0 ? 3 : 0)}%`,
                          }}
                        />
                      </div>
                    </td>
                    <td className="max-w-[230px] px-4 py-3.5 text-xs font-medium leading-relaxed text-slate-600 tabular-nums">
                      {row.benchmarkDisplay}
                    </td>
                    <td className="whitespace-nowrap py-3.5 pl-4 pr-5 text-right">
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-700 tabular-nums">
                        {row.targetDisplay}
                        <ArrowUpRight className="h-3.5 w-3.5 text-emerald-600" />
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
