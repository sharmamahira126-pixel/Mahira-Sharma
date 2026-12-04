import { academics } from '../../content/portfolio'
import { Reveal, Section, SectionHeading } from '../ui/primitives'

export function Academics() {
  const { schools, cbse, ib, distinctions } = academics
  return (
    <Section id="academics" tone="white">
      <SectionHeading
        number="02"
        eyebrow="Academics"
        title="Where I have studied, and how it has gone"
        intro="CBSE through Grade 10, then the IB Diploma Programme with Biology, Chemistry and Mathematics at Higher Level."
      />

      <div className="md:ml-[240px]">
        {/* Schools */}
        <Reveal>
          <ol className="border-t border-navy/15">
            {schools.map((s) => (
              <li key={s.school} className="grid gap-1 border-b border-navy/10 py-5 sm:grid-cols-[160px_1fr_auto] sm:items-baseline sm:gap-6">
                <span className="smallcaps text-[13px] font-semibold text-teal">{s.grades}</span>
                <span>
                  <span className="font-display text-xl text-navy">{s.school}</span>
                  {s.place && <span className="block text-sm text-charcoal/55">{s.place}</span>}
                </span>
                <span className="text-sm italic text-charcoal/70">{s.curriculum}</span>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="mt-14 grid gap-12 xl:grid-cols-[0.8fr_1.2fr] [&>*]:min-w-0">
          {/* CBSE */}
          <Reveal>
            <h3 className="font-display text-xl text-navy">CBSE results</h3>
            <p className="mt-1 text-sm text-charcoal/55">Final examinations, marks out of 100</p>
            <table className="mt-5 w-full text-[15px]">
              <thead>
                <tr className="border-b border-navy/30 text-left">
                  <th className="smallcaps pb-2 font-semibold text-charcoal/60">Subject</th>
                  {cbse.columns.map((c) => (
                    <th key={c} className="smallcaps pb-2 text-right font-semibold text-charcoal/60">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cbse.rows.map((r) => (
                  <tr key={r.subject} className="border-b border-navy/[0.08]">
                    <td className="py-2.5 text-charcoal">{r.subject}</td>
                    {r.scores.map((s, i) => (
                      <td key={i} className={`py-2.5 text-right font-display tabular-nums ${s >= 95 ? 'text-teal' : 'text-navy'}`}>{s}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          {/* IB */}
          <Reveal delay={100}>
            <h3 className="font-display text-xl text-navy">IB Diploma Programme</h3>
            <p className="mt-1 text-sm text-charcoal/55">Scores on the 1–7 scale</p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[520px] text-[15px]">
                <thead>
                  <tr className="border-b border-navy/30 text-left">
                    <th className="smallcaps pb-2 font-semibold text-charcoal/60">Subject</th>
                    {ib.columns.map((c) => (
                      <th key={c} className="smallcaps px-2 pb-2 text-center font-semibold leading-tight text-charcoal/60">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ib.rows.map((r) => (
                    <tr key={r.subject} className="border-b border-navy/[0.08]">
                      <td className="py-2.5 pr-3 text-charcoal">
                        {r.subject}
                        <span className={`smallcaps ml-2 text-[12px] font-bold ${r.level === 'HL' ? 'text-teal' : 'text-charcoal/45'}`}>{r.level}</span>
                      </td>
                      {r.scores.map((s, i) => (
                        <td key={i} className="px-2 py-2.5 text-center">
                          {s === null ? <span className="font-hand text-lg text-charcoal/40">to come</span> : <span className="font-display text-lg tabular-nums text-navy">{s}</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr className="border-t border-navy/30">
                    <td className="smallcaps pt-3 text-[13px] font-semibold text-charcoal/60">Total, as recorded</td>
                    {ib.totals.map((t, i) => (
                      <td key={i} className="px-2 pt-3 text-center font-display text-xl text-navy">{t ?? <span className="text-charcoal/30">–</span>}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-charcoal/55">{ib.note}</p>
          </Reveal>
        </div>

        {distinctions.length > 0 && (
          <Reveal className="mt-12 border-t border-navy/10 pt-5">
            {distinctions.map((d) => (
              <p key={d} className="text-[15px] text-charcoal/80">
                <span className="mr-2 font-display italic text-teal">Also —</span>
                {d}
              </p>
            ))}
          </Reveal>
        )}
      </div>
    </Section>
  )
}
