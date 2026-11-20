/**
 * Infographic: Iron → Haemoglobin → Oxygen transport.
 * Pure SVG + HTML so it scales crisply and needs no image files.
 */
export function OxygenInfographic() {
  const steps = [
    {
      n: '1',
      title: 'Iron from food',
      text: 'Iron absorbed from the diet is used to build haemoglobin.',
      art: (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <circle cx="60" cy="60" r="44" fill="#E7EDE7" />
          <path d="M38 78c0-22 14-36 44-38 0 26-16 38-44 38z" fill="#829B86" />
          <path d="M38 78l26-24" stroke="#F8F7F2" strokeWidth="3" strokeLinecap="round" />
          <circle cx="84" cy="80" r="14" fill="#B5474B" />
          <text x="84" y="85" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="Manrope, sans-serif">Fe</text>
        </svg>
      ),
    },
    {
      n: '2',
      title: 'Haemoglobin forms',
      text: 'Inside red blood cells, iron sits at the heart of haemoglobin.',
      art: (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <ellipse cx="60" cy="60" rx="46" ry="40" fill="#B5474B" />
          <ellipse cx="60" cy="60" rx="24" ry="18" fill="#9c3a3e" />
          {[[42, 48], [78, 48], [42, 74], [78, 74]].map(([x, y]) => (
            <g key={`${x}${y}`}>
              <circle cx={x} cy={y} r="8" fill="#F6E7E5" />
              <text x={x} y={y + 3.5} textAnchor="middle" fontSize="9" fontWeight="700" fill="#B5474B" fontFamily="Manrope, sans-serif">Fe</text>
            </g>
          ))}
        </svg>
      ),
    },
    {
      n: '3',
      title: 'Oxygen is collected',
      text: 'In the lungs, oxygen binds to haemoglobin.',
      art: (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <path d="M60 18v40" stroke="#527F80" strokeWidth="5" strokeLinecap="round" />
          <path d="M54 40c-22-6-34 18-34 38 0 14 8 20 18 20s16-8 16-20zM66 40c22-6 34 18 34 38 0 14-8 20-18 20s-16-8-16-20z" fill="#E3ECEC" stroke="#527F80" strokeWidth="3" />
          {[[36, 72], [84, 72], [44, 88], [76, 88]].map(([x, y]) => (
            <g key={`${x}${y}`}>
              <circle cx={x} cy={y} r="7" fill="#527F80" />
              <text x={x} y={y + 3} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#fff" fontFamily="Manrope, sans-serif">O₂</text>
            </g>
          ))}
        </svg>
      ),
    },
    {
      n: '4',
      title: 'Delivered to the body',
      text: 'Blood carries oxygen to muscles, brain and organs for energy.',
      art: (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <circle cx="60" cy="60" r="44" fill="#172B45" />
          <path d="M60 30c8 0 14 6 14 14s-6 14-14 14-14-6-14-14 6-14 14-14zM38 92c0-14 10-24 22-24s22 10 22 24" fill="none" stroke="#F8F7F2" strokeWidth="4" strokeLinecap="round" />
          <path d="M84 26l-6 12h8l-6 12" fill="none" stroke="#D2DDD3" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ]

  return (
    <figure className="rounded-[1.75rem] border border-navy/[0.07] bg-white p-6 shadow-card sm:p-10">
      <figcaption className="mb-8 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose-iron">Infographic</p>
        <p className="mt-2 font-display text-2xl text-navy">From Iron to Energy: How Oxygen Travels</p>
      </figcaption>
      <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        <svg className="pointer-events-none absolute left-[12%] right-[12%] top-12 hidden h-2 w-[76%] lg:block" preserveAspectRatio="none" viewBox="0 0 100 2" aria-hidden="true">
          <line x1="0" y1="1" x2="100" y2="1" stroke="#B5474B" strokeWidth="1.2" strokeDasharray="3 3" className="animate-flow" vectorEffect="non-scaling-stroke" />
        </svg>
        {steps.map((s) => (
          <li key={s.n} className="relative flex flex-col items-center text-center">
            <div className="relative rounded-full bg-white p-1">{s.art}</div>
            <span className="mt-3 grid h-7 w-7 place-items-center rounded-full bg-rose-iron text-xs font-bold text-white">{s.n}</span>
            <p className="mt-3 font-display text-lg text-navy">{s.title}</p>
            <p className="mt-1 max-w-[16rem] text-sm leading-relaxed text-charcoal/70">{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="mx-auto mt-8 max-w-2xl rounded-xl bg-rose-soft px-5 py-4 text-center text-sm leading-relaxed text-navy">
        <strong className="font-semibold">When iron is low,</strong> the body makes less haemoglobin, so less oxygen reaches the tissues. This is why anaemia often feels like tiredness and breathlessness.
      </p>
    </figure>
  )
}
