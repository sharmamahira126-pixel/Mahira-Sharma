import { academics } from '../../content/portfolio'
import { Icon } from '../ui/Icon'
import { Reveal, Section, SectionHeading } from '../ui/primitives'

export function Academics() {
  const { schools, cbse, ib, distinctions } = academics
  return (
    <Section id="academics">
      <SectionHeading
        eyebrow="Academic Profile"
        title="An Education Rooted in Science"
        intro="From the CBSE curriculum to the International Baccalaureate Diploma Programme, with Biology and Chemistry at Higher Level."
      />

      {/* Schools timeline */}
      <div className="relative grid gap-6 md:grid-cols-2">
        <div className="absolute left-0 right-0 top-[38px] hidden h-px bg-gradient-to-r from-sage via-teal to-navy md:block" />
        {schools.map((s, i) => (
          <Reveal key={s.school} delay={i * 120}>
            <div className="relative">
              <span className={`relative z-10 mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider ${i === 0 ? 'bg-sage text-white' : 'bg-navy text-ivory'}`}>
                <Icon name="book" className="h-4 w-4" />
                {s.grades}
              </span>
              <div className="rounded-2xl border border-navy/[0.07] bg-white p-7 shadow-card">
                <h3 className="font-display text-2xl text-navy">{s.school}</h3>
                {s.place && <p className="mt-1 text-sm text-charcoal/60">{s.place}</p>}
                <p className="mt-4 inline-block rounded-lg bg-ivory px-3 py-1.5 text-sm font-medium text-teal">{s.curriculum}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] [&>*]:min-w-0">
        {/* CBSE results */}
        <Reveal>
          <div className="h-full overflow-hidden rounded-2xl border border-navy/[0.07] bg-white shadow-card">
            <div className="border-b border-navy/[0.07] px-6 py-5">
              <h3 className="font-display text-xl text-navy">Academic Results · CBSE</h3>
              <p className="mt-1 text-sm text-charcoal/60">Final examination marks, out of 100</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-ivory text-left text-[11px] uppercase tracking-wider text-charcoal/60">
                    <th className="px-6 py-3 font-semibold">Subject</th>
                    {cbse.columns.map((c) => (
                      <th key={c} className="px-4 py-3 text-right font-semibold">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {cbse.rows.map((r) => (
                    <tr key={r.subject} className="border-t border-navy/[0.05] transition-colors hover:bg-sage-100/40">
                      <td className="px-6 py-3.5 font-medium text-navy">{r.subject}</td>
                      {r.scores.map((s, i) => (
                        <td key={i} className="px-4 py-3.5 text-right tabular-nums text-charcoal">
                          <span className="inline-flex items-center gap-2">
                            <span className="hidden h-1.5 w-14 overflow-hidden rounded-full bg-navy/[0.06] sm:block">
                              <span className="block h-full rounded-full bg-sage" style={{ width: `${s}%` }} />
                            </span>
                            {s}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        {/* IB results */}
        <Reveal delay={120}>
          <div className="h-full overflow-hidden rounded-2xl bg-navy text-ivory shadow-lift">
            <div className="border-b border-white/10 px-6 py-5">
              <h3 className="font-display text-xl">IB Diploma Programme · Subjects & Scores</h3>
              <p className="mt-1 text-sm text-ivory/60">Scores on the IB 1–7 scale</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wider text-sage-200">
                    <th className="px-6 py-3 font-semibold">Subject</th>
                    {ib.columns.map((c) => (
                      <th key={c} className="px-3 py-3 text-center font-semibold">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ib.rows.map((r) => (
                    <tr key={r.subject} className="border-t border-white/[0.07] transition-colors hover:bg-white/[0.04]">
                      <td className="px-6 py-3.5">
                        <span className="font-medium">{r.subject}</span>
                        <span className={`ml-2 rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wider ${r.level === 'HL' ? 'bg-sage text-navy' : 'bg-white/10 text-ivory/80'}`}>{r.level}</span>
                      </td>
                      {r.scores.map((s, i) => (
                        <td key={i} className="px-3 py-3.5 text-center">
                          {s === null ? <span className="text-xs italic text-ivory/40">To be updated</span> : <span className="font-display text-lg tabular-nums">{s}</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr className="border-t border-white/20 bg-white/[0.04]">
                    <td className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-sage-200">Total (as recorded)</td>
                    {ib.totals.map((t, i) => (
                      <td key={i} className="px-3 py-3.5 text-center">
                        {t === null ? <span className="text-ivory/35">—</span> : <span className="font-display text-xl text-sage-200">{t}</span>}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="px-6 py-4 text-xs leading-relaxed text-ivory/55">{ib.note}</p>
          </div>
        </Reveal>
      </div>

      {distinctions.length > 0 && (
        <Reveal className="mt-8">
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-sage/40 bg-sage-100/50 px-6 py-4">
            <Icon name="award" className="h-5 w-5 text-teal" />
            <span className="text-xs font-semibold uppercase tracking-wider text-teal">Distinction</span>
            {distinctions.map((d) => (
              <span key={d} className="text-sm text-navy">{d}</span>
            ))}
          </div>
        </Reveal>
      )}
    </Section>
  )
}
