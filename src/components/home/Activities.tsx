import { useMemo, useState } from 'react'
import { activities, type Activity } from '../../content/portfolio'
import { Icon } from '../ui/Icon'
import { Card, ImageSlot, LinkButton, Reveal, Section, SectionHeading, StatusBadge } from '../ui/primitives'

const filters = ['All', 'Professional', 'Competition', 'Leadership', 'Community', 'Virtual Experience', 'Writing'] as const

function ActivityCard({ a }: { a: Activity }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <div className="relative">
        <ImageSlot image={a.image} aspect="aspect-[16/10]" rounded="rounded-none" />
        {a.achievement && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-navy/90 px-3 py-1.5 text-xs font-semibold text-ivory shadow backdrop-blur">
            <Icon name="award" className="h-3.5 w-3.5 text-sage-200" />
            {a.achievement}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <StatusBadge status={a.status} />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/50">{a.category}</span>
          {a.period && <span className="text-[11px] text-charcoal/50">· {a.period}</span>}
        </div>
        <h3 className="font-display text-xl leading-snug text-navy">{a.title}</h3>
        <p className="mt-1 text-sm font-medium text-teal">
          {a.role}
          {a.organisation && <span className="text-charcoal/55"> · {a.organisation}</span>}
        </p>
        <ul className="mt-4 flex-1 space-y-2 text-sm leading-relaxed text-charcoal/75">
          {a.points.map((p) => (
            <li key={p} className="flex gap-2.5">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sage" />
              {p}
            </li>
          ))}
        </ul>
        {a.link && (
          <div className="mt-5 border-t border-navy/[0.06] pt-4">
            <LinkButton link={a.link} icon="file" variant="ghost" className="!px-0 !py-1" />
          </div>
        )}
      </div>
    </Card>
  )
}

export function Activities() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const shown = useMemo(() => (filter === 'All' ? activities : activities.filter((a) => a.category === filter)), [filter])
  const available = filters.filter((f) => f === 'All' || activities.some((a) => a.category === f))

  return (
    <Section id="activities" tone="white">
      <SectionHeading
        eyebrow="Activities, Achievements & Leadership"
        title="Experiences Beyond Academics"
        intro="Professional exposure, competitions, leadership roles and community initiatives that have shaped how I think about science and society."
      />

      <Reveal className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Filter activities">
          {available.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition-all ${filter === f ? 'bg-navy text-ivory shadow-card' : 'bg-ivory text-charcoal/70 hover:bg-sage-100 hover:text-navy'}`}
            >
              {f}
            </button>
          ))}
        </div>
        <p className="flex items-center gap-2 text-xs text-charcoal/60">
          <StatusBadge status="completed" />
          <span>All listed activities are completed. Planned work appears under Internships.</span>
        </p>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((a, i) => (
          <Reveal key={a.id} delay={(i % 3) * 80}>
            <ActivityCard a={a} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
