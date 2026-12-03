import { useMemo, useState } from 'react'
import {
  AlertCircle,
  Calendar,
  CalendarClock,
  CheckCircle2,
  Clock,
  Instagram,
  ListChecks,
  ShieldCheck,
} from 'lucide-react'

const STATUS_META = {
  completed: {
    label: 'Done',
    pill: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    dot: 'bg-emerald-500',
    rowAccent: 'border-emerald-100 bg-emerald-50/25',
    icon: CheckCircle2,
  },
  'in-progress': {
    label: 'In Progress',
    pill: 'border-blue-200 bg-blue-50 text-blue-700',
    dot: 'bg-blue-500',
    rowAccent: 'border-blue-100 bg-blue-50/30',
    icon: Clock,
  },
  'waiting-on-client': {
    label: 'Waiting on You',
    pill: 'border-amber-300 bg-amber-50 text-amber-800',
    dot: 'bg-amber-500',
    rowAccent: 'border-amber-200/80 bg-amber-50/45',
    icon: AlertCircle,
  },
  upcoming: {
    label: 'Scheduled',
    pill: 'border-slate-200 bg-slate-100 text-slate-600',
    dot: 'bg-slate-400',
    rowAccent: 'border-slate-200/70 bg-slate-50/40',
    icon: Calendar,
  },
}

const FILTER_ORDER = [
  { id: 'all', label: 'All Deliverables' },
  { id: 'waiting-on-client', label: 'Waiting on You' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'completed', label: 'Done' },
  { id: 'upcoming', label: 'Scheduled' },
]

function getStatusMeta(status) {
  return STATUS_META[status] || STATUS_META.upcoming
}

export default function LiveProgressTracker({ monthlySprint, client, meta }) {
  const [statusFilter, setStatusFilter] = useState('all')

  const weeks = monthlySprint?.weeks || []

  const metrics = useMemo(() => {
    const allTasks = weeks.flatMap((week) => week.tasks || [])
    const totalTasks = allTasks.length
    const completedCount = allTasks.filter((t) => t.status === 'completed').length
    const inProgressCount = allTasks.filter((t) => t.status === 'in-progress').length
    const waitingCount = allTasks.filter((t) => t.status === 'waiting-on-client').length
    const upcomingCount = allTasks.filter((t) => t.status === 'upcoming').length
    const overallPercent =
      totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0

    return {
      totalTasks,
      completedCount,
      inProgressCount,
      waitingCount,
      upcomingCount,
      overallPercent,
    }
  }, [weeks])

  if (!monthlySprint) return null

  const countsByFilter = {
    all: metrics.totalTasks,
    completed: metrics.completedCount,
    'in-progress': metrics.inProgressCount,
    'waiting-on-client': metrics.waitingCount,
    upcoming: metrics.upcomingCount,
  }

  return (
    <div className="bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:space-y-12 sm:px-6 sm:py-10 lg:px-8">
        {/* SECTION 01: SPRINT HEADER & OVERALL PROGRESS BAR */}
        <section id="sprint-overview" className="scroll-mt-24 space-y-6">
          <div className="print-break-avoid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-5 sm:px-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-700">
                      <ListChecks className="h-3.5 w-3.5" />
                      Section 01 · Live Progress Tracker
                    </span>
                  </div>
                  <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                    {monthlySprint.title}
                  </h2>
                  {monthlySprint.subtitle && (
                    <p className="text-sm text-slate-600">
                      {monthlySprint.subtitle}
                    </p>
                  )}
                </div>

                {/* Metadata & Waiting on You Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  {monthlySprint.lastUpdated && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 tabular-nums">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      Last Updated: {monthlySprint.lastUpdated}
                    </span>
                  )}
                  {metrics.waitingCount > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setStatusFilter((prev) =>
                          prev === 'waiting-on-client' ? 'all' : 'waiting-on-client'
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 shadow-2xs transition hover:bg-amber-100 tabular-nums"
                    >
                      <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
                      <span>
                        {metrics.waitingCount}{' '}
                        {metrics.waitingCount === 1 ? 'Item' : 'Items'} Waiting on You
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Overall Animated Progress Bar */}
            <div className="space-y-5 p-5 sm:p-6">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 tabular-nums">
                  <div className="text-sm font-bold text-slate-900">
                    {metrics.completedCount} of {metrics.totalTasks} Deliverables Completed
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-extrabold tracking-tight text-emerald-700 sm:text-3xl">
                      {metrics.overallPercent}%
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Complete
                    </span>
                  </div>
                </div>

                <div
                  className="h-3.5 w-full overflow-hidden rounded-full bg-slate-100 ring-1 ring-inset ring-slate-200/70"
                  role="progressbar"
                  aria-valuenow={metrics.overallPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Overall Month 1 sprint completion"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-500 transition-all duration-700 ease-out"
                    style={{
                      width: `${metrics.overallPercent}%`,
                    }}
                  />
                </div>
              </div>

              {/* Status Summary & Interactive Filter Bar */}
              <div className="flex flex-col justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700 tabular-nums">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Done: {metrics.completedCount}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 font-semibold text-blue-700 tabular-nums">
                    <span className="h-2 w-2 rounded-full bg-blue-500" />
                    In Progress: {metrics.inProgressCount}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 font-semibold text-amber-800 tabular-nums">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    Waiting on You: {metrics.waitingCount}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 font-semibold text-slate-600 tabular-nums">
                    <span className="h-2 w-2 rounded-full bg-slate-400" />
                    Scheduled: {metrics.upcomingCount}
                  </span>
                </div>

                {/* Quick Filter Pills (hidden in print) */}
                <div className="no-print flex flex-wrap items-center gap-1.5">
                  {FILTER_ORDER.map((filter) => {
                    const isActive = statusFilter === filter.id
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        onClick={() => setStatusFilter(filter.id)}
                        className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                          isActive
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                        }`}
                      >
                        {filter.label}{' '}
                        <span
                          className={`ml-0.5 tabular-nums ${
                            isActive ? 'text-slate-300' : 'text-slate-400'
                          }`}
                        >
                          ({countsByFilter[filter.id]})
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: 4-WEEK ACTION BOARD (2x2 GRID ON DESKTOP, STACKED ON MOBILE) */}
        <section id="action-board" className="scroll-mt-24 space-y-5">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
                Section 02 · 4-Week Action Board
              </p>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Weekly Execution Milestones
              </h2>
              <p className="max-w-3xl text-sm text-slate-600">
                Track every Month 1 deliverable week by week, with clear status tags showing what is done, underway, or waiting on confirmation from your team.
              </p>
            </div>
            {statusFilter !== 'all' && (
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className="no-print self-start text-xs font-semibold text-emerald-700 underline underline-offset-4 hover:text-emerald-800 sm:self-auto"
              >
                Show all deliverables
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {weeks.map((week) => {
              const allWeekTasks = week.tasks || []
              const weekTotal = allWeekTasks.length
              const weekDone = allWeekTasks.filter(
                (t) => t.status === 'completed'
              ).length
              const weekPercent =
                weekTotal > 0 ? Math.round((weekDone / weekTotal) * 100) : 0
              const weekWaiting = allWeekTasks.filter(
                (t) => t.status === 'waiting-on-client'
              ).length

              const visibleTasks =
                statusFilter === 'all'
                  ? allWeekTasks
                  : allWeekTasks.filter((t) => t.status === statusFilter)

              return (
                <article
                  key={week.id || week.weekLabel}
                  className="print-break-avoid flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
                >
                  {/* Week Card Header & Mini Progress Bar */}
                  <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center rounded-md bg-slate-900 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                            {week.weekLabel}
                          </span>
                          {weekWaiting > 0 && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                              <AlertCircle className="h-3 w-3 text-amber-600" />
                              {weekWaiting} Waiting on You
                            </span>
                          )}
                        </div>
                        <h3 className="pt-1 text-base font-bold leading-snug text-slate-900">
                          {week.weekLabel}: {week.title}
                        </h3>
                      </div>

                      <div className="shrink-0 text-right tabular-nums">
                        <div className="text-xs font-extrabold text-slate-900">
                          {weekDone}/{weekTotal} done
                        </div>
                        <div className="text-[11px] font-semibold text-slate-500">
                          {weekPercent}%
                        </div>
                      </div>
                    </div>

                    {/* Mini Auto-Calculated Progress Bar */}
                    <div
                      className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200/80"
                      role="progressbar"
                      aria-valuenow={weekPercent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${week.weekLabel} completion`}
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-700 ease-out ${
                          weekPercent === 100
                            ? 'bg-emerald-600'
                            : weekDone > 0
                              ? 'bg-emerald-500'
                              : 'bg-slate-300'
                        }`}
                        style={{ width: `${weekPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Week Task List */}
                  <div className="flex flex-1 flex-col gap-2.5 p-5">
                    {visibleTasks.length > 0 ? (
                      visibleTasks.map((task) => {
                        const metaStyle = getStatusMeta(task.status)
                        const StatusIcon = metaStyle.icon
                        const isDone = task.status === 'completed'

                        return (
                          <div
                            key={task.id || task.title}
                            className={`flex items-start justify-between gap-3 rounded-xl border p-3.5 transition ${metaStyle.rowAccent}`}
                          >
                            <div className="flex items-start gap-2.5">
                              <StatusIcon
                                className={`mt-0.5 h-4 w-4 shrink-0 ${
                                  task.status === 'completed'
                                    ? 'text-emerald-600'
                                    : task.status === 'in-progress'
                                      ? 'text-blue-600'
                                      : task.status === 'waiting-on-client'
                                        ? 'text-amber-600'
                                        : 'text-slate-400'
                                }`}
                              />
                              <p
                                className={`text-xs leading-relaxed sm:text-[13px] ${
                                  isDone
                                    ? 'font-medium text-slate-700'
                                    : 'font-semibold text-slate-800'
                                }`}
                              >
                                {task.title}
                              </p>
                            </div>

                            <span
                              className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap ${metaStyle.pill}`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${metaStyle.dot}`}
                              />
                              {metaStyle.label}
                            </span>
                          </div>
                        )
                      })
                    ) : (
                      <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-6 text-center text-xs text-slate-500">
                        No deliverables in {week.weekLabel} match the selected filter.
                      </div>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* SECTION 03: FUTURE-READY PLACEHOLDER CARD */}
        {monthlySprint.socialSchedulePlaceholder && (
          <section id="social-schedule" className="scroll-mt-24">
            <div className="print-break-avoid rounded-2xl border-2 border-dashed border-slate-300 bg-slate-100/60 p-6 sm:p-8">
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-2xs">
                    <CalendarClock className="h-5 w-5" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-slate-800">
                        {monthlySprint.socialSchedulePlaceholder.title}
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-500">
                        <Instagram className="h-3 w-3" />
                        4:5 Feed Queue
                      </span>
                    </div>
                    <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
                      {monthlySprint.socialSchedulePlaceholder.note}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Live Progress Footer */}
      <footer className="mt-10 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
            <span className="font-semibold text-slate-800">
              {meta?.progressFooterText ||
                'Local SEO & Brand Growth Hub · Prepared for Good Days Play Cafe'}
            </span>
          </div>
          <span>
            {client?.address} · {client?.phone} · {client?.instagram}
          </span>
        </div>
      </footer>
    </div>
  )
}
