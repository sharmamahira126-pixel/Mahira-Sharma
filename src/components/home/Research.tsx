import { research } from '../../content/portfolio'
import { Icon, type IconName } from '../ui/Icon'
import { LinkButton, Reveal, Section, SectionHeading, StatusBadge } from '../ui/primitives'

const sectionIcons: IconName[] = ['question', 'flask', 'microscope', 'people']

export function Research() {
  return (
    <Section id="research" tone="navy" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 top-10 h-[480px] w-[480px] rounded-full bg-teal/25 blur-3xl" />
      <SectionHeading
        light
        eyebrow="Research & Scientific Exploration"
        title="Research Interests & Scientific Inquiry"
        intro="Two independent investigations that connect laboratory methods with questions that matter for everyday health decisions."
      />

      <div className="relative space-y-8">
        {research.map((r, idx) => (
          <Reveal key={r.id}>
            <article className="overflow-hidden rounded-[1.75rem] bg-ivory text-charcoal shadow-lift">
              <div className="grid lg:grid-cols-[0.42fr_0.58fr]">
                <div className="relative flex flex-col justify-between gap-8 bg-gradient-to-br from-sage-100 via-ivory to-teal-100 p-8 md:p-10">
                  <span className="pointer-events-none absolute right-6 top-2 font-display text-[9rem] leading-none text-navy/[0.05]">0{idx + 1}</span>
                  <div className="relative">
                    <div className="mb-5 flex flex-wrap items-center gap-3">
                      <StatusBadge status={r.status} />
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">{r.label}</span>
                    </div>
                    <h3 className="font-display text-xl leading-snug text-navy md:text-2xl">{r.title}</h3>
                  </div>
                  <div className="relative space-y-4">
                    {r.status === 'published' && (
                      <p className="text-sm text-charcoal/70">
                        <span className="font-semibold text-navy">Publication: </span>
                        {r.publicationDetails || <span className="italic text-charcoal/50">details to be added</span>}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {r.links.map((l, i) => (
                        <LinkButton key={l.label} link={l} icon={i === 0 ? 'file' : 'external'} variant={i === 0 ? 'primary' : 'outline'} className="!px-4 !py-2.5 !text-[13px]" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="grid gap-px bg-navy/[0.07] sm:grid-cols-2">
                  {r.sections.map((s, i) => (
                    <div key={s.heading} className="bg-white p-7">
                      <div className="mb-3 flex items-center gap-2.5 text-teal">
                        <Icon name={sectionIcons[i % sectionIcons.length]} className="h-5 w-5" />
                        <h4 className="text-xs font-bold uppercase tracking-[0.14em]">{s.heading}</h4>
                      </div>
                      <p className="text-sm leading-relaxed text-charcoal/75">{s.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
