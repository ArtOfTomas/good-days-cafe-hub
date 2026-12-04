import { useEffect, useState } from 'react'
import { BarChart3, ListChecks, Palette } from 'lucide-react'
import clientData from './data/clientData.json'
import ExecutiveHeader from './components/ExecutiveHeader'
import ExecutiveScorecard from './components/ExecutiveScorecard'
import VisualProofSection from './components/VisualProofSection'
import DiagnosticAudit from './components/DiagnosticAudit'
import StrategyExplorer from './components/StrategyExplorer'
import MonthlyKpiFooter from './components/MonthlyKpiFooter'
import BrandKitPlaybook from './components/BrandKitPlaybook'
import LiveProgressTracker from './components/LiveProgressTracker'
import ClientResourcesBar from './components/ClientResourcesBar'

const SEO_QUICK_NAV = [
  { href: '#scorecard', label: '01 · Scorecard' },
  { href: '#visual-proof', label: '02 · Grid & AI Proof' },
  { href: '#diagnostic-audit', label: '03 · Audit' },
  { href: '#strategy', label: '04 · Strategy & GEO' },
  { href: '#kpi-scorecard', label: '05 · Monthly KPIs' },
]

const BRAND_QUICK_NAV = [
  { href: '#brand-positioning', label: '01 · Positioning & Offers' },
  { href: '#brand-colors', label: '02 · Colour System' },
  { href: '#brand-typography', label: '03 · Typography & Rules' },
  { href: '#brand-social', label: '04 · Social Showcase' },
  { href: '#brand-feedback', label: '05 · Voice & Feedback' },
]

const PROGRESS_QUICK_NAV = [
  { href: '#sprint-overview', label: '01 · Sprint Overview' },
  { href: '#action-board', label: '02 · 4-Week Action Board' },
  { href: '#social-schedule', label: '03 · Social Schedule' },
]

export default function App() {
  const [activeMode, setActiveMode] = useState('seo')

  const {
    meta,
    client,
    resources,
    scorecard,
    visualProof,
    diagnosticAudit,
    strategy,
    monthlyKpis,
    brandKit,
    monthlySprint,
  } = clientData

  const waitingOnClientCount = (monthlySprint?.weeks || [])
    .flatMap((week) => week.tasks || [])
    .filter((task) => task.status === 'waiting-on-client').length

  useEffect(() => {
    if (activeMode === 'brand') {
      document.title = `${client?.shortName || 'Good Days Play Cafe'} · Brand Kit & Playbook`
    } else if (activeMode === 'progress') {
      document.title = `${client?.shortName || 'Good Days Play Cafe'} · Live Progress`
    } else if (meta?.documentTitle) {
      document.title = meta.documentTitle
    }
  }, [activeMode, meta?.documentTitle, client?.shortName])

  function handlePrint() {
    window.print()
  }

  const isBrandMode = activeMode === 'brand'
  const quickNavItems = isBrandMode
    ? BRAND_QUICK_NAV
    : activeMode === 'progress'
      ? PROGRESS_QUICK_NAV
      : SEO_QUICK_NAV

  return (
    <div
      className={`min-h-screen transition-colors ${
        isBrandMode ? 'bg-[#FAF8F4] text-[#3F4438]' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Shared Client Header */}
      <ExecutiveHeader
        meta={meta}
        client={client}
        activeMode={activeMode}
        onPrint={handlePrint}
      />

      {/* Persistent Walkthrough Video & Client Resources Bar (stays mounted across all 3 tabs) */}
      <ClientResourcesBar resources={resources} isBrandMode={isBrandMode} />

      {/* Top-Level Mode Switcher right below the Client Header (hidden in print) */}
      <div
        className={`no-print border-b transition-colors ${
          isBrandMode
            ? 'border-[#D2BD9D]/55 bg-[#EBE5DC]/75'
            : 'border-slate-200 bg-white'
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Client Growth Hub Mode Switcher"
            className={`grid grid-cols-1 gap-2 rounded-xl border p-1.5 sm:grid-cols-3 ${
              isBrandMode
                ? 'border-[#D2BD9D]/70 bg-white/75'
                : 'border-slate-200 bg-slate-100/90'
            }`}
          >
            {/* Tab 1: SEO & AI Growth */}
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'seo'}
              onClick={() => setActiveMode('seo')}
              className={`flex cursor-pointer items-center justify-center gap-2.5 rounded-lg px-4 py-2.5 text-left transition ${
                activeMode === 'seo'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-white/80 hover:text-slate-900'
              }`}
            >
              <BarChart3
                className={`h-4 w-4 shrink-0 ${
                  activeMode === 'seo' ? 'text-emerald-400' : 'text-slate-500'
                }`}
              />
              <div className="min-w-0">
                <div className="text-sm font-bold leading-tight">
                  SEO &amp; AI Growth
                </div>
                <div
                  className={`hidden truncate text-[11px] lg:block ${
                    activeMode === 'seo' ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  Visibility Audit, Local Grid &amp; 90-Day Plan
                </div>
              </div>
            </button>

            {/* Tab 2: Brand Kit & Playbook */}
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'brand'}
              onClick={() => setActiveMode('brand')}
              className={`flex cursor-pointer items-center justify-center gap-2.5 rounded-lg px-4 py-2.5 text-left transition ${
                activeMode === 'brand'
                  ? 'bg-[#575D4E] text-[#EBE5DC] shadow-xs'
                  : 'text-slate-600 hover:bg-white/80 hover:text-slate-900'
              }`}
            >
              <Palette
                className={`h-4 w-4 shrink-0 ${
                  activeMode === 'brand' ? 'text-[#D2BD9D]' : 'text-slate-500'
                }`}
              />
              <div className="min-w-0">
                <div className="text-sm font-bold leading-tight">
                  Brand Kit &amp; Playbook
                </div>
                <div
                  className={`hidden truncate text-[11px] lg:block ${
                    activeMode === 'brand' ? 'text-[#EBE5DC]/80' : 'text-slate-500'
                  }`}
                >
                  Brand Book, Palette &amp; Social Templates
                </div>
              </div>
            </button>

            {/* Tab 3: Live Progress */}
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'progress'}
              onClick={() => setActiveMode('progress')}
              className={`flex cursor-pointer items-center justify-center gap-2.5 rounded-lg px-4 py-2.5 text-left transition ${
                activeMode === 'progress'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-white/80 hover:text-slate-900'
              }`}
            >
              <ListChecks
                className={`h-4 w-4 shrink-0 ${
                  activeMode === 'progress' ? 'text-emerald-400' : 'text-slate-500'
                }`}
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-sm font-bold leading-tight">
                  <span>Live Progress</span>
                  {waitingOnClientCount > 0 && (
                    <span
                      className={`inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                        activeMode === 'progress'
                          ? 'bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/40'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                      title={`${waitingOnClientCount} items waiting on your confirmation`}
                    >
                      {waitingOnClientCount}
                    </span>
                  )}
                </div>
                <div
                  className={`hidden truncate text-[11px] lg:block ${
                    activeMode === 'progress' ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  Monthly Sprint &amp; Execution Tracker
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Sticky Section Jump Navigation (hidden in print) */}
      <nav
        aria-label="Section navigation"
        className={`no-print sticky top-0 z-30 border-b backdrop-blur-md transition-colors ${
          isBrandMode
            ? 'border-[#D2BD9D]/50 bg-[#FAF8F4]/92'
            : 'border-slate-200/90 bg-white/90'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8">
          {quickNavItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                isBrandMode
                  ? 'text-[#575D4E]/80 hover:bg-[#EBE5DC] hover:text-[#575D4E]'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Active Mode Content */}
      {activeMode === 'seo' ? (
        <>
          <main className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:space-y-14 sm:px-6 sm:py-10 lg:px-8">
            <ExecutiveScorecard scorecard={scorecard} />
            <VisualProofSection visualProof={visualProof} />
            <DiagnosticAudit diagnosticAudit={diagnosticAudit} />
            <StrategyExplorer strategy={strategy} />
          </main>

          <MonthlyKpiFooter
            monthlyKpis={monthlyKpis}
            meta={meta}
            client={client}
          />
        </>
      ) : activeMode === 'brand' ? (
        <BrandKitPlaybook
          brandKit={brandKit}
          client={client}
          meta={meta}
          onPrint={handlePrint}
        />
      ) : (
        <LiveProgressTracker
          monthlySprint={monthlySprint}
          client={client}
          meta={meta}
        />
      )}
    </div>
  )
}
