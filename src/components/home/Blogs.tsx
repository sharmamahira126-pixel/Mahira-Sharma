import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { posts } from '../../content/blogs'
import { Reveal, Section, SectionHeading } from '../ui/primitives'

const PREVIEW = 8

export function Blogs() {
  const topics = useMemo(() => ['All', ...Array.from(new Set(posts.map((p) => p.topic)))], [])
  const [topic, setTopic] = useState('All')
  const [expanded, setExpanded] = useState(false)

  const [lead, ...others] = posts
  const list = topic === 'All' ? others : posts.filter((p) => p.topic === topic)
  const visible = expanded || topic !== 'All' ? list : list.slice(0, PREVIEW)

  return (
    <Section id="blogs" tone="white">
      <SectionHeading
        number="06"
        eyebrow="Writing"
        title="Everyday questions, answered with biochemistry"
        intro={`${posts.length} short essays. Each one starts with something ordinary (a skipped breakfast, a cup of chai, a cut apple) and follows it down to the molecules.`}
      />

      <div className="md:ml-[240px]">
        {/* Lead essay */}
        <Reveal>
          <Link to={`/writing/${lead.slug}`} className="group block border-y border-navy/15 py-8">
            <p className="smallcaps text-[13px] font-semibold text-teal">
              Start here · {lead.topic}
            </p>
            <h3 className="mt-2 max-w-3xl font-display text-[2rem] leading-[1.15] text-navy decoration-sage decoration-2 underline-offset-[6px] group-hover:underline sm:text-[2.4rem]">
              {lead.title}
            </h3>
            <p className="mt-4 max-w-2xl text-[1.05rem] leading-[1.8] text-charcoal/75">{lead.paragraphs[0]}</p>
            <p className="mt-4 text-sm font-semibold text-navy">
              Read the essay <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              <span className="ml-3 font-normal text-charcoal/50">{lead.minutes} min</span>
            </p>
          </Link>
        </Reveal>

        {/* Topic filter */}
        <Reveal className="mt-10">
          <div className="flex flex-wrap items-center gap-y-2 text-[15px]" role="tablist" aria-label="Filter essays by topic">
            {topics.map((t, i) => (
              <span key={t} className="flex items-center">
                {i > 0 && <span className="px-2 text-charcoal/25">/</span>}
                <button
                  role="tab"
                  aria-selected={topic === t}
                  onClick={() => setTopic(t)}
                  className={`transition-colors ${topic === t ? 'font-semibold text-navy underline decoration-sage decoration-2 underline-offset-[6px]' : 'text-charcoal/60 hover:text-navy'}`}
                >
                  {t}
                </button>
              </span>
            ))}
          </div>
        </Reveal>

        {/* Index */}
        <ol className="mt-5 border-t border-navy/15">
          {visible.map((p) => {
            const n = posts.indexOf(p) + 1
            return (
              <li key={p.slug}>
                <Link to={`/writing/${p.slug}`} className="group grid grid-cols-[2.25rem_1fr] gap-x-3 border-b border-navy/10 py-4 sm:grid-cols-[2.5rem_1fr_170px] sm:items-baseline">
                  <span className="font-display text-sm italic text-charcoal/40 tabular-nums">{String(n).padStart(2, '0')}</span>
                  <span className="font-display text-[1.15rem] leading-snug text-navy group-hover:text-teal">{p.title}</span>
                  <span className="col-start-2 text-sm text-charcoal/50 sm:col-start-auto sm:text-right">
                    {p.topic}
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>

        {topic === 'All' && list.length > PREVIEW && (
          <button onClick={() => setExpanded((e) => !e)} className="ink-link mt-5 text-sm font-semibold">
            {expanded ? 'Show fewer' : `Show all ${posts.length} essays`}
          </button>
        )}
      </div>
    </Section>
  )
}
