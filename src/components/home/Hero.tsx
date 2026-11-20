import { Link } from 'react-router-dom'
import { hero } from '../../content/portfolio'
import { site } from '../../content/site'
import { Icon } from '../ui/Icon'
import { ImageSlot, LinkButton, Reveal } from '../ui/primitives'

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-ivory pt-28 lg:pt-36">
      <div className="sci-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-sage/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[380px] w-[380px] rounded-full bg-teal/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-site items-center gap-14 px-4 pb-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:px-8 lg:pb-24">
        <div>
          <Reveal>
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-teal">
              <span className="h-px w-10 bg-teal" />
              {hero.eyebrow}
            </p>
            <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-navy sm:text-6xl lg:text-7xl">
              {site.name}
            </h1>
            <p className="mt-6 max-w-xl font-display text-2xl italic leading-snug text-teal sm:text-[1.9rem]">{hero.headline}</p>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-8 max-w-xl space-y-4 text-[1.05rem] leading-relaxed text-charcoal/80">
              {hero.intro.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-10 flex flex-wrap gap-3">
              <LinkButton link={{ label: 'Download Resume', href: site.resumeUrl }} icon="download" variant="primary" download />
              <LinkButton link={{ label: 'LinkedIn Profile', href: site.linkedinUrl }} icon="linkedin" variant="outline" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-4 -z-0 rotate-3 rounded-[2.25rem] border border-sage/50" />
          <div className="relative overflow-hidden rounded-[2rem] shadow-lift">
            <ImageSlot image={site.portrait} aspect="aspect-[4/5]" rounded="rounded-[2rem]" />
          </div>
          <Link
            to="/ironwise"
            className="animate-float absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lift ring-1 ring-navy/5 transition-transform hover:scale-[1.03] sm:-left-10"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-soft text-rose-iron">
              <Icon name="drop" />
            </span>
            <span>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal/55">Founder</span>
              <span className="block font-display text-lg text-navy">IronWise</span>
            </span>
          </Link>
          <div className="absolute -right-3 top-8 hidden rounded-2xl bg-navy px-4 py-3 text-ivory shadow-lift sm:block">
            <span className="block text-[11px] uppercase tracking-wider text-sage-200">IB Diploma</span>
            <span className="block font-display text-lg">Biology · Chemistry HL</span>
          </div>
        </Reveal>
      </div>

      {/* Highlights */}
      <div className="relative border-t border-navy/[0.07] bg-white/60 backdrop-blur">
        <div className="mx-auto grid max-w-site divide-y divide-navy/[0.07] px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          {hero.highlights.map((h, i) => {
            const inner = (
              <>
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${h.to ? 'bg-rose-soft text-rose-iron' : 'bg-sage-100 text-teal'}`}>
                  <Icon name={h.icon} className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/55">{h.label}</span>
                  <span className="mt-0.5 flex items-center gap-2 font-display text-xl text-navy">
                    {h.value}
                    {h.to && <Icon name="arrow" className="h-4 w-4 text-rose-iron transition-transform group-hover:translate-x-1" />}
                  </span>
                </span>
              </>
            )
            const cls = `group flex items-center gap-4 py-7 md:px-8 ${i === 0 ? 'md:pl-0' : ''}`
            return h.to ? (
              <Link key={h.label} to={h.to} className={cls}>{inner}</Link>
            ) : (
              <div key={h.label} className={cls}>{inner}</div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
