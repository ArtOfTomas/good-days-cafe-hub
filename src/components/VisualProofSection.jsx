import { useState } from 'react'
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Expand,
  Link2,
  Map as MapIcon,
  Sparkles,
  Star,
  Trophy,
  X,
} from 'lucide-react'

function getKpiToneClasses(tone) {
  switch (tone) {
    case 'emerald':
      return 'border-emerald-200 bg-emerald-50/50 text-emerald-700'
    case 'rose':
      return 'border-rose-200 bg-rose-50/50 text-rose-700'
    case 'amber':
      return 'border-amber-200 bg-amber-50/50 text-amber-800'
    default:
      return 'border-slate-200 bg-slate-50 text-slate-800'
  }
}

export default function VisualProofSection({ visualProof }) {
  const [imgError, setImgError] = useState(false)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)

  if (!visualProof) return null
  const { heatmap, aiVisibility, competitors } = visualProof
  const competitorItems = competitors?.items || []
  const promptWins = aiVisibility?.promptWins || []

  return (
    <section id="visual-proof" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col gap-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
          Section 02 · Visual Diagnostic Proof
        </p>
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          {visualProof.sectionTitle}
        </h2>
        {visualProof.sectionSubtitle && (
          <p className="max-w-3xl text-sm text-slate-600">
            {visualProof.sectionSubtitle}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT: Local Search Grid Heat Map */}
        <div className="print-break-avoid flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <MapIcon className="h-4 w-4 text-slate-700" />
              <h3 className="text-sm font-bold text-slate-900">
                {heatmap?.title || 'Google Maps Local Search Grid'}
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs tabular-nums">
              {heatmap?.top3Share && (
                <span className="rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 font-semibold text-rose-700">
                  Top-3 Share: {heatmap.top3Share}
                </span>
              )}
              {heatmap?.avgRank && (
                <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-semibold text-slate-700">
                  Avg Rank: {heatmap.avgRank}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-1 flex-col p-5">
            {heatmap?.queryLabel && (
              <p className="mb-3 text-xs font-medium text-slate-500">
                {heatmap.queryLabel}
              </p>
            )}

            {/* Heatmap Image Frame */}
            <div className="group relative overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              {heatmap?.imagePath && !imgError ? (
                <>
                  <img
                    src={heatmap.imagePath}
                    alt={`${heatmap?.title || 'Local Search Grid'} — ${heatmap?.gridCenter || ''}`}
                    onError={() => setImgError(true)}
                    className="h-auto w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(true)}
                    className="no-print absolute right-3 top-3 inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-slate-900/85 px-2.5 py-1.5 text-xs font-semibold text-white opacity-90 shadow-sm backdrop-blur-xs transition hover:bg-slate-900 group-hover:opacity-100"
                  >
                    <Expand className="h-3.5 w-3.5" />
                    <span>Expand</span>
                  </button>
                </>
              ) : (
                <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 p-6 text-center text-slate-500">
                  <MapIcon className="h-8 w-8 text-slate-400" />
                  <p className="text-sm font-semibold text-slate-700">
                    Heat Map Visual Not Loaded
                  </p>
                  <p className="max-w-xs text-xs text-slate-500">
                    Place the geo-grid scan at{' '}
                    <code className="rounded bg-slate-200 px-1 py-0.5 text-slate-800">
                      public{heatmap?.imagePath || '/heatmap.png'}
                    </code>{' '}
                    to display it here.
                  </p>
                </div>
              )}
            </div>

            {/* BrightLocal 4-Color Grid Legend */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-slate-500">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  Rank #1–3
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  Rank #4–10
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
                  Rank #11–20
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                  Over 20
                </span>
              </div>
              {heatmap?.gridCenter && (
                <span className="text-slate-400">{heatmap.gridCenter}</span>
              )}
            </div>

            {/* Drop-Off Caption */}
            <div className="mt-4 rounded-lg border border-amber-200/80 bg-amber-50/50 p-3.5">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div className="space-y-1">
                  {heatmap?.captionTitle && (
                    <p className="text-xs font-bold text-slate-900">
                      {heatmap.captionTitle}
                    </p>
                  )}
                  <p className="text-xs leading-relaxed text-slate-700">
                    {heatmap?.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Local AI Visibility Breakdown & Prompt Wins vs Gaps */}
        <div className="print-break-avoid flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs lg:col-span-6">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <Bot className="h-4 w-4 text-emerald-700" />
              <h3 className="text-sm font-bold text-slate-900">
                {aiVisibility?.title || 'Local AI Visibility Breakdown'}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
              <Sparkles className="h-3 w-3" />
              GEO Audit
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              {/* 4 Key AI Metrics */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {(aiVisibility?.kpis || []).map((kpi) => (
                  <div
                    key={kpi.label}
                    className={`rounded-lg border p-3 text-center ${getKpiToneClasses(kpi.tone)}`}
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wider opacity-80">
                      {kpi.label}
                    </div>
                    <div className="mt-1 text-xl font-extrabold tracking-tight tabular-nums">
                      {kpi.value}
                    </div>
                  </div>
                ))}
              </div>

              {aiVisibility?.subNote && (
                <p className="mt-3 text-xs font-medium text-slate-500">
                  {aiVisibility.subNote}
                </p>
              )}

              {/* Prompt Wins */}
              {promptWins.length > 0 && (
                <div className="mt-5">
                  <div className="mb-2.5 flex items-center justify-between">
                    <h4 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      {aiVisibility?.promptWinsTitle || 'Strong Local Prompt Wins'}
                    </h4>
                    <span className="text-[11px] font-medium text-slate-400">
                      Verified Prompt Score
                    </span>
                  </div>

                  <div className="space-y-2">
                    {promptWins.map((item) => (
                      <div
                        key={item.prompt}
                        className="flex items-center justify-between gap-3 rounded-lg border border-emerald-200/80 bg-emerald-50/40 px-3 py-2.5"
                      >
                        <span className="text-xs font-medium text-slate-800">
                          &ldquo;{item.prompt}&rdquo;
                        </span>
                        <span className="shrink-0 rounded-md border border-emerald-200 bg-white px-2 py-0.5 text-xs font-extrabold text-emerald-700 tabular-nums">
                          {item.score}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Unbranded Gaps Callout */}
              {aiVisibility?.promptGap && (
                <div className="mt-4 rounded-lg border border-rose-200/80 bg-rose-50/40 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-bold text-rose-900">
                      {aiVisibility.promptGap.title}
                    </h4>
                    <span className="shrink-0 rounded-md border border-rose-200 bg-white px-2 py-0.5 text-xs font-bold text-rose-700 tabular-nums">
                      {aiVisibility.promptGap.scoreRange}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    {aiVisibility.promptGap.detail}
                  </p>
                </div>
              )}
            </div>

            {/* Executive AI Takeaway */}
            {aiVisibility?.summaryNote && (
              <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
                <span className="font-bold text-slate-900">
                  Local AI Citation Leaders:{' '}
                </span>
                {aiVisibility.summaryNote}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* FULL-WIDTH: Local Competitors List (BrightLocal Maps Competitors) */}
      {competitorItems.length > 0 && (
        <div className="print-break-avoid overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
            <div>
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-slate-700" />
                <h3 className="text-sm font-bold text-slate-900">
                  {competitors.title}
                </h3>
              </div>
              {competitors.subtitle && (
                <p className="mt-0.5 text-xs text-slate-500">
                  {competitors.subtitle}
                </p>
              )}
            </div>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-600">
              BrightLocal Grid Benchmark
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-white text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="w-12 py-3 pl-5 pr-2">#</th>
                  <th className="px-3 py-3">Local Play Cafe Competitor</th>
                  <th className="px-3 py-3 text-right">Maps Avg Rank</th>
                  <th className="px-3 py-3 text-right">Google Rating &amp; Reviews</th>
                  <th className="py-3 pl-3 pr-5 text-right">Domain Authority &amp; Links</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {competitorItems.map((comp) => {
                  const isClient = Boolean(comp.isClient)
                  return (
                    <tr
                      key={comp.name}
                      className={
                        isClient
                          ? 'bg-emerald-50/60 font-semibold'
                          : 'transition-colors hover:bg-slate-50/70'
                      }
                    >
                      <td className="py-3.5 pl-5 pr-2 tabular-nums">
                        <span
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold ${
                            isClient
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {comp.rankIndex}
                        </span>
                      </td>
                      <td className="px-3 py-3.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={
                              isClient
                                ? 'font-bold text-slate-900'
                                : 'font-medium text-slate-800'
                            }
                          >
                            {comp.name}
                          </span>
                          {isClient && (
                            <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                              YOU
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5 text-right tabular-nums">
                        <span
                          className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-bold ${
                            isClient
                              ? 'border-amber-200 bg-amber-50 text-amber-800'
                              : 'border-slate-200 bg-slate-50 text-slate-800'
                          }`}
                        >
                          Avg Rank {comp.avgRank}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5 text-right text-xs text-slate-700 tabular-nums">
                        <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {comp.rating}
                        </span>{' '}
                        <span className="text-slate-500">({comp.reviews})</span>
                      </td>
                      <td className="whitespace-nowrap py-3.5 pl-3 pr-5 text-right text-xs tabular-nums">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                          <Link2 className="h-3.5 w-3.5 text-slate-400" />
                          {comp.da}
                        </span>{' '}
                        <span className="text-slate-500">({comp.links})</span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Lightbox Modal for Full-Screen Heatmap Inspection */}
      {isLightboxOpen && heatmap?.imagePath && !imgError && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
          onClick={() => setIsLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Expanded Local Search Grid Heatmap"
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
              <div>
                <h4 className="text-sm font-bold text-slate-900">
                  {heatmap.title}
                </h4>
                <p className="text-xs text-slate-500">{heatmap.queryLabel}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
                aria-label="Close expanded heatmap"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[78vh] overflow-auto bg-slate-100 p-4">
              <img
                src={heatmap.imagePath}
                alt={heatmap.title}
                className="mx-auto max-h-[72vh] w-auto rounded-lg border border-slate-200 shadow-sm"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
