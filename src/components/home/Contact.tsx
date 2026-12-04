import { Link } from 'react-router-dom'
import { site } from '../../content/site'
import { LinkButton, Reveal, Section, SectionHeading } from '../ui/primitives'

export function Contact() {
  return (
    <Section id="contact">
      <SectionHeading number="07" eyebrow="Contact" title="Let’s talk science, health and impact" />
      <Reveal className="grid gap-10 md:ml-[240px] lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="max-w-xl text-[1.1rem] leading-[1.8] text-charcoal/80">
            I’d be glad to hear from educators, researchers, healthcare professionals and other students who care about biochemistry, biomedical science or public health, whether it’s about an essay here, my research, or IronWise.
          </p>
          <p className="mt-6 -rotate-1 font-hand text-3xl text-navy">— Mahira</p>
        </div>
        <ul className="divide-y divide-navy/10 border-y border-navy/15 text-[15px]">
          <li className="flex items-center justify-between py-3.5">
            <span className="text-charcoal/55">LinkedIn</span>
            <LinkButton link={{ label: 'Connect', href: site.linkedinUrl }} variant="ghost" />
          </li>
          {site.contactEmail && (
            <li className="flex items-center justify-between py-3.5">
              <span className="text-charcoal/55">Email</span>
              <a className="ink-link text-sm font-semibold" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </li>
          )}
          <li className="flex items-center justify-between py-3.5">
            <span className="text-charcoal/55">Résumé</span>
            <LinkButton link={{ label: 'Download', href: site.resumeUrl }} variant="ghost" download />
          </li>
          <li className="flex items-center justify-between py-3.5">
            <span className="text-charcoal/55">IronWise</span>
            <Link to="/ironwise" className="ink-link inline-flex items-center gap-1.5 text-sm font-semibold">Visit the project →</Link>
          </li>
        </ul>
      </Reveal>
    </Section>
  )
}
