import { useState } from 'react'
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FolderOpen,
  PlayCircle,
} from 'lucide-react'

export default function ClientResourcesBar({ resources, isBrandMode = false }) {
  const [isExpanded, setIsExpanded] = useState(false)

  const introVideoUrl = resources?.introVideoUrl?.trim() || ''
  const clientFolderUrl = resources?.clientFolderUrl?.trim() || ''
  const hasVideo = Boolean(introVideoUrl)
  const hasFolder = Boolean(clientFolderUrl)

  if (!hasVideo && !hasFolder) return null

  const videoTitle =
    resources?.videoTitle || 'Welcome Walkthrough: Your Growth Hub & Next Steps'
  const folderButtonLabel =
    resources?.folderButtonLabel || 'Open Your Brand & Posts Folder'

  return (
    <section
      aria-label="Walkthrough Video and Client Resources"
      className={`no-print print:hidden border-b transition-colors ${
        isBrandMode
          ? 'border-[#D2BD9D]/55 bg-[#FAF8F4]'
          : 'border-slate-200 bg-slate-50/85'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6 lg:px-8">
        <div
          className={`overflow-hidden rounded-xl border shadow-2xs transition-colors ${
            isBrandMode
              ? 'border-[#D2BD9D]/70 bg-white'
              : 'border-slate-200/90 bg-white'
          }`}
        >
          {/* Always-Visible Header Bar */}
          <div className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            {/* Left: Icon + Title + Subtitle */}
            <div className="flex items-start gap-3 sm:items-center">
              <span
                className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg sm:mt-0 ${
                  isBrandMode
                    ? 'bg-[#EBE5DC] text-[#575D4E]'
                    : 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80'
                }`}
              >
                {hasVideo ? (
                  <PlayCircle className="h-5 w-5" />
                ) : (
                  <FolderOpen className="h-5 w-5" />
                )}
              </span>

              <div className="min-w-0">
                <h2
                  className={`text-sm font-bold leading-snug ${
                    isBrandMode ? 'text-[#575D4E]' : 'text-slate-900'
                  }`}
                >
                  {hasVideo ? videoTitle : 'Client Brand Assets & Resources'}
                </h2>
                <p
                  className={`mt-0.5 text-xs ${
                    isBrandMode ? 'text-[#575D4E]/75' : 'text-slate-500'
                  }`}
                >
                  {hasVideo
                    ? 'Watch a quick walkthrough while exploring your dashboard tabs below'
                    : 'Access all your 4:5 social creatives, logos, and brand assets in one place.'}
                </p>
              </div>
            </div>

            {/* Right: Video Toggle & Always-Visible Folder Link */}
            <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
              {hasVideo && (
                <button
                  type="button"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  aria-expanded={isExpanded}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold shadow-2xs transition active:scale-[0.99] ${
                    isBrandMode
                      ? 'bg-[#575D4E] text-[#EBE5DC] hover:bg-[#494E41]'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  <PlayCircle className="h-3.5 w-3.5" />
                  <span>{isExpanded ? 'Hide Video' : 'Watch Walkthrough'}</span>
                  {isExpanded ? (
                    <ChevronUp className="h-3.5 w-3.5 opacity-80" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5 opacity-80" />
                  )}
                </button>
              )}

              {hasFolder && (
                <a
                  href={clientFolderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                    isBrandMode
                      ? 'border-[#D2BD9D] bg-[#EBE5DC]/65 text-[#575D4E] hover:bg-[#EBE5DC]'
                      : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <FolderOpen className="h-3.5 w-3.5 shrink-0 opacity-80" />
                  <span>{folderButtonLabel}</span>
                  <ExternalLink className="h-3 w-3 shrink-0 opacity-65" />
                </a>
              )}
            </div>
          </div>

          {/* Collapsible Expanded Video Body */}
          {hasVideo && isExpanded && (
            <div
              className={`border-t px-4 py-5 sm:px-6 ${
                isBrandMode
                  ? 'border-[#EBE5DC] bg-[#FAF8F4]/80'
                  : 'border-slate-100 bg-slate-50/70'
              }`}
            >
              <div className="mx-auto max-w-3xl space-y-4">
                <div className="aspect-video w-full overflow-hidden rounded-xl bg-slate-900 shadow-xs">
                  <iframe
                    src={introVideoUrl}
                    title={videoTitle}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full rounded-xl border border-slate-200"
                  />
                </div>

                {/* Helper Note + Folder Action */}
                <div
                  className={`flex flex-col items-start justify-between gap-3 rounded-xl border px-4 py-3 sm:flex-row sm:items-center ${
                    isBrandMode
                      ? 'border-[#D2BD9D]/60 bg-white'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <p
                    className={`text-xs leading-relaxed ${
                      isBrandMode ? 'text-[#575D4E]/85' : 'text-slate-600'
                    }`}
                  >
                    Access all your 4:5 social creatives, logos, and brand assets in one place.
                  </p>

                  {hasFolder && (
                    <a
                      href={clientFolderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                        isBrandMode
                          ? 'border-[#575D4E] bg-[#575D4E] text-[#EBE5DC] hover:bg-[#494E41]'
                          : 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                      }`}
                    >
                      <FolderOpen className="h-3.5 w-3.5 shrink-0" />
                      <span>{folderButtonLabel}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 opacity-75" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
