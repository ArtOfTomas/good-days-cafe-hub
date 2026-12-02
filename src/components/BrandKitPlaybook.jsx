import { useState } from 'react'
import {
  BookOpen,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  Coffee,
  Copy,
  Expand,
  Heart,
  Instagram,
  LayoutGrid,
  Mail,
  MapPin,
  MessageSquare,
  Palette,
  Phone,
  Printer,
  Shield,
  ShieldCheck,
  Sparkles,
  Type,
  Utensils,
  X,
  XCircle,
} from 'lucide-react'

const PREVIEW_THEMES = [
  {
    id: 'oat',
    label: 'Warm Oat Cream',
    bg: '#EBE5DC',
    heading: '#575D4E',
    body: '#575D4E',
    pillBg: '#575D4E',
    pillText: '#EBE5DC',
    accent: '#D2BD9D',
  },
  {
    id: 'olive',
    label: 'Deep Olive Slate',
    bg: '#575D4E',
    heading: '#EBE5DC',
    body: '#FFFFFF',
    pillBg: '#EBE5DC',
    pillText: '#575D4E',
    accent: '#D2BD9D',
  },
  {
    id: 'sage',
    label: 'Soft Sage Green',
    bg: '#C6D0BA',
    heading: '#575D4E',
    body: '#3F4438',
    pillBg: '#575D4E',
    pillText: '#FFFFFF',
    accent: '#FFFFFF',
  },
]

function LogoLockup({ logoPath, fallbackPath, alt }) {
  const [stage, setStage] = useState(0)

  if (stage === 0 && logoPath) {
    return (
      <img
        src={logoPath}
        alt={alt}
        onError={() => setStage(fallbackPath ? 1 : 2)}
        className="h-24 w-24 rounded-2xl object-cover shadow-sm ring-2 ring-[#EBE5DC]/30 sm:h-28 sm:w-28"
      />
    )
  }

  if (stage === 1 && fallbackPath) {
    return (
      <img
        src={fallbackPath}
        alt={alt}
        onError={() => setStage(2)}
        className="h-24 w-24 rounded-2xl object-cover shadow-sm ring-2 ring-[#EBE5DC]/30 sm:h-28 sm:w-28"
      />
    )
  }

  return (
    <div className="flex h-24 w-24 flex-col items-center justify-center rounded-2xl bg-[#575D4E] p-3 text-center text-[#EBE5DC] shadow-sm ring-2 ring-[#D2BD9D]/50 sm:h-28 sm:w-28">
      <span className="font-brand-script text-xl leading-none">Good</span>
      <span className="font-brand-script text-xl leading-none">days</span>
      <span className="font-brand-script mt-0.5 text-xs tracking-wide opacity-90">
        Cafe
      </span>
    </div>
  )
}

export default function BrandKitPlaybook({ brandKit, client, meta, onPrint }) {
  const [copiedHex, setCopiedHex] = useState('')
  const [previewThemeId, setPreviewThemeId] = useState('olive')
  const [lightboxPost, setLightboxPost] = useState(null)
  const [reviewerName, setReviewerName] = useState('')
  const [promptNotes, setPromptNotes] = useState({})
  const [generalNotes, setGeneralNotes] = useState('')
  const [copiedFeedback, setCopiedFeedback] = useState(false)

  if (!brandKit) return null

  const {
    hero,
    conceptHighlights = [],
    offersAndSchedule,
    colorSystem,
    typography,
    socialShowcase,
    voiceAndGuardrails,
    feedbackPanel,
  } = brandKit

  const activeTheme =
    PREVIEW_THEMES.find((t) => t.id === previewThemeId) || PREVIEW_THEMES[0]

  async function handleCopyHex(hex) {
    try {
      await navigator.clipboard.writeText(hex)
      setCopiedHex(hex)
      window.setTimeout(() => {
        setCopiedHex((prev) => (prev === hex ? '' : prev))
      }, 1800)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = hex
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopiedHex(hex)
      window.setTimeout(() => {
        setCopiedHex((prev) => (prev === hex ? '' : prev))
      }, 1800)
    }
  }

  function buildFeedbackSummary() {
    const lines = [
      'GOOD DAYS PLAY CAFE - BRAND KIT & PLAYBOOK FEEDBACK',
      '===================================================',
    ]

    if (reviewerName.trim()) {
      lines.push(`Submitted by: ${reviewerName.trim()}`)
      lines.push('')
    }

    const prompts = feedbackPanel?.alignmentPrompts || []
    prompts.forEach((p) => {
      const answer = (promptNotes[p.id] || '').trim()
      lines.push(p.label)
      lines.push(answer ? `Response: ${answer}` : 'Response: (No edits requested / Pending confirmation)')
      lines.push('')
    })

    if (generalNotes.trim()) {
      lines.push('Additional Notes & Edit Requests:')
      lines.push(generalNotes.trim())
      lines.push('')
    }

    lines.push('Venue Reference: 880 Princes Hwy, Tempe NSW 2044 | (02) 7813 7571 | @gooddays_playcafe')
    return lines.join('\n')
  }

  async function handleCopyFeedback() {
    const summary = buildFeedbackSummary()
    try {
      await navigator.clipboard.writeText(summary)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = summary
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopiedFeedback(true)
    window.setTimeout(() => setCopiedFeedback(false), 2400)
  }

  function handleSendFeedbackEmail() {
    const to = feedbackPanel?.recipientEmail || client?.email || 'info@gooddaysplaycafe.com.au'
    const subject = encodeURIComponent(
      feedbackPanel?.emailSubject || 'Good Days Play Cafe - Brand Kit & Playbook Feedback'
    )
    const body = encodeURIComponent(buildFeedbackSummary())
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`
  }

  return (
    <div className="font-brand-body bg-[#FAF8F4] text-[#3F4438]">
      <main className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:space-y-14 sm:px-6 sm:py-10 lg:px-8">
        {/* SECTION 01: HERO, POSITIONING, DETAILS & OFFERS */}
        <section id="brand-positioning" className="scroll-mt-24 space-y-6">
          <div className="print-break-avoid overflow-hidden rounded-2xl border border-[#D2BD9D]/60 bg-[#EBE5DC] shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Deep Olive Slate Brand Anchor */}
              <div className="flex flex-col justify-between gap-6 bg-[#575D4E] p-6 text-[#EBE5DC] sm:p-8 lg:col-span-4">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <LogoLockup
                      logoPath={hero?.logoPath}
                      fallbackPath={hero?.logoFallbackPath}
                      alt="Good Days Cafe Logo"
                    />
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EBE5DC]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#EBE5DC] ring-1 ring-[#EBE5DC]/25">
                      <BookOpen className="h-3 w-3" />
                      Brand Book
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#D2BD9D]">
                      {hero?.eyebrow || 'Interactive Brand Book & Social Playbook'}
                    </p>
                    <p className="text-xs leading-relaxed text-[#EBE5DC]/85">
                      Logo Placement Rule: Always anchor the Good Days Cafe mark cleanly in the top-left corner with even margin breathing room.
                    </p>
                  </div>
                </div>

                <div className="no-print pt-2">
                  <button
                    type="button"
                    onClick={onPrint}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#EBE5DC] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#575D4E] shadow-xs transition hover:bg-white active:scale-[0.99]"
                  >
                    <Printer className="h-4 w-4" />
                    <span>{hero?.exportButtonLabel || 'Export Brand Kit PDF'}</span>
                  </button>
                </div>
              </div>

              {/* Right Pull Quote & Positioning */}
              <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-8">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C6D0BA]/70 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#575D4E]">
                    <Heart className="h-3 w-3" />
                    Brand North Star &amp; Positioning
                  </span>

                  <blockquote className="font-brand-display text-3xl font-bold leading-tight tracking-tight text-[#575D4E] sm:text-4xl lg:text-[42px]">
                    &ldquo;{hero?.pullQuote}&rdquo;
                  </blockquote>

                  <p className="max-w-2xl text-sm leading-relaxed text-[#4A4F42] sm:text-[15px]">
                    {hero?.positioning}
                  </p>
                </div>

                {/* 3 Pillar Highlights */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {conceptHighlights.map((item, index) => {
                    const Icon = index === 0 ? Sparkles : index === 1 ? Coffee : Utensils
                    return (
                      <div
                        key={item.title}
                        className="rounded-xl border border-[#575D4E]/12 bg-white/80 p-3.5"
                      >
                        <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#575D4E]">
                          <Icon className="h-3.5 w-3.5 shrink-0 text-[#575D4E]" />
                          <span>{item.title}</span>
                        </div>
                        <p className="text-xs leading-relaxed text-[#575D4E]/80">
                          {item.detail}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Entry Rates, Sessions, Hours & Signature Offers */}
          {offersAndSchedule && (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Entry Rates & 2-Hour Sessions */}
              <div className="print-break-avoid rounded-2xl border border-[#D2BD9D]/55 bg-white p-5 shadow-xs lg:col-span-5">
                <div className="flex items-center gap-2 border-b border-[#EBE5DC] pb-3">
                  <Clock className="h-4 w-4 text-[#575D4E]" />
                  <h3 className="font-brand-display text-base font-bold text-[#575D4E]">
                    Play Sessions &amp; Entry Rates
                  </h3>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                  {(offersAndSchedule.entryRates || []).map((rate) => (
                    <div
                      key={rate.label}
                      className="flex items-center justify-between gap-2 rounded-xl bg-[#EBE5DC]/65 px-3.5 py-2.5"
                    >
                      <span className="text-xs font-semibold text-[#575D4E]/85">
                        {rate.label}
                      </span>
                      <span className="text-xs font-extrabold text-[#575D4E] tabular-nums">
                        {rate.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#575D4E]/70">
                    2-Hour Play Session Windows
                  </p>
                  {(offersAndSchedule.playSessions || []).map((session) => (
                    <div
                      key={session.name}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[#C6D0BA]/70 bg-[#C6D0BA]/20 px-3 py-2 text-xs"
                    >
                      <span className="font-semibold text-[#575D4E]">
                        {session.name}
                      </span>
                      <span className="font-bold text-[#575D4E] tabular-nums">
                        {session.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trading Hours & Signature Offers */}
              <div className="print-break-avoid flex flex-col justify-between gap-5 rounded-2xl border border-[#D2BD9D]/55 bg-white p-5 shadow-xs lg:col-span-7">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[#EBE5DC] pb-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#575D4E]" />
                      <h3 className="font-brand-display text-base font-bold text-[#575D4E]">
                        Trading Hours &amp; Signature Offers
                      </h3>
                    </div>
                    <span className="rounded-full bg-[#C6D0BA]/50 px-2.5 py-0.5 text-[11px] font-bold text-[#575D4E]">
                      Tempe NSW 2044
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {(offersAndSchedule.tradingHours || []).map((row) => (
                      <div
                        key={row.days}
                        className="rounded-xl border border-[#EBE5DC] bg-[#FAF8F4] px-3.5 py-2.5"
                      >
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#575D4E]/70">
                          {row.days}
                        </div>
                        <div className="mt-0.5 text-xs font-bold text-[#575D4E] tabular-nums">
                          {row.hours}
                        </div>
                      </div>
                    ))}
                  </div>

                  {offersAndSchedule.daytimeKitchenNote && (
                    <p className="mt-3 rounded-lg border border-[#D2BD9D]/70 bg-[#D2BD9D]/20 px-3 py-2 text-xs font-semibold text-[#575D4E]">
                      Daytime Service Note: {offersAndSchedule.daytimeKitchenNote}
                    </p>
                  )}
                </div>

                {/* Signature Offers Row */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {(offersAndSchedule.signatureOffers || []).map((offer) => (
                    <div
                      key={offer.title}
                      className="rounded-xl border border-[#C6D0BA] bg-[#C6D0BA]/25 p-3"
                    >
                      <span className="inline-block rounded-full bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#575D4E]">
                        {offer.badge}
                      </span>
                      <h4 className="mt-2 text-xs font-extrabold text-[#575D4E]">
                        {offer.title}
                      </h4>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#575D4E]/80">
                        {offer.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* SECTION 02: INTERACTIVE COLOUR SYSTEM */}
        {colorSystem && (
          <section id="brand-colors" className="scroll-mt-24 space-y-6">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-widest text-[#575D4E]/70">
                Section 02 · Colour System
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <Palette className="h-5 w-5 text-[#575D4E]" />
                <h2 className="font-brand-display text-2xl font-bold tracking-tight text-[#575D4E]">
                  {colorSystem.sectionTitle}
                </h2>
              </div>
              {colorSystem.sectionSubtitle && (
                <p className="max-w-3xl text-sm text-[#575D4E]/80">
                  {colorSystem.sectionSubtitle}
                </p>
              )}
            </div>

            {/* Proportional Palette Bar */}
            <div className="print-break-avoid overflow-hidden rounded-xl border border-[#D2BD9D]/60 bg-white p-4 shadow-xs">
              <div className="mb-2 flex items-center justify-between text-xs font-bold text-[#575D4E]">
                <span>Recommended Visual Balance Across Feed &amp; Print</span>
                <span className="text-[#575D4E]/70 tabular-nums">
                  35% · 30% · 20% · 10% · 5%
                </span>
              </div>
              <div className="flex h-5 w-full overflow-hidden rounded-full border border-[#575D4E]/15">
                {(colorSystem.swatches || []).map((swatch) => (
                  <div
                    key={swatch.hex}
                    style={{
                      width: `${swatch.usageNumber}%`,
                      backgroundColor: swatch.hex,
                    }}
                    title={`${swatch.name} (${swatch.usage})`}
                    className="h-full transition-opacity hover:opacity-90"
                  />
                ))}
              </div>
            </div>

            {/* Interactive Swatch Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {(colorSystem.swatches || []).map((swatch) => {
                const isCopied = copiedHex === swatch.hex
                return (
                  <div
                    key={swatch.hex}
                    className="print-break-avoid flex flex-col overflow-hidden rounded-2xl border border-[#D2BD9D]/55 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => handleCopyHex(swatch.hex)}
                      style={{
                        backgroundColor: swatch.hex,
                        color: swatch.textOnSwatch,
                      }}
                      className="group relative flex h-32 w-full cursor-pointer flex-col justify-between border-b border-[#575D4E]/10 p-4 text-left transition"
                      title={`Click to copy ${swatch.hex}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-black/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs">
                          {swatch.usage}
                        </span>
                        <span className="no-print inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-[#575D4E] shadow-2xs">
                          {isCopied ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-600" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Copy
                            </>
                          )}
                        </span>
                      </div>

                      <div>
                        <div className="font-brand-display text-lg font-bold leading-tight">
                          {swatch.hex}
                        </div>
                      </div>
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <h3 className="text-sm font-extrabold text-[#575D4E]">
                          {swatch.name}
                        </h3>
                        <dl className="mt-2 space-y-1 text-[11px] text-[#575D4E]/80 tabular-nums">
                          <div className="flex justify-between gap-2">
                            <dt className="font-semibold opacity-70">RGB</dt>
                            <dd className="font-bold">{swatch.rgb}</dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="font-semibold opacity-70">CMYK</dt>
                            <dd className="font-bold">{swatch.cmyk}</dd>
                          </div>
                        </dl>
                      </div>

                      <p className="mt-3 border-t border-[#EBE5DC] pt-2.5 text-[11px] leading-relaxed text-[#575D4E]/80">
                        {swatch.role}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* SECTION 03: TYPOGRAPHY SPECIMENS & PRODUCTION RULES */}
        {typography && (
          <section id="brand-typography" className="scroll-mt-24 space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-widest text-[#575D4E]/70">
                  Section 03 · Typography &amp; Visual Standards
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <Type className="h-5 w-5 text-[#575D4E]" />
                  <h2 className="font-brand-display text-2xl font-bold tracking-tight text-[#575D4E]">
                    {typography.sectionTitle}
                  </h2>
                </div>
                {typography.sectionSubtitle && (
                  <p className="max-w-3xl text-sm text-[#575D4E]/80">
                    {typography.sectionSubtitle}
                  </p>
                )}
              </div>

              {/* Interactive Specimen Background Switcher */}
              <div className="no-print flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-[#575D4E]/70">
                  Preview Ground:
                </span>
                {PREVIEW_THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setPreviewThemeId(theme.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                      previewThemeId === theme.id
                        ? 'border-[#575D4E] bg-[#575D4E] text-[#EBE5DC]'
                        : 'border-[#D2BD9D] bg-white text-[#575D4E] hover:bg-[#EBE5DC]/60'
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-black/15"
                      style={{ backgroundColor: theme.bg }}
                    />
                    <span>{theme.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Live Interactive Type Pairing Preview */}
            <div
              style={{ backgroundColor: activeTheme.bg }}
              className="print-break-avoid rounded-2xl border border-[#D2BD9D]/60 p-6 shadow-xs transition-colors sm:p-8"
            >
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-7">
                  <span
                    style={{ color: activeTheme.accent }}
                    className="text-xs font-bold uppercase tracking-widest"
                  >
                    Live Type Pairing Specimen
                  </span>
                  <div
                    style={{ color: activeTheme.heading }}
                    className="font-brand-display text-3xl font-bold leading-tight sm:text-5xl"
                  >
                    EAT. LAUGH.{' '}
                    <span style={{ color: activeTheme.accent }}>PLAY.</span>
                  </div>
                  <p
                    style={{ color: activeTheme.body }}
                    className="font-brand-body text-base font-semibold leading-relaxed sm:text-lg"
                  >
                    Montessori play cafe for ages 0-6. Wholesome brunch, Shizuoka matcha, and proper coffee in Tempe.
                  </p>
                  <div className="pt-2">
                    <span
                      style={{
                        backgroundColor: activeTheme.pillBg,
                        color: activeTheme.pillText,
                      }}
                      className="inline-block rounded-full px-5 py-2 text-xs font-extrabold uppercase tracking-wider"
                    >
                      BOOK A SESSION · TEMPE
                    </span>
                  </div>
                </div>

                <div className="space-y-3 lg:col-span-5">
                  {(typography.specimens || []).map((spec) => (
                    <div
                      key={spec.fontName}
                      className="rounded-xl border border-[#575D4E]/15 bg-white/95 p-4 text-[#575D4E]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#575D4E]/65">
                          {spec.role}
                        </span>
                        <span className="rounded-full bg-[#EBE5DC] px-2.5 py-0.5 text-[11px] font-extrabold text-[#575D4E]">
                          {spec.fontName}
                        </span>
                      </div>
                      <p className={`mt-2 text-lg font-bold text-[#575D4E] ${spec.fontClass}`}>
                        {spec.sampleHeadline}
                      </p>
                      {spec.secondaryClass && (
                        <p className={`mt-1 text-base text-[#575D4E]/80 ${spec.secondaryClass}`}>
                          Good days Cafe (Chewy playful wordmark companion)
                        </p>
                      )}
                      <p className="mt-1.5 text-[11px] font-semibold text-[#575D4E]/70">
                        {spec.weights}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#575D4E]/85">
                        {spec.usageNotes}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 5 Production Standards Cards */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
              {(typography.productionRules || []).map((rule, idx) => (
                <div
                  key={rule.title}
                  className="print-break-avoid flex flex-col justify-between rounded-2xl border border-[#D2BD9D]/55 bg-white p-4 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#575D4E] text-[11px] font-bold text-[#EBE5DC] tabular-nums">
                        0{idx + 1}
                      </span>
                      {idx === 3 ? (
                        <Camera className="h-4 w-4 text-[#575D4E]/60" />
                      ) : (
                        <Shield className="h-4 w-4 text-[#575D4E]/60" />
                      )}
                    </div>
                    <h3 className="mt-3 text-sm font-extrabold text-[#575D4E]">
                      {rule.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#575D4E]/80">
                      {rule.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 04: LIVE SOCIAL SHOWCASE (2x2 GRID) & 5 LAYOUT ARCHETYPES */}
        {socialShowcase && (
          <section id="brand-social" className="scroll-mt-24 space-y-6">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-widest text-[#575D4E]/70">
                Section 04 · Social Media Playbook
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <LayoutGrid className="h-5 w-5 text-[#575D4E]" />
                <h2 className="font-brand-display text-2xl font-bold tracking-tight text-[#575D4E]">
                  {socialShowcase.sectionTitle}
                </h2>
              </div>
              {socialShowcase.sectionSubtitle && (
                <p className="max-w-3xl text-sm text-[#575D4E]/80">
                  {socialShowcase.sectionSubtitle}
                </p>
              )}
            </div>

            {/* 2x2 Live Social Post Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {(socialShowcase.posts || []).map((post) => (
                <article
                  key={post.id}
                  className="print-break-avoid group flex flex-col overflow-hidden rounded-2xl border border-[#D2BD9D]/60 bg-white shadow-xs transition hover:shadow-md"
                >
                  <div className="relative overflow-hidden bg-[#EBE5DC]/50">
                    <img
                      src={post.imagePath}
                      alt={`${post.title} (${post.archetype})`}
                      className="aspect-[4/5] w-full object-cover transition duration-300 group-hover:scale-[1.01]"
                    />
                    <div className="absolute left-3 top-3">
                      <span className="inline-flex items-center rounded-full bg-[#575D4E]/90 px-3 py-1 text-[11px] font-bold text-[#EBE5DC] shadow-sm backdrop-blur-xs">
                        Archetype {post.archetypeNumber} · {post.archetype}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightboxPost(post)}
                      className="no-print absolute right-3 top-3 inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/90 px-2.5 py-1.5 text-xs font-bold text-[#575D4E] shadow-sm transition hover:bg-white"
                      aria-label={`Inspect ${post.title}`}
                    >
                      <Expand className="h-3.5 w-3.5" />
                      <span>View</span>
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <h3 className="font-brand-display text-base font-bold text-[#575D4E]">
                        {post.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#575D4E]/80">
                        {post.captionNote}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Complete 5 Layout Archetypes Guide */}
            <div className="print-break-avoid rounded-2xl border border-[#D2BD9D]/60 bg-[#EBE5DC]/65 p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-brand-display text-lg font-bold text-[#575D4E]">
                    The 5 Approved Social Layout Archetypes
                  </h3>
                  <p className="text-xs text-[#575D4E]/80">
                    Rotate all five templates across each monthly grid with fresh photography and zero duplicate hero shots.
                  </p>
                </div>
                <span className="rounded-full bg-[#575D4E] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#EBE5DC]">
                  5 Templates
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-5">
                {(socialShowcase.archetypes || []).map((arch) => (
                  <div
                    key={arch.number}
                    className="flex flex-col justify-between rounded-xl border border-[#575D4E]/12 bg-white p-3.5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-[#575D4E]/50 tabular-nums">
                          #{arch.number}
                        </span>
                        <div className="flex items-center gap-1">
                          {(arch.palette || []).map((hex) => (
                            <span
                              key={hex}
                              style={{ backgroundColor: hex }}
                              className="h-3.5 w-3.5 rounded-full border border-black/15"
                              title={hex}
                            />
                          ))}
                        </div>
                      </div>
                      <h4 className="mt-2 text-xs font-extrabold text-[#575D4E]">
                        {arch.name}
                      </h4>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-[#575D4E]/80">
                        {arch.bestFor}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SECTION 05: VOICE, GUARDRAILS, VERIFIED FACTS & COLLABORATIVE FEEDBACK */}
        <section id="brand-feedback" className="scroll-mt-24 space-y-6">
          {voiceAndGuardrails && (
            <>
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-widest text-[#575D4E]/70">
                  Section 05 · Voice, Guardrails &amp; Alignment
                </p>
                <h2 className="font-brand-display text-2xl font-bold tracking-tight text-[#575D4E]">
                  {voiceAndGuardrails.sectionTitle}
                </h2>
                {voiceAndGuardrails.sectionSubtitle && (
                  <p className="max-w-3xl text-sm text-[#575D4E]/80">
                    {voiceAndGuardrails.sectionSubtitle}
                  </p>
                )}
              </div>

              {/* 4 Voice Pillars */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {(voiceAndGuardrails.voicePillars || []).map((pillar) => (
                  <div
                    key={pillar.title}
                    className="print-break-avoid rounded-2xl border border-[#D2BD9D]/55 bg-white p-4 shadow-xs"
                  >
                    <h3 className="font-brand-display text-base font-bold text-[#575D4E]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#575D4E]/80">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Do / Don't Guardrails + Verified Fact Sheet */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="print-break-avoid rounded-2xl border border-[#C6D0BA] bg-[#C6D0BA]/25 p-5 lg:col-span-4">
                  <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#575D4E]">
                    <CheckCircle2 className="h-4 w-4 text-[#575D4E]" />
                    Always Do
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {(voiceAndGuardrails.dos || []).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#4A4F42]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#575D4E]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="print-break-avoid rounded-2xl border border-rose-200/80 bg-rose-50/45 p-5 lg:col-span-4">
                  <h3 className="flex items-center gap-2 text-sm font-extrabold text-rose-900">
                    <XCircle className="h-4 w-4 text-rose-600" />
                    Never Do
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {(voiceAndGuardrails.donts || []).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-rose-950/85"
                      >
                        <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="print-break-avoid rounded-2xl border border-[#D2BD9D]/60 bg-[#575D4E] p-5 text-[#EBE5DC] lg:col-span-4">
                  <h3 className="font-brand-display text-base font-bold text-[#EBE5DC]">
                    Verified Brand Fact Sheet
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-xs">
                    <li className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D2BD9D]" />
                      <span>{client?.address}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D2BD9D]" />
                      <span className="tabular-nums">{client?.phone}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D2BD9D]" />
                      <span>{client?.email}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Instagram className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D2BD9D]" />
                      <span>
                        {client?.instagram} · {client?.websiteDisplay}
                      </span>
                    </li>
                    <li className="mt-2 border-t border-[#EBE5DC]/15 pt-2.5 text-[11px] text-[#EBE5DC]/85">
                      Entry: $8/child (ages 1-6) · $20 adult minimum spend · 2-hour play sessions · Mon-Thu Bring 2+ Friends Kids Play Free · Fri-Sat Family Dinners · Birthday Parties &amp; Private Venue Hire.
                    </li>
                  </ul>
                </div>
              </div>
            </>
          )}

          {/* Collaborative Feedback & Request Edits Panel */}
          {feedbackPanel && (
            <div className="print-break-avoid overflow-hidden rounded-2xl border border-[#575D4E]/25 bg-white shadow-xs">
              <div className="border-b border-[#EBE5DC] bg-[#EBE5DC]/75 px-5 py-4 sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-[#575D4E]" />
                      <h3 className="font-brand-display text-lg font-bold text-[#575D4E]">
                        {feedbackPanel.sectionTitle}
                      </h3>
                    </div>
                    <p className="text-xs text-[#575D4E]/80">
                      {feedbackPanel.sectionSubtitle}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#575D4E] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#EBE5DC]">
                    3 Alignment Check-Ins
                  </span>
                </div>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                  {(feedbackPanel.alignmentPrompts || []).map((prompt) => (
                    <div
                      key={prompt.id}
                      className="flex flex-col justify-between rounded-xl border border-[#D2BD9D]/60 bg-[#FAF8F4] p-4"
                    >
                      <div>
                        <label
                          htmlFor={`feedback-${prompt.id}`}
                          className="block text-xs font-extrabold text-[#575D4E]"
                        >
                          {prompt.label}
                        </label>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#575D4E]/80">
                          {prompt.question}
                        </p>
                      </div>
                      <textarea
                        id={`feedback-${prompt.id}`}
                        rows={3}
                        value={promptNotes[prompt.id] || ''}
                        onChange={(e) =>
                          setPromptNotes((prev) => ({
                            ...prev,
                            [prompt.id]: e.target.value,
                          }))
                        }
                        placeholder={prompt.placeholder}
                        className="mt-3 w-full rounded-lg border border-[#D2BD9D]/70 bg-white px-3 py-2 text-xs text-[#3F4438] placeholder:text-[#575D4E]/45 focus:border-[#575D4E] focus:outline-none"
                      />
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="reviewer-name"
                      className="block text-xs font-bold text-[#575D4E]"
                    >
                      Your Name (Optional)
                    </label>
                    <input
                      id="reviewer-name"
                      type="text"
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder="e.g., Good Days Team"
                      className="mt-1.5 w-full rounded-lg border border-[#D2BD9D]/70 bg-[#FAF8F4] px-3 py-2 text-xs text-[#3F4438] placeholder:text-[#575D4E]/45 focus:border-[#575D4E] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="general-notes"
                      className="block text-xs font-bold text-[#575D4E]"
                    >
                      Additional Notes or Requested Edits
                    </label>
                    <input
                      id="general-notes"
                      type="text"
                      value={generalNotes}
                      onChange={(e) => setGeneralNotes(e.target.value)}
                      placeholder="Add any extra colour, menu item, or photo notes..."
                      className="mt-1.5 w-full rounded-lg border border-[#D2BD9D]/70 bg-[#FAF8F4] px-3 py-2 text-xs text-[#3F4438] placeholder:text-[#575D4E]/45 focus:border-[#575D4E] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="no-print flex flex-wrap items-center justify-between gap-3 border-t border-[#EBE5DC] pt-4">
                  <p className="text-xs text-[#575D4E]/75">
                    Copy your responses to share in chat, or launch a pre-filled email directly to {feedbackPanel.recipientEmail}.
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopyFeedback}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#575D4E] bg-white px-4 py-2 text-xs font-bold text-[#575D4E] transition hover:bg-[#EBE5DC]/60"
                    >
                      {copiedFeedback ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Feedback Summary Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Feedback Summary</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleSendFeedbackEmail}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#575D4E] px-5 py-2 text-xs font-bold text-[#EBE5DC] shadow-xs transition hover:bg-[#494E41]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Send Edits via Email</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Brand Kit Footer */}
      <footer className="mt-10 border-t border-[#D2BD9D]/50 bg-[#EBE5DC]/55">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 py-6 text-xs text-[#575D4E]/80 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#575D4E]" />
            <span className="font-bold text-[#575D4E]">
              {meta?.brandFooterText ||
                'Brand Book & Social Playbook · Prepared for Good Days Play Cafe'}
            </span>
          </div>
          <span>
            {client?.address} · {client?.phone} · {client?.instagram}
          </span>
        </div>
      </footer>

      {/* Lightbox Modal for Full-Resolution Social Post Inspection */}
      {lightboxPost && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setLightboxPost(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPost.title}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#EBE5DC] bg-[#FAF8F4] px-5 py-3">
              <div>
                <h4 className="font-brand-display text-sm font-bold text-[#575D4E]">
                  {lightboxPost.title}
                </h4>
                <p className="text-xs text-[#575D4E]/75">
                  Archetype {lightboxPost.archetypeNumber} · {lightboxPost.archetype}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPost(null)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D2BD9D] text-[#575D4E] hover:bg-[#EBE5DC]"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[80vh] overflow-auto bg-[#EBE5DC]/40 p-4">
              <img
                src={lightboxPost.imagePath}
                alt={lightboxPost.title}
                className="mx-auto max-h-[72vh] w-auto rounded-xl shadow-sm"
              />
              {lightboxPost.captionNote && (
                <p className="mx-auto mt-3 max-w-lg text-center text-xs text-[#575D4E]">
                  {lightboxPost.captionNote}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
