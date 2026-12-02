import { useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Flame,
  Zap,
} from 'lucide-react'

const FILTERS = [
  { id: 'all', label: 'All Pillars' },
  { id: 'critical', label: 'Critical Gaps' },
  { id: 'warning', label: 'High Priority' },
  { id: 'strong', label: 'Strong Base' },
]

function getSeverityMeta(severity) {
  switch (severity) {
    case 'critical':
      return {
        badge: 'border-rose-200 bg-rose-50 text-rose-700',
        bar: 'bg-rose-600',
        scoreText: 'text-rose-600',
        borderAccent: 'border-l-rose-600',
        icon: AlertCircle,
      }
    case 'warning':
      return {
        badge: 'border-amber-200 bg-amber-50 text-amber-800',
        bar: 'bg-amber-500',
        scoreText: 'text-amber-600',
        borderAccent: 'border-l-amber-500',
        icon: Flame,
      }
    case 'strong':
    default:
      return {
        badge: 'border-emerald-200 bg-emerald-50 text-emerald-700',
        bar: 'bg-emerald-600',
        scoreText: 'text-emerald-600',
        borderAccent: 'border-l-emerald-600',
        icon: CheckCircle2,
      }
  }
}

export default function DiagnosticAudit({ diagnosticAudit }) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [expandedId, setExpandedId] = useState(null)

  if (!diagnosticAudit) return null
  const categories = diagnosticAudit.categories || []
  const urgentQuickWin = diagnosticAudit.urgentQuickWin

  const visibleCategories =
    activeFilter === 'all'
      ? categories
      : categories.filter((c) => c.severity === activeFilter)

  return (
    <section id="diagnostic-audit" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
            Section 03 · Diagnostic Audit
          </p>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {diagnosticAudit.sectionTitle}
          </h2>
          {diagnosticAudit.sectionSubtitle && (
            <p className="max-w-3xl text-sm text-slate-600">
              {diagnosticAudit.sectionSubtitle}
            </p>
          )}
        </div>

        {/* Interactive Filter Controls */}
        <div className="no-print flex flex-wrap gap-1.5">
          {FILTERS.map((filter) => {
            const count =
              filter.id === 'all'
                ? categories.length
                : categories.filter((c) => c.severity === filter.id).length
            const isActive = activeFilter === filter.id

            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {filter.label}{' '}
                <span
                  className={`ml-1 tabular-nums ${
                    isActive ? 'text-slate-300' : 'text-slate-400'
                  }`}
                >
                  ({count})
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Urgent Quick Win Callout Banner */}
      {urgentQuickWin && (
        <div className="print-break-avoid relative overflow-hidden rounded-xl border border-amber-300 bg-gradient-to-r from-amber-50 via-white to-amber-50/40 p-5 shadow-xs">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-white shadow-xs">
              <Zap className="h-5 w-5" />
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-amber-500 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                  {urgentQuickWin.badge || 'Urgent Quick Win'}
                </span>
                {urgentQuickWin.impact && (
                  <span className="text-xs font-semibold text-emerald-700">
                    Impact: {urgentQuickWin.impact}
                  </span>
                )}
              </div>
              <h3 className="text-base font-bold text-slate-900">
                {urgentQuickWin.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-700">
                {urgentQuickWin.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 6 Diagnostic Audit Pillar Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleCategories.map((cat) => {
          const meta = getSeverityMeta(cat.severity)
          const Icon = meta.icon
          const hasNumericScore = typeof cat.score === 'number'
          const score = hasNumericScore
            ? Math.max(0, Math.min(100, cat.score))
            : null
          const isExpanded = expandedId === cat.id

          return (
            <div
              key={cat.id || cat.name}
              className={`print-break-avoid flex flex-col justify-between rounded-xl border border-slate-200 border-l-4 ${meta.borderAccent} bg-white p-5 shadow-xs transition hover:border-slate-300`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">
                    {cat.name}
                  </h3>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${meta.badge}`}
                  >
                    <Icon className="h-3 w-3" />
                    {cat.status}
                  </span>
                </div>

                {/* Score / Status Display */}
                <div className="mt-4">
                  {hasNumericScore ? (
                    <>
                      <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2 tabular-nums">
                        <span className={`text-2xl font-extrabold ${meta.scoreText}`}>
                          {cat.displayScore ?? score}
                          {cat.scoreUnit && (
                            <span className="text-sm font-semibold text-slate-400">
                              {cat.scoreUnit}
                            </span>
                          )}
                        </span>
                        {cat.secondaryMetric ? (
                          <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                            {cat.secondaryMetric}
                          </span>
                        ) : (
                          <span className="text-[11px] font-medium text-slate-400">
                            {cat.scoreCaption || 'Audit Score'}
                          </span>
                        )}
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${meta.bar}`}
                          style={{ width: `${Math.max(score, 4)}%` }}
                        />
                      </div>
                      {cat.secondaryMetric && cat.scoreCaption && (
                        <p className="mt-1.5 text-[11px] font-medium text-slate-400">
                          {cat.scoreCaption}
                        </p>
                      )}
                    </>
                  ) : (
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5">
                      <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-amber-800">
                        <ClipboardCheck className="h-4 w-4 text-amber-600" />
                        {cat.displayScore || 'Action Required'}
                      </span>
                      {cat.scoreCaption && (
                        <span className="text-[11px] font-semibold text-amber-700/80">
                          {cat.scoreCaption}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Root Cause / Findings */}
                <p className="mt-3.5 text-xs leading-relaxed text-slate-600">
                  {cat.rootCause}
                </p>
              </div>

              {/* Action Reveal (Interactive on screen, always visible in print) */}
              {cat.action && (
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : cat.id)
                    }
                    className="no-print flex w-full cursor-pointer items-center justify-between text-xs font-semibold text-slate-800 hover:text-emerald-700"
                  >
                    <span>Recommended Remediation</span>
                    {isExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5 text-slate-400" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                    )}
                  </button>

                  <div
                    className={`${
                      isExpanded ? 'mt-2 block' : 'hidden print-only mt-1'
                    } rounded-lg bg-slate-50 p-2.5 text-xs leading-relaxed text-slate-700`}
                  >
                    <span className="hidden font-semibold text-slate-900 print-only">
                      Action:{' '}
                    </span>
                    {cat.action}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
