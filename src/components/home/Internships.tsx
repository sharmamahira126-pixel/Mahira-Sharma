import { courses, internships } from '../../content/portfolio'
import { ImageSlot, LinkButton, Reveal, Section, SectionHeading, StatusBadge } from '../ui/primitives'

export function Internships() {
  const c = internships.completed
  return (
    <Section id="internships">
      <SectionHeading
        number="05"
        eyebrow="Internships"
        title="Learning inside real organisations"
        intro="Industry exposure helps me see how science turns into products, services and patient care."
      />

      <div className="md:ml-[240px]">
        {/* Completed */}
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[1fr_240px]">
            <div>
              <StatusBadge status="completed" />
              <h3 className="mt-2 font-display text-[1.9rem] leading-tight text-navy">{c.title}</h3>
              <p className="mt-1 italic text-charcoal/65">{c.subtitle}</p>
              <p className="mt-5 max-w-2xl text-[1.02rem] leading-[1.8] text-charcoal/80">{c.summary}</p>

              <div className="mt-7 max-w-2xl border-l-2 border-sage pl-5">
                <p className="font-display text-[15px] italic text-teal">In my own words</p>
                {c.reflection ? (
                  <p className="mt-2 font-display text-lg leading-relaxed text-navy">“{c.reflection}”</p>
                ) : (
                  <p className="mt-1 font-hand text-xl text-charcoal/45">reflection to be written…</p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2">
                {c.documents.map((d) => (
                  <LinkButton key={d.label} link={d} variant="ghost" />
                ))}
              </div>
            </div>
            <ImageSlot image={{ ...c.certificate, alt: c.certificate.src ? c.certificate.alt : 'Meril certificate' }} aspect="aspect-[3/4]" pinned tilt={2} className="mx-auto w-full max-w-[240px] self-start" />
          </div>
        </Reveal>

        {/* Planned */}
        <Reveal className="mt-14">
          <p className="font-display text-[15px] italic text-teal">Next, I hope to…</p>
          <ul className="mt-3 border-t border-dashed border-navy/25">
            {internships.planned.map((p) => (
              <li key={p.title} className="grid gap-2 border-b border-dashed border-navy/25 py-5 sm:grid-cols-[1fr_1.2fr] sm:gap-8">
                <div>
                  <StatusBadge status="planned" />
                  <h3 className="mt-1 font-display text-lg leading-snug text-navy">{p.title}</h3>
                  <p className="mt-1 text-sm text-charcoal/55">
                    {p.where} · {p.duration}
                  </p>
                </div>
                <p className="text-[15px] leading-relaxed text-charcoal/75">{p.focus}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Online learning */}
        <Reveal className="mt-16" >
          <div id="learning" className="scroll-mt-24">
            <h3 className="font-display text-[1.6rem] text-navy">Online learning</h3>
            <ul className="mt-4 border-t border-navy/15">
              {courses.map((co) => (
                <li key={co.title} className="grid gap-3 border-b border-navy/10 py-5 sm:grid-cols-[1fr_1.2fr] sm:gap-8">
                  <div>
                    <StatusBadge status={co.status} />
                    <p className="mt-1 font-display text-lg text-navy">{co.title}</p>
                    <p className="text-sm text-charcoal/55">{co.provider}</p>
                  </div>
                  <div>
                    <p className="text-[15px] leading-relaxed text-charcoal/75">{co.description}</p>
                    <div className="mt-2 flex flex-wrap gap-x-6">
                      <LinkButton link={co.courseLink} variant="ghost" />
                      <LinkButton link={co.certificate} variant="ghost" />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
