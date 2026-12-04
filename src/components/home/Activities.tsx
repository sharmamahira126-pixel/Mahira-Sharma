import { useMemo, useState } from 'react'
import { activities, type Activity } from '../../content/portfolio'
import { ImageSlot, LinkButton, Reveal, Section, SectionHeading, StatusBadge } from '../ui/primitives'

const filters = ['All', 'Professional', 'Competition', 'Leadership', 'Community', 'Virtual Experience', 'Writing'] as const

function ActivityRow({ a, i }: { a: Activity; i: number }) {
  return (
    <article className="grid gap-5 border-b border-navy/10 py-9 md:grid-cols-[200px_1fr_190px] md:gap-10">
      <div className="flex flex-row flex-wrap items-baseline gap-x-3 gap-y-1 md:flex-col md:gap-1.5">
        <span className="smallcaps text-[13px] font-semibold text-teal">{a.category}</span>
        {a.period && <span className="text-sm text-charcoal/55">{a.period}</span>}
        <StatusBadge status={a.status} />
      </div>

      <div>
        <h3 className="font-display text-[1.5rem] leading-snug text-navy">{a.title}</h3>
        <p className="mt-1 text-[15px] text-charcoal/70">
          {a.role}
          {a.organisation && <span> · {a.organisation}</span>}
        </p>
        {a.achievement && (
          <p className="mt-3 font-display text-[1.05rem] italic text-navy">
            <span className="highlight">{a.achievement}</span>
          </p>
        )}
        <ul className="mt-4 space-y-1.5 text-[15px] leading-relaxed text-charcoal/75">
          {a.points.map((p) => (
            <li key={p} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-charcoal/40">
              {p}
            </li>
          ))}
        </ul>
        {a.link && (
          <div className="mt-4">
            <LinkButton link={a.link} variant="ghost" />
          </div>
        )}
      </div>

      <div className="max-w-[200px] pt-2">
        <ImageSlot image={a.image} aspect="aspect-[4/3]" pinned tilt={i % 2 ? 1.6 : -1.4} />
      </div>
    </article>
  )
}

export function Activities() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const shown = useMemo(() => (filter === 'All' ? activities : activities.filter((a) => a.category === filter)), [filter])
  const available = filters.filter((f) => f === 'All' || activities.some((a) => a.category === f))

  return (
    <Section id="activities">
      <SectionHeading
        number="03"
        eyebrow="Activities"
        title="Experiences beyond academics"
        intro="Work, competitions, clubs and community projects. Everything listed here is finished; plans for the coming year sit under Internships."
      />

      <Reveal className="md:ml-[240px]">
        <div className="flex flex-wrap items-center gap-x-1 gap-y-2 text-[15px]" role="tablist" aria-label="Filter activities">
          {available.map((f, i) => (
            <span key={f} className="flex items-center">
              {i > 0 && <span className="px-2 text-charcoal/25">/</span>}
              <button
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`transition-colors ${filter === f ? 'font-semibold text-navy underline decoration-sage decoration-2 underline-offset-[6px]' : 'text-charcoal/60 hover:text-navy'}`}
              >
                {f}
              </button>
            </span>
          ))}
        </div>
      </Reveal>

      <div className="mt-6 border-t border-navy/15">
        {shown.map((a, i) => (
          <Reveal key={a.id}>
            <ActivityRow a={a} i={i} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
