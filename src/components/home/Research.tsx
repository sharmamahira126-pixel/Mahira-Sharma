import { research } from '../../content/portfolio'
import { LinkButton, Reveal, Section, SectionHeading, StatusBadge } from '../ui/primitives'

export function Research() {
  return (
    <Section id="research" tone="white">
      <SectionHeading
        number="04"
        eyebrow="Research"
        title="Research interests & scientific inquiry"
        intro="Two independent investigations, each starting from something on a kitchen shelf or a pharmacy counter."
      />

      <div className="space-y-10 md:ml-[240px]">
        {research.map((r, idx) => (
          <Reveal key={r.id}>
            {/* Styled like a printed preprint: a sheet of paper with a ruled header */}
            <article className="relative rounded-[2px] border border-navy/[0.12] bg-[#FFFFFF] px-6 py-8 shadow-paper sm:px-10 sm:py-10">
              <header className="flex flex-wrap items-baseline justify-between gap-3 border-b border-navy/20 pb-3">
                <span className="smallcaps text-[13px] font-semibold text-charcoal/60">{r.label}</span>
                <StatusBadge status={r.status} />
              </header>

              <h3 className="mt-6 font-display text-[1.45rem] leading-[1.35] text-navy sm:text-[1.7rem]">{r.title}</h3>
              {r.status === 'published' && (
                <p className="mt-3 text-sm italic text-charcoal/60">
                  {r.publicationDetails || 'Publication details to be added.'}
                </p>
              )}

              <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {r.sections.map((s) => (
                  <div key={s.heading}>
                    <dt className="font-display text-[15px] italic text-teal">{s.heading}</dt>
                    <dd className="mt-1.5 text-[15px] leading-relaxed text-charcoal/80">{s.text}</dd>
                  </div>
                ))}
              </dl>

              <footer className="mt-8 flex flex-wrap gap-x-7 gap-y-2 border-t border-navy/10 pt-4">
                {r.links.map((l) => (
                  <LinkButton key={l.label} link={l} variant="ghost" />
                ))}
              </footer>
              <span className="absolute -right-2 -top-3 hidden rotate-6 font-hand text-2xl text-charcoal/25 sm:block" aria-hidden="true">
                {String(idx + 1).padStart(2, '0')}
              </span>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
