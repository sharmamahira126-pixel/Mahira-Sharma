import { Link } from 'react-router-dom'
import { site } from '../../content/site'

export function Footer({ variant = 'portfolio' }: { variant?: 'portfolio' | 'ironwise' }) {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-navy/[0.07] bg-white">
      <div className="mx-auto flex max-w-site flex-col gap-6 px-4 py-10 text-sm text-charcoal/60 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-lg text-navy">{variant === 'ironwise' ? 'IronWise' : site.name}</p>
          <p className="mt-1">
            {variant === 'ironwise'
              ? 'A student-led anaemia-awareness initiative. Educational content only, not medical advice.'
              : 'Biochemistry · Biomedical Science · Public Health'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link to="/" onClick={() => window.scrollTo({ top: 0 })} className="hover:text-navy">Portfolio</Link>
          <Link to="/ironwise" onClick={() => window.scrollTo({ top: 0 })} className="hover:text-navy">IronWise</Link>
          {site.linkedinUrl && (
            <a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-navy">LinkedIn</a>
          )}
          <span>© {year} {site.name}</span>
        </div>
      </div>
    </footer>
  )
}
