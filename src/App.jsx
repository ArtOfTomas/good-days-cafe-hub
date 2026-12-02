import { useEffect, useState } from 'react'
import { BarChart3, Palette } from 'lucide-react'
import clientData from './data/clientData.json'
import ExecutiveHeader from './components/ExecutiveHeader'
import ExecutiveScorecard from './components/ExecutiveScorecard'
import VisualProofSection from './components/VisualProofSection'
import DiagnosticAudit from './components/DiagnosticAudit'
import StrategyExplorer from './components/StrategyExplorer'
import MonthlyKpiFooter from './components/MonthlyKpiFooter'
import BrandKitPlaybook from './components/BrandKitPlaybook'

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

export default function App() {
  const [activeMode, setActiveMode] = useState('seo')

  const {
    meta,
    client,
    scorecard,
    visualProof,
    diagnosticAudit,
    strategy,
    monthlyKpis,
    brandKit,
  } = clientData

  useEffect(() => {
    if (activeMode === 'brand') {
      document.title = `${client?.shortName || 'Good Days Play Cafe'} — Brand Kit & Playbook`
    } else if (meta?.documentTitle) {
      document.title = meta.documentTitle
    }
  }, [activeMode, meta?.documentTitle, client?.shortName])

  function handlePrint() {
    window.print()
  }

  const isBrandMode = activeMode === 'brand'
  const quickNavItems = isBrandMode ? BRAND_QUICK_NAV : SEO_QUICK_NAV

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
            className={`grid grid-cols-1 gap-2 rounded-xl border p-1.5 sm:grid-cols-2 ${
              isBrandMode
                ? 'border-[#D2BD9D]/70 bg-white/75'
                : 'border-slate-200 bg-slate-100/90'
            }`}
          >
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
                  className={`hidden text-[11px] sm:block ${
                    activeMode === 'seo' ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  5-Section Visibility Audit, Local Grid &amp; 90-Day Roadmap
                </div>
              </div>
            </button>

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
                  className={`hidden text-[11px] sm:block ${
                    activeMode === 'brand' ? 'text-[#EBE5DC]/80' : 'text-slate-500'
                  }`}
                >
                  Interactive Brand Book, Palette, Typography &amp; Social Templates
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
      ) : (
        <BrandKitPlaybook
          brandKit={brandKit}
          client={client}
          meta={meta}
          onPrint={handlePrint}
        />
      )}
    </div>
  )
}
