import { about } from '../../content/portfolio'
import { site } from '../../content/site'
import { ImageSlot, Reveal, Section, SectionHeading } from '../ui/primitives'

export function About() {
  const [lead, ...rest] = about.paragraphs
  return (
    <Section id="about">
      <SectionHeading number="01" eyebrow="About" title={about.heading} />

      <div className="grid gap-12 md:grid-cols-[200px_1fr] md:gap-10">
        <Reveal className="order-2 md:order-1">
          <ImageSlot image={{ ...site.aboutPhoto, alt: site.aboutPhoto.src ? site.aboutPhoto.alt : 'in the lab' }} aspect="aspect-[3/4]" pinned tilt={1.5} className="mx-auto max-w-[220px]" />
        </Reveal>

        <div className="order-1 grid gap-12 md:order-2 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="space-y-5 text-[1.05rem] leading-[1.8] text-charcoal/80">
            <p className="font-display text-[1.35rem] leading-[1.55] text-navy">{lead}</p>
            {rest.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={100}>
            <p className="smallcaps mb-3 text-[13px] font-semibold text-charcoal/55">What I keep coming back to</p>
            <ol className="divide-y divide-navy/10 border-y border-navy/10">
              {about.interests.map((it, i) => (
                <li key={it.title} className="grid grid-cols-[2rem_1fr] gap-2 py-4">
                  <span className="font-display text-sm italic text-teal">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-display text-[1.1rem] text-navy">{it.title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-charcoal/65">{it.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
