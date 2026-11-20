import { about } from '../../content/portfolio'
import { site } from '../../content/site'
import { Icon } from '../ui/Icon'
import { ImageSlot, Reveal, Section, SectionHeading } from '../ui/primitives'

export function About() {
  return (
    <Section id="about" tone="white">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="lg:sticky lg:top-28">
            <ImageSlot image={site.aboutPhoto} aspect="aspect-[4/5]" rounded="rounded-[1.75rem]" />
            <figure className="relative -mt-14 ml-6 mr-6 rounded-2xl bg-navy p-6 text-ivory shadow-lift sm:ml-10">
              <Icon name="molecule" className="mb-3 h-6 w-6 text-sage-200" />
              <blockquote className="font-display text-lg italic leading-snug">
                “Science matters most when it is communicated clearly and shared widely.”
              </blockquote>
            </figure>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading eyebrow="About Me" title={about.heading} />
          <Reveal className="space-y-5 text-[1.05rem] leading-relaxed text-charcoal/80">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {about.interests.map((it, i) => (
              <Reveal key={it.title} delay={i * 60}>
                <div className="group h-full rounded-2xl border border-navy/[0.08] bg-ivory p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sage hover:bg-white hover:shadow-card">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-teal shadow-sm ring-1 ring-navy/5 transition-colors group-hover:bg-teal group-hover:text-white">
                      <Icon name={it.icon} />
                    </span>
                    <span className="font-display text-sm text-navy/25">0{i + 1}</span>
                  </div>
                  <h3 className="font-display text-lg text-navy">{it.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">{it.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
