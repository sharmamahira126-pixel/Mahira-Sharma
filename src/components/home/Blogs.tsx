import { blogs } from '../../content/portfolio'
import { Icon } from '../ui/Icon'
import { assetUrl, ImageSlot, Reveal, Section, SectionHeading } from '../ui/primitives'

export function Blogs() {
  return (
    <Section id="blogs" tone="white">
      <SectionHeading
        eyebrow="Blogs & Writing"
        title="Writing About Science & Society"
        intro="Essays and articles on the science of health, and the ethical and social questions around it. New pieces will be published here."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((b, i) => {
          const live = Boolean(b.href)
          const body = (
            <>
              <div className="overflow-hidden rounded-xl">
                <ImageSlot image={b.cover} aspect="aspect-[16/10]" rounded="rounded-xl" className="transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col pt-5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal">{b.topic}</span>
                  {!live && <span className="rounded-full bg-ivory px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-charcoal/50">Forthcoming</span>}
                </div>
                <h3 className="font-display text-xl leading-snug text-navy">{b.title || `Upcoming article on ${b.topic.toLowerCase()}`}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/70">{b.excerpt}</p>
                <span className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${live ? 'text-navy group-hover:text-teal' : 'text-charcoal/35'}`}>
                  {live ? 'Read article' : 'Coming soon'}
                  <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </>
          )
          return (
            <Reveal key={b.topic} delay={(i % 3) * 80}>
              {live ? (
                <a href={assetUrl(b.href)} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col">{body}</a>
              ) : (
                <div className="group flex h-full flex-col">{body}</div>
              )}
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
