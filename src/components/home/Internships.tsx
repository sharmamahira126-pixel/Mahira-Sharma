import { courses, internships } from '../../content/portfolio'
import { Icon } from '../ui/Icon'
import { Card, ImageSlot, LinkButton, Reveal, Section, SectionHeading, StatusBadge } from '../ui/primitives'

export function Internships() {
  const c = internships.completed
  return (
    <Section id="internships">
      <SectionHeading
        eyebrow="Internships & Professional Exploration"
        title="Learning Inside Real Organisations"
        intro="Industry exposure helps me understand how science becomes products, services and patient care."
      />

      {/* Completed */}
      <Reveal>
        <div className="grid overflow-hidden rounded-[1.75rem] border border-navy/[0.07] bg-white shadow-card lg:grid-cols-[1.2fr_0.8fr]">
          <div className="p-8 md:p-10">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <StatusBadge status="completed" />
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal/55">
                <Icon name="briefcase" className="h-4 w-4" /> Completed Experience
              </span>
            </div>
            <h3 className="font-display text-3xl text-navy">{c.title}</h3>
            <p className="mt-1 font-medium text-teal">{c.subtitle}</p>
            <p className="mt-5 leading-relaxed text-charcoal/75">{c.summary}</p>

            <div className="mt-7 rounded-2xl border-l-4 border-sage bg-ivory p-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-teal">Personal Reflection</p>
              {c.reflection ? (
                <p className="font-display text-lg italic leading-relaxed text-navy">“{c.reflection}”</p>
              ) : (
                <p className="text-sm italic text-charcoal/50">A personal reflection on this internship will be added here.</p>
              )}
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {c.documents.map((d) => (
                <LinkButton key={d.label} link={d} icon="file" className="!px-4 !py-2.5 !text-[13px]" />
              ))}
            </div>
          </div>
          <div className="bg-sage-100/60 p-6 md:p-8">
            <ImageSlot image={c.certificate} aspect="aspect-[4/3] lg:aspect-auto lg:h-full" />
          </div>
        </div>
      </Reveal>

      {/* Planned */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {internships.planned.map((p, i) => (
          <Reveal key={p.title} delay={i * 100}>
            <div className="h-full rounded-2xl border-2 border-dashed border-navy/15 bg-ivory p-7 transition-colors hover:border-sage">
              <div className="mb-4 flex items-center justify-between">
                <StatusBadge status="planned" />
                <Icon name={i === 0 ? 'flask' : 'pill'} className="h-6 w-6 text-sage" />
              </div>
              <h3 className="font-display text-xl text-navy">{p.title}</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/50">Setting</dt>
                  <dd className="text-charcoal/80">{p.where}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/50">Duration</dt>
                  <dd className="text-charcoal/80">{p.duration}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/50">Learning focus</dt>
                  <dd className="leading-relaxed text-charcoal/80">{p.focus}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Online learning */}
      <div id="learning" className="scroll-mt-24 pt-24">
        <SectionHeading eyebrow="Online Learning" title="Continuing to Learn Beyond the Classroom" />
        <div className="grid gap-6 md:grid-cols-2">
          {courses.map((co) => (
            <Reveal key={co.title}>
              <Card className="h-full p-7">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-teal-100 text-teal">
                    <Icon name="globe" className="h-6 w-6" />
                  </span>
                  <StatusBadge status={co.status} />
                </div>
                <h3 className="font-display text-2xl text-navy">{co.title}</h3>
                <p className="mt-1 text-sm font-medium text-teal">{co.provider}</p>
                <p className="mt-4 text-sm leading-relaxed text-charcoal/75">{co.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <LinkButton link={co.courseLink} icon="external" className="!px-4 !py-2.5 !text-[13px]" />
                  <LinkButton link={co.certificate} icon="award" className="!px-4 !py-2.5 !text-[13px]" />
                </div>
              </Card>
            </Reveal>
          ))}
          <Reveal delay={100}>
            <div className="flex h-full min-h-[220px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-navy/10 p-7 text-center">
              <Icon name="book" className="mb-3 h-7 w-7 text-sage" />
              <p className="font-display text-lg text-navy/70">More courses to be added</p>
              <p className="mt-1 text-sm text-charcoal/50">Completed courses and certificates will appear here.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
