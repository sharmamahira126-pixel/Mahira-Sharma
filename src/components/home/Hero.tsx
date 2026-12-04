import { Link } from 'react-router-dom'
import { hero } from '../../content/portfolio'
import { site } from '../../content/site'
import { ImageSlot, LinkButton, Reveal } from '../ui/primitives'

export function Hero() {
  return (
    <section id="home" className="relative bg-[linear-gradient(160deg,#E8F4FF_0%,#F1FAF5_45%,#FFFFFF_80%)] pt-24 lg:pt-32">
      <div className="mx-auto grid max-w-site gap-14 px-4 pb-14 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20 lg:px-8 lg:pb-20">
        <Reveal>
          <p className="font-display text-[15px] italic text-teal">{hero.eyebrow}</p>
          <h1 className="mt-5 font-display text-[3.4rem] font-medium leading-[0.98] tracking-[-0.01em] text-navy sm:text-7xl lg:text-[5.5rem]">
            Mahira
            <br />
            Sharma
          </h1>
          <p className="mt-7 max-w-xl font-display text-[1.6rem] italic leading-snug text-teal sm:text-[1.85rem]">
            Exploring the science of life, health <span className="whitespace-nowrap">&amp; human</span> wellbeing.
          </p>

          <div className="mt-8 max-w-[36rem] space-y-4 border-l border-navy/15 pl-5 text-[1.05rem] leading-[1.75] text-charcoal/80">
            {hero.intro.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <LinkButton link={{ label: 'Download résumé', href: site.resumeUrl }} icon="download" variant="primary" download />
            <LinkButton link={{ label: 'LinkedIn', href: site.linkedinUrl }} variant="ghost" />
          </div>
        </Reveal>

        <Reveal delay={120} className="relative mx-auto w-full max-w-[340px] lg:mt-6 lg:max-w-none">
          <ImageSlot image={{ ...site.portrait, alt: site.portrait.src ? site.portrait.alt : 'portrait goes here' }} aspect="aspect-[4/5]" pinned tilt={-2} />
          <p className="mt-8 rotate-[-1.5deg] text-center font-hand text-[1.35rem] leading-snug text-teal lg:ml-6 lg:text-left">
            currently testing whether generic &amp; branded paracetamol
            <br className="hidden sm:block" /> dissolve the same way ↗
          </p>
        </Reveal>
      </div>

      {/* At a glance */}
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <dl className="grid border-y border-navy/15 sm:grid-cols-3">
          {hero.highlights.map((h, i) => {
            const body = (
              <>
                <dt className="smallcaps text-[13px] text-charcoal/55">{h.label}</dt>
                <dd className={`mt-1 font-display text-xl ${h.to ? 'text-rose-iron' : 'text-navy'}`}>
                  {h.value}
                  {h.to && <span className="ml-2 font-sans text-sm text-rose-iron/70 transition-transform group-hover:translate-x-0.5">→</span>}
                </dd>
              </>
            )
            const cls = `group block py-5 sm:px-6 ${i > 0 ? 'border-t border-navy/10 sm:border-l sm:border-t-0' : 'sm:pl-0'}`
            return h.to ? (
              <Link key={h.label} to={h.to} className={cls}>{body}</Link>
            ) : (
              <div key={h.label} className={cls}>{body}</div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}
