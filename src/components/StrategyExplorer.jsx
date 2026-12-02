import { useMemo, useState } from 'react'
import {
  ArrowUpDown,
  CalendarRange,
  Check,
  Cpu,
  FileSpreadsheet,
  MapPin,
  Wrench,
} from 'lucide-react'

const TABS = [
  {
    id: 'money-pages',
    label: 'Money-Page Keyword Map',
    shortLabel: 'Keyword Map',
    icon: FileSpreadsheet,
  },
  {
    id: 'locations',
    label: 'Target Postcodes',
    shortLabel: 'Target Postcodes',
    icon: MapPin,
  },
  {
    id: 'roadmap',
    label: '90-Day Roadmap',
    shortLabel: '90-Day Roadmap',
    icon: CalendarRange,
  },
]

function getTierBadgeStyle(color) {
  switch (color) {
    case 'emerald':
      return 'border-emerald-200 bg-emerald-50 text-emerald-800'
    case 'amber':
      return 'border-amber-200 bg-amber-50 text-amber-800'
    default:
      return 'border-slate-200 bg-slate-100 text-slate-800'
  }
}

export default function StrategyExplorer({ strategy }) {
  const [activeTab, setActiveTab] = useState('money-pages')
  const [sortConfig, setSortConfig] = useState({
    key: 'priorityRank',
    direction: 'asc',
  })
  const [priorityFilter, setPriorityFilter] = useState('ALL')

  const moneyPages = strategy?.moneyPages || []
  const targetLocations = strategy?.targetLocations || []
  const roadmap = strategy?.roadmap || []

  const priorityOptions = useMemo(() => {
    const unique = Array.from(
      new Set(moneyPages.map((p) => p.priority))
    ).filter(Boolean)
    return ['ALL', ...unique]
  }, [moneyPages])

  const sortedMoneyPages = useMemo(() => {
    const filtered =
      priorityFilter === 'ALL'
        ? moneyPages
        : moneyPages.filter((row) => row.priority === priorityFilter)

    return [...filtered].sort((a, b) => {
      const { key, direction } = sortConfig
      const mult = direction === 'asc' ? 1 : -1

      if (key === 'priorityRank') {
        return ((Number(a[key]) || 0) - (Number(b[key]) || 0)) * mult
      }
      return String(a[key] || '').localeCompare(String(b[key] || '')) * mult
    })
  }, [moneyPages, priorityFilter, sortConfig])

  function handleSort(key) {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }))
  }

  if (!strategy) return null

  return (
    <section id="strategy" className="scroll-mt-24 space-y-6">
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
          Section 04 · Interactive Strategy Explorer
        </p>
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          {strategy.sectionTitle}
        </h2>
        {strategy.sectionSubtitle && (
          <p className="max-w-3xl text-sm text-slate-600">
            {strategy.sectionSubtitle}
          </p>
        )}
      </div>

      {/* Interactive Tab Bar */}
      <div className="no-print overflow-x-auto pb-1">
        <div
          className="inline-flex min-w-full rounded-xl border border-slate-200 bg-slate-100/90 p-1 sm:min-w-0"
          role="tablist"
          aria-label="Strategy Explorer Tabs"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-xs font-semibold transition sm:flex-initial sm:text-sm ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    isActive ? 'text-emerald-600' : 'text-slate-400'
                  }`}
                />
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* TAB 1: Money-Page Keyword Map */}
      <div
        className={
          activeTab === 'money-pages'
            ? 'block'
            : 'hidden print-only print-break-before'
        }
      >
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Money-Page Keyword &amp; Commercial Architecture
              </h3>
              <p className="text-xs text-slate-500">
                Dedicated landing paths connecting Tempe play sessions, brunch, family dinners, and kids birthday hire.
              </p>
            </div>

            <div className="no-print flex items-center gap-1.5">
              {priorityOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setPriorityFilter(opt)}
                  className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold transition ${
                    priorityFilter === opt
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {opt === 'ALL' ? 'All Priorities' : opt}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-white text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3 pl-5 pr-3">
                    <button
                      type="button"
                      onClick={() => handleSort('priorityRank')}
                      className="inline-flex cursor-pointer items-center gap-1 hover:text-slate-900"
                    >
                      Priority
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-3 py-3">
                    <button
                      type="button"
                      onClick={() => handleSort('service')}
                      className="inline-flex cursor-pointer items-center gap-1 hover:text-slate-900"
                    >
                      Commercial Offering
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-3 py-3">Primary Keyword</th>
                  <th className="px-3 py-3">Supporting Keywords</th>
                  <th className="px-3 py-3">Audit Context</th>
                  <th className="py-3 pl-3 pr-5">Target URL</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {sortedMoneyPages.map((row) => {
                  const isP1 = row.priority === 'P1'
                  return (
                    <tr
                      key={row.service}
                      className="align-top transition-colors hover:bg-slate-50/70"
                    >
                      <td className="whitespace-nowrap py-3.5 pl-5 pr-3">
                        <span
                          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-bold ${
                            isP1
                              ? 'border-slate-900 bg-slate-900 text-white'
                              : 'border-slate-200 bg-slate-100 text-slate-700'
                          }`}
                        >
                          {row.priority}
                        </span>
                      </td>
                      <td className="px-3 py-3.5 font-bold text-slate-900">
                        {row.service}
                      </td>
                      <td className="px-3 py-3.5">
                        <span className="inline-block rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-800">
                          {row.primaryKeyword}
                        </span>
                      </td>
                      <td className="px-3 py-3.5">
                        <div className="flex max-w-xs flex-wrap gap-1.5">
                          {(row.secondaryKeywords || []).map((kw) => (
                            <span
                              key={kw}
                              className="inline-block rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                            >
                              {kw}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-3 py-3.5">
                        <span className="inline-block rounded-md border border-emerald-200/80 bg-emerald-50/60 px-2 py-1 text-[11px] font-semibold text-emerald-800">
                          {row.verifiedNote}
                        </span>
                      </td>
                      <td className="py-3.5 pl-3 pr-5 whitespace-nowrap">
                        <code className="rounded bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-700">
                          {row.targetUrl}
                        </code>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* TAB 2: Target Postcodes */}
      <div
        className={
          activeTab === 'locations'
            ? 'block'
            : 'hidden print-only mt-6'
        }
      >
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Target Postcodes &amp; Inner West Catchment Suburbs
              </h3>
              <p className="text-xs text-slate-500">
                Prioritized suburbs radiating from 880 Princes Hwy, Tempe to defend #2–#3 local pins and recover wider Inner West &amp; southern rankings.
              </p>
            </div>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 tabular-nums">
              {targetLocations.reduce(
                (acc, group) => acc + (group.suburbs?.length || 0),
                0
              )}{' '}
              Priority Suburb Zones
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {targetLocations.map((group) => (
              <div
                key={group.tier}
                className="print-break-avoid rounded-xl border border-slate-200 bg-slate-50/50 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${getTierBadgeStyle(group.badgeColor)}`}
                  >
                    {group.tier}
                  </span>
                </div>

                {group.radiusNote && (
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    {group.radiusNote}
                  </p>
                )}

                <div className="mt-3.5 flex flex-wrap gap-2">
                  {(group.suburbs || []).map((suburb) => (
                    <span
                      key={`${suburb.name}-${suburb.postcode}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-800 shadow-2xs"
                    >
                      <span>{suburb.name}</span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-bold text-slate-500 tabular-nums">
                        {suburb.postcode}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TAB 3: 90-Day Roadmap */}
      <div
        className={
          activeTab === 'roadmap'
            ? 'block'
            : 'hidden print-only mt-6 print-break-before'
        }
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {roadmap.map((phase, index) => (
            <div
              key={phase.month}
              className="print-break-avoid flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
            >
              {/* Phase Header */}
              <div className="border-b border-slate-200 bg-slate-900 px-5 py-4 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                    {phase.month}
                  </span>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-slate-200 tabular-nums">
                    Days {index * 30 + 1}–{(index + 1) * 30}
                  </span>
                </div>
                <h3 className="mt-1.5 text-base font-bold leading-snug text-white">
                  {phase.phaseTitle}
                </h3>
              </div>

              {/* Phase Workstreams */}
              <div className="flex flex-1 flex-col justify-between space-y-5 p-5">
                <div className="space-y-5">
                  <div>
                    <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700">
                      <Wrench className="h-3.5 w-3.5 text-slate-500" />
                      <span>Technical, GBP &amp; Operational Sync</span>
                    </div>
                    <ul className="space-y-2">
                      {(phase.technicalTasks || []).map((task) => (
                        <li
                          key={task}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                        >
                          <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                            <Check className="h-2.5 w-2.5" />
                          </span>
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-slate-100 pt-4">
                    <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
                      <Cpu className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Content, Reviews &amp; AI Search (GEO)</span>
                    </div>
                    <ul className="space-y-2">
                      {(phase.contentAiTasks || []).map((task) => (
                        <li
                          key={task}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                        >
                          <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                            <Check className="h-2.5 w-2.5" />
                          </span>
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {phase.outcome && (
                  <div className="rounded-lg border border-emerald-200/80 bg-emerald-50/50 p-3 text-xs leading-relaxed text-slate-700">
                    <span className="font-bold text-emerald-800">
                      Target Milestone:{' '}
                    </span>
                    {phase.outcome}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
