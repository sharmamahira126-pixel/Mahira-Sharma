import { useState } from 'react'
import { Link } from 'react-router-dom'
import { iw } from '../../content/ironwise'
import { site } from '../../content/site'
import { scrollToId } from '../../hooks/usePageMeta'
import { Icon } from '../ui/Icon'
import { Gallery } from '../ui/Lightbox'
import { btnBase, ImageSlot, LinkButton, Reveal, Section, SectionHeading, StatusBadge } from '../ui/primitives'
import { OxygenInfographic } from './OxygenInfographic'

/* ============================== HERO ============================== */
export function IWHero() {
  return (
    <section id="iw-top" className="relative overflow-hidden bg-gradient-to-b from-rose-soft via-ivory to-ivory pt-28 lg:pt-36">
      <div className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-rose-iron/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-0 h-[460px] w-[460px] rounded-full bg-teal/15 blur-3xl" />
      {/* decorative red blood cells */}
      <svg className="animate-float pointer-events-none absolute right-[6%] top-28 hidden h-24 w-24 opacity-70 lg:block" viewBox="0 0 100 100" aria-hidden="true">
        <ellipse cx="50" cy="50" rx="44" ry="38" fill="#B5474B" opacity=".18" />
        <ellipse cx="50" cy="50" rx="20" ry="15" fill="#B5474B" opacity=".25" />
      </svg>

      <div className="relative mx-auto max-w-site px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto mb-8 w-24">
            {iw.logo.src ? (
              <ImageSlot image={iw.logo} aspect="aspect-square" rounded="rounded-2xl" />
            ) : (
              <div className="relative grid aspect-square place-items-center rounded-3xl bg-white shadow-lift ring-1 ring-rose-iron/10" title="IronWise logo placeholder">
                <Icon name="drop" className="h-10 w-10 text-rose-iron" strokeWidth={1.8} />
                <span className="absolute -bottom-2 rounded-full bg-navy px-2 py-0.5 text-[9px] font-bold tracking-wider text-ivory">LOGO</span>
              </div>
            )}
          </div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.32em] text-rose-iron">A Student-Led Public Health Initiative</p>
          <h1 className="font-display text-6xl font-semibold tracking-[0.04em] text-navy sm:text-7xl lg:text-8xl">
            IRON<span className="text-rose-iron">WISE</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl font-display text-2xl italic leading-snug text-navy sm:text-3xl">{iw.hero.tagline}</p>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-charcoal/75">{iw.hero.subtitle}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <button onClick={() => scrollToId('hub')} className={`${btnBase} bg-rose-iron text-white shadow-card hover:bg-[#9c3a3e]`}>
              Explore IronWise <Icon name="arrow" className="h-4 w-4" />
            </button>
            <button onClick={() => scrollToId('learn')} className={`${btnBase} border border-navy/25 text-navy hover:bg-navy hover:text-ivory`}>
              <Icon name="book" className="h-4 w-4" /> Learn About Anaemia
            </button>
          </div>
        </Reveal>
        <Reveal delay={150} className="mt-14 lg:mt-20">
          <ImageSlot image={iw.banner} tone="rose" aspect="aspect-[16/9] sm:aspect-[21/8]" rounded="rounded-t-[2rem]" className="shadow-lift" />
        </Reveal>
      </div>
    </section>
  )
}

/* ============================== INTRO ============================== */
export function IWIntro() {
  return (
    <Section id="iw-about" tone="white">
      <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="About the Initiative" title="From One-Time Sessions to a Lasting Resource" />
          <Reveal className="space-y-5 text-[1.05rem] leading-relaxed text-charcoal/80">
            {iw.intro.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </Reveal>
          <Reveal className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
            {[
              { k: '2,000+', v: 'girls reached in previous sessions' },
              { k: '2 yrs', v: 'of school-based awareness work' },
              { k: 'EN · हिं', v: 'bilingual hub planned' },
            ].map((s) => (
              <div key={s.k} className="rounded-2xl bg-ivory p-4 sm:p-5">
                <p className="font-display text-2xl text-rose-iron sm:text-3xl">{s.k}</p>
                <p className="mt-1 text-xs leading-snug text-charcoal/65 sm:text-sm">{s.v}</p>
              </div>
            ))}
          </Reveal>
        </div>
        <Reveal delay={120}>
          <div className="grid grid-cols-2 gap-4">
            <ImageSlot image={iw.previousSessionPhotos[0]} tone="rose" aspect="aspect-[4/5]" className="col-span-2 sm:col-span-1 sm:row-span-2 sm:h-full" />
            {iw.previousSessionPhotos.slice(1).map((p) => (
              <ImageSlot key={p.alt} image={p} tone="rose" aspect="aspect-square" />
            ))}
          </div>
          <p className="mt-3 text-center text-xs text-charcoal/50">Photographs from previous anaemia-awareness sessions</p>
        </Reveal>
      </div>
    </Section>
  )
}

/* ============================== PROBLEM ============================== */
export function IWProblem() {
  const p = iw.problem
  return (
    <Section id="problem">
      <SectionHeading eyebrow="The Problem" title={p.heading} />
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <Reveal className="space-y-5 text-[1.05rem] leading-relaxed text-charcoal/80">
          {p.paragraphs.map((t) => (
            <p key={t.slice(0, 20)}>{t}</p>
          ))}
        </Reveal>
        <Reveal delay={100}>
          <div className="relative overflow-hidden rounded-[1.75rem] bg-navy p-8 text-ivory shadow-lift sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-rose-iron/40 blur-3xl" />
            <div className="relative">
              <div className="mb-6 flex gap-1.5" aria-hidden="true">
                {Array.from({ length: 10 }).map((_, i) => (
                  <svg key={i} viewBox="0 0 24 40" className="h-10 w-6 sm:h-12 sm:w-7">
                    <circle cx="12" cy="7" r="5.5" fill={i < 6 ? '#D86B6F' : 'rgba(248,247,242,.25)'} />
                    <path d="M3 40V22a9 9 0 0 1 18 0v18z" fill={i < 6 ? '#D86B6F' : 'rgba(248,247,242,.25)'} />
                  </svg>
                ))}
              </div>
              <p className="font-display text-7xl leading-none text-white sm:text-8xl">{p.stat.figure}</p>
              <p className="mt-4 font-display text-2xl leading-snug">{p.stat.text}</p>
              <p className="mt-6 border-t border-white/15 pt-4 text-xs text-ivory/60">{p.stat.source}</p>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-14">
        <h3 className="mb-6 font-display text-2xl text-navy">Common symptoms</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {p.symptoms.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-3 rounded-2xl border border-navy/[0.07] bg-white p-5 text-center shadow-card">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-rose-soft text-rose-iron">
                <Icon name={s.icon} className="h-6 w-6" />
              </span>
              <span className="text-sm font-semibold text-navy">{s.label}</span>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-8">
        <div role="note" className="flex gap-4 rounded-2xl border border-[#D9C49A] bg-[#FBF5E8] p-5 text-sm leading-relaxed text-[#6B5320]">
          <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0" />
          <p><strong className="font-semibold">Important: </strong>{p.disclaimer}</p>
        </div>
      </Reveal>
    </Section>
  )
}

/* ============================== LEARN ============================== */
export function IWLearn() {
  const l = iw.learn
  const [open, setOpen] = useState(0)
  return (
    <Section id="learn" tone="white">
      <SectionHeading eyebrow="Learn" title={l.heading} intro="Six simple questions that explain what anaemia is, why it matters, and what can help." />
      <Reveal>
        <OxygenInfographic />
      </Reveal>

      <div className="mt-14 grid gap-4 md:grid-cols-2">
        {l.topics.map((t, i) => {
          const isOpen = open === i
          return (
            <Reveal key={t.q} delay={(i % 2) * 80}>
              <div className={`rounded-2xl border transition-colors ${isOpen ? 'border-rose-iron/30 bg-rose-soft/50' : 'border-navy/[0.08] bg-ivory'}`}>
                <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center gap-4 p-5 text-left">
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-display text-sm ${isOpen ? 'bg-rose-iron text-white' : 'bg-white text-navy'}`}>{i + 1}</span>
                  <span className="flex-1 font-display text-lg text-navy">{t.q}</span>
                  <Icon name="chevronRight" className={`h-5 w-5 text-charcoal/50 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <p className="overflow-hidden px-5 pl-[4.25rem] text-sm leading-relaxed text-charcoal/75">
                    <span className="block pb-5">{t.a}</span>
                  </p>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>

      {/* Food guide */}
      <div className="mt-16 grid gap-5 lg:grid-cols-3">
        {[
          { ...l.foods.rich, icon: 'leaf' as const, cls: 'bg-sage-100 border-sage/40', ic: 'bg-sage text-white', tag: 'Eat more' },
          { ...l.foods.boost, icon: 'sun' as const, cls: 'bg-[#FBF5E8] border-[#E6D3A8]', ic: 'bg-[#D9A441] text-white', tag: 'Pair with meals' },
          { ...l.foods.reduce, icon: 'cup' as const, cls: 'bg-rose-soft border-rose-iron/20', ic: 'bg-rose-iron text-white', tag: 'Time carefully' },
        ].map((f, i) => (
          <Reveal key={f.title} delay={i * 80}>
            <div className={`h-full rounded-2xl border p-7 ${f.cls}`}>
              <div className="mb-5 flex items-center justify-between">
                <span className={`grid h-12 w-12 place-items-center rounded-xl ${f.ic}`}>
                  <Icon name={f.icon} className="h-6 w-6" />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal/50">{f.tag}</span>
              </div>
              <h3 className="font-display text-xl text-navy">{f.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {f.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-sm text-charcoal/80">
                    <Icon name={i === 2 ? 'clock' : 'check'} className="mt-0.5 h-4 w-4 shrink-0 text-navy/60" strokeWidth={2} />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* ============================== DIGITAL HUB ============================== */
export function IWHub() {
  const h = iw.hub
  const [lang, setLang] = useState<'en' | 'hi'>('en')
  const [active, setActive] = useState<number | null>(null)
  const current = h.modules.find((m) => m.n === active)

  return (
    <Section id="hub" tone="navy" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-rose-iron/25 blur-3xl" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading light eyebrow="The IronWise Digital Hub" title={h.heading} intro={h.text} />
        <Reveal className="mb-12 md:mb-16">
          <div className="inline-flex rounded-full bg-white/10 p-1" role="group" aria-label="Language">
            {(['en', 'hi'] as const).map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${lang === l ? 'bg-ivory text-navy' : 'text-ivory/70 hover:text-ivory'}`}>
                {l === 'en' ? 'English' : 'हिन्दी'}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-ivory/50">Language preview. Full Hindi content is in development.</p>
        </Reveal>
      </div>

      <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {h.modules.map((m, i) => (
          <Reveal key={m.n} delay={(i % 3) * 70}>
            <button
              onClick={() => setActive(active === m.n ? null : m.n)}
              aria-expanded={active === m.n}
              className={`group flex h-full w-full flex-col rounded-2xl border p-6 text-left transition-all duration-300 ${active === m.n ? 'border-rose-iron bg-ivory text-navy' : 'border-white/10 bg-white/[0.04] hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.08]'}`}
            >
              <span className={`text-xs font-bold uppercase tracking-[0.18em] ${active === m.n ? 'text-rose-iron' : 'text-sage-200'}`}>Module {m.n}</span>
              <span lang={lang === 'hi' ? 'hi' : 'en'} className="mt-3 flex-1 font-display text-xl leading-snug">{lang === 'en' ? m.title : m.titleHi}</span>
              <span className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${active === m.n ? 'text-rose-iron' : 'text-ivory/70 group-hover:text-ivory'}`}>
                {active === m.n ? 'Close' : 'Open module'} <Icon name="arrow" className="h-4 w-4" />
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {current && (
        <div className="relative mt-6 rounded-2xl bg-ivory p-7 text-charcoal shadow-lift" aria-live="polite">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose-iron">Module {current.n}</p>
              <h3 className="mt-1 font-display text-2xl text-navy">{current.title}</h3>
              <p className="mt-0.5 text-sm text-charcoal/60" lang="hi">{current.titleHi}</p>
              <p className="mt-3 text-charcoal/80">{current.summary}</p>
            </div>
            <LinkButton link={{ label: 'Start module', href: current.href }} icon="book" variant="rose" className="shrink-0" />
          </div>
        </div>
      )}
    </Section>
  )
}

/* ============================== AMBASSADORS ============================== */
export function IWAmbassadors() {
  const a = iw.ambassadors
  return (
    <Section id="ambassadors">
      <SectionHeading eyebrow="Iron Ambassadors" title={a.heading} intro={a.text} />
      <Reveal>
        <ol className="relative grid gap-4 md:grid-cols-5">
          <div className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-gradient-to-r from-sage via-rose-iron to-navy md:block" />
          {a.journey.map((s, i) => (
            <li key={s.title} className="relative flex gap-4 md:flex-col md:items-center md:text-center">
              <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border-4 border-ivory bg-navy font-display text-lg text-ivory shadow-card">{i + 1}</span>
              <div>
                <p className="font-display text-lg text-navy md:mt-4">{s.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-charcoal/65">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
      <div className="mt-14 grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <ImageSlot image={a.photos[0]} tone="rose" aspect="aspect-[16/10]" />
        </Reveal>
        <Reveal delay={100}>
          <div className="flex h-full flex-col gap-3">
            <ImageSlot image={a.certificates[0]} aspect="aspect-[16/10] md:aspect-auto md:flex-1" />
            <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card">
              <StatusBadge status="planned" />
              <span className="text-sm text-charcoal/70">Target: 8–10 trained Iron Ambassadors</span>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

/* ============================== TOOLKIT ============================== */
export function IWToolkit() {
  return (
    <Section id="toolkit" tone="white">
      <SectionHeading eyebrow="IronWise Session Toolkit" title="Resources for Every Session" intro="Ready-to-use materials for Iron Ambassadors, teachers and students. Downloads will be added as each resource is finalised." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {iw.toolkit.map((t, i) => (
          <Reveal key={t.title} delay={(i % 3) * 70}>
            <div className="group flex h-full flex-col rounded-2xl border border-navy/[0.08] bg-ivory p-6 transition-all hover:border-rose-iron/30 hover:bg-white hover:shadow-card">
              <div className="mb-5 flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-rose-iron shadow-sm ring-1 ring-navy/5 transition-colors group-hover:bg-rose-iron group-hover:text-white">
                  <Icon name={t.icon} className="h-6 w-6" />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/40">PDF</span>
              </div>
              <h3 className="font-display text-xl text-navy">{t.title}</h3>
              <p className="mt-1 flex-1 text-sm text-charcoal/65">{t.text}</p>
              <div className="mt-5">
                <LinkButton link={t.file} icon="download" variant="outline" className="!px-4 !py-2 !text-[13px]" download />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* ============================== IMPACT ============================== */
export function IWImpact() {
  const m = iw.impact
  return (
    <Section id="impact" tone="sage">
      <SectionHeading eyebrow="Measuring Impact" title={m.heading} intro="Clearly separating what has already been done from what IronWise plans to achieve." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-[1.75rem] bg-navy p-8 text-ivory shadow-lift sm:p-10">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-display text-2xl">Previous Work</h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sage px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy">
                <Icon name="check" className="h-3 w-3" strokeWidth={2.4} /> Completed
              </span>
            </div>
            <p className="font-display text-6xl text-sage-200">2,000+</p>
            <p className="mt-1 text-sm text-ivory/70">adolescent girls reached over two years</p>
            <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
              {m.previous.map((p) => (
                <li key={p} className="flex gap-3 text-sm text-ivory/85">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-sage-200" strokeWidth={2.2} /> {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="h-full rounded-[1.75rem] border-2 border-dashed border-navy/25 bg-ivory p-8 sm:p-10">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-display text-2xl text-navy">IronWise Planned Expansion</h3>
              <StatusBadge status="planned" />
            </div>
            <ul className="space-y-3">
              {m.planned.map((p, i) => (
                <li key={p} className="flex gap-3 text-sm text-charcoal/80">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-navy/20 text-[11px] font-semibold text-navy">{i + 1}</span>
                  <span className="pt-0.5">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h3 className="font-display text-2xl text-navy">IronWise Impact Tracker</h3>
          <LinkButton link={m.report} icon="file" className="!px-4 !py-2 !text-[13px]" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {m.metrics.map((x) => (
            <div key={x.label} className="flex flex-col rounded-2xl bg-white p-5 shadow-card">
              <p className="text-[11px] font-bold uppercase tracking-wider text-teal">{x.label}</p>
              {x.value ? (
                <p className="mt-3 font-display text-4xl text-navy">{x.value}</p>
              ) : (
                <p className="mt-3 flex-1 text-sm italic leading-snug text-charcoal/50">To be updated as the project progresses</p>
              )}
              {x.note && <p className="mt-3 border-t border-navy/[0.06] pt-2 text-xs text-charcoal/55">{x.note}</p>}
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  )
}

/* ============================== GALLERY ============================== */
export function IWGallery() {
  return (
    <Section id="gallery" tone="white">
      <SectionHeading eyebrow="Project Gallery" title="Moments from the Journey" intro="Select any image to view it larger. Use arrow keys to browse." />
      <Reveal>
        <Gallery images={iw.gallery} tone="rose" />
      </Reveal>
    </Section>
  )
}

/* ============================== FOUNDER ============================== */
export function IWFounder() {
  return (
    <Section id="founder">
      <Reveal>
        <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-white shadow-lift md:grid-cols-[0.8fr_1.2fr]">
          <ImageSlot image={iw.founder.photo} aspect="aspect-[4/5] md:aspect-auto md:h-full md:min-h-[440px]" rounded="rounded-none" />
          <div className="p-8 md:p-12">
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-rose-iron">
              <span className="h-px w-8 bg-rose-iron" /> Project Founder
            </p>
            <h2 className="font-display text-4xl text-navy">About the Founder</h2>
            <p className="mt-6 text-lg leading-relaxed text-charcoal/80">{iw.founder.text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/" onClick={() => window.scrollTo({ top: 0 })} className={`${btnBase} bg-navy text-ivory shadow-card hover:bg-navy-700`}>
                Visit Personal Portfolio <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <LinkButton link={{ label: 'Connect on LinkedIn', href: site.linkedinUrl }} icon="linkedin" />
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
