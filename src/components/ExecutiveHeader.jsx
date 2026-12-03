import {
  Calendar,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  Phone,
  PlayCircle,
  Printer,
  ShieldCheck,
  Star,
} from 'lucide-react'

function normalizeLoomUrl(url) {
  if (!url || typeof url !== 'string') return ''
  const trimmed = url.trim()
  if (!trimmed) return ''
  if (trimmed.includes('loom.com/share/')) {
    return trimmed.replace('loom.com/share/', 'loom.com/embed/')
  }
  return trimmed
}

export default function ExecutiveHeader({ meta, client, activeMode = 'seo', onPrint }) {
  const loomSrc = normalizeLoomUrl(client?.loomEmbedUrl)
  const isBrandMode = activeMode === 'brand'
  const isProgressMode = activeMode === 'progress'
  const badgeText = isBrandMode
    ? meta?.brandReportTitle || 'Brand Book & Social Playbook'
    : isProgressMode
      ? meta?.progressReportTitle || 'Monthly Sprint & Execution Tracker'
      : meta?.seoReportTitle || 'Local SEO & AI Visibility Growth Brief'
  const printButtonText = isBrandMode
    ? 'Export Brand Kit PDF'
    : isProgressMode
      ? 'Export Sprint PDF'
      : 'Export PDF / Print Brief'

  return (
    <header
      className={`border-b print-shadow-none transition-colors ${
        isBrandMode
          ? 'border-[#D2BD9D]/45 bg-[#EBE5DC]/45'
          : 'border-slate-200 bg-white'
      }`}
    >
      {/* Top Agency Utility Strip (hidden in print) */}
      <div
        className={`no-print border-b text-white transition-colors ${
          isBrandMode
            ? 'border-[#575D4E]/80 bg-[#575D4E]'
            : 'border-slate-100 bg-slate-900'
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex h-6 w-6 items-center justify-center rounded-md ring-1 ${
                isBrandMode
                  ? 'bg-[#EBE5DC]/15 text-[#EBE5DC] ring-[#EBE5DC]/30'
                  : 'bg-emerald-500/20 text-emerald-400 ring-emerald-500/30'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
            </span>
            <span className="text-xs font-semibold tracking-wide text-white">
              {meta?.agencyName || 'Local SEO & Brand Growth Hub'}
            </span>
            {meta?.agencyTagline && (
              <span
                className={`hidden text-xs sm:inline ${
                  isBrandMode ? 'text-[#EBE5DC]/75' : 'text-slate-400'
                }`}
              >
                · {meta.agencyTagline}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-200">
            {meta?.reportDate && (
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Calendar className="h-3.5 w-3.5 opacity-75" />
                {meta.reportDate}
              </span>
            )}
            <button
              type="button"
              onClick={onPrint}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold shadow-xs transition active:scale-[0.99] ${
                isBrandMode
                  ? 'bg-[#EBE5DC] text-[#575D4E] hover:bg-white'
                  : 'bg-white text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{printButtonText}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Client Header Block */}
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                  isBrandMode
                    ? 'border-[#575D4E]/20 bg-[#C6D0BA]/45 text-[#575D4E]'
                    : 'border-slate-200 bg-slate-50 text-slate-600'
                }`}
              >
                {badgeText}
              </span>
              {client?.reviewsBadge && (
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold tabular-nums ${
                    isBrandMode
                      ? 'border-[#D2BD9D] bg-white/85 text-[#575D4E]'
                      : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  }`}
                >
                  <Star
                    className={`h-3.5 w-3.5 ${
                      isBrandMode
                        ? 'fill-[#D2BD9D] text-[#D2BD9D]'
                        : 'fill-emerald-600 text-emerald-600'
                    }`}
                  />
                  <span>{client.reviewsBadge}</span>
                </span>
              )}
            </div>

            <div>
              {meta?.preparedForLabel && (
                <p
                  className={`text-xs font-medium uppercase tracking-widest ${
                    isBrandMode ? 'text-[#575D4E]/70' : 'text-slate-400'
                  }`}
                >
                  {meta.preparedForLabel}
                </p>
              )}
              <h1
                className={`mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl ${
                  isBrandMode ? 'font-brand-display text-[#575D4E]' : 'text-slate-900'
                }`}
              >
                {client?.name}
              </h1>
              {client?.category && (
                <p
                  className={`mt-1 text-sm font-medium ${
                    isBrandMode ? 'font-brand-body text-[#575D4E]/80' : 'text-slate-500'
                  }`}
                >
                  {client.category}
                </p>
              )}
            </div>

            {/* Client Contact & Location Metadata Bar */}
            <div
              className={`flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs sm:text-sm ${
                isBrandMode ? 'text-[#575D4E]/90' : 'text-slate-600'
              }`}
            >
              {client?.address && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 opacity-70" />
                  <span>{client.address}</span>
                </span>
              )}
              {client?.phone && (
                <a
                  href={client.phoneHref || `tel:${client.phone}`}
                  className="inline-flex items-center gap-1.5 font-medium transition hover:underline"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 opacity-70" />
                  <span className="tabular-nums">{client.phone}</span>
                </a>
              )}
              {client?.email && (
                <a
                  href={`mailto:${client.email}`}
                  className="inline-flex items-center gap-1.5 font-medium transition hover:underline"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 opacity-70" />
                  <span>{client.email}</span>
                </a>
              )}
              {client?.websiteUrl && (
                <a
                  href={client.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold underline decoration-current/30 underline-offset-4 transition hover:opacity-80"
                >
                  <span>{client.websiteDisplay || client.websiteUrl}</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                </a>
              )}
              {client?.instagram && (
                <a
                  href={client.instagramUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium transition hover:underline"
                >
                  <Instagram className="h-3.5 w-3.5 shrink-0 opacity-70" />
                  <span>{client.instagram}</span>
                </a>
              )}
            </div>
          </div>

          {/* Quick Print / Export Action Button */}
          <div className="no-print flex items-center gap-2 lg:pb-1">
            <button
              type="button"
              onClick={onPrint}
              className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold shadow-xs transition sm:w-auto ${
                isBrandMode
                  ? 'border-[#575D4E] bg-[#575D4E] text-[#EBE5DC] hover:bg-[#494E41]'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50'
              }`}
            >
              <Printer className="h-4 w-4" />
              <span>{printButtonText}</span>
            </button>
          </div>
        </div>

        {/* Optional Loom Walkthrough Card (only in SEO mode if configured) */}
        {!isBrandMode && loomSrc && (
          <div className="no-print mt-7 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70">
            <div className="grid grid-cols-1 items-center gap-5 p-4 sm:p-5 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-2.5">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  <PlayCircle className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Executive Video Brief</span>
                  {client?.loomDuration && (
                    <span className="ml-1 text-slate-300 tabular-nums">
                      · {client.loomDuration}
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  {client?.loomTitle || '2-Minute Strategy Walkthrough'}
                </h2>
                {client?.loomSubtitle && (
                  <p className="text-sm leading-relaxed text-slate-600">
                    {client.loomSubtitle}
                  </p>
                )}
              </div>

              <div className="lg:col-span-7">
                <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-900 shadow-xs">
                  <iframe
                    src={loomSrc}
                    title={client?.loomTitle || 'Loom Executive Walkthrough'}
                    frameBorder="0"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
