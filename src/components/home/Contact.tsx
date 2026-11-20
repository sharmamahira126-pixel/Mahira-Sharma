import { Link } from 'react-router-dom'
import { site } from '../../content/site'
import { Icon } from '../ui/Icon'
import { LinkButton, Reveal } from '../ui/primitives'

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 bg-ivory py-20 md:py-28">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-14 text-ivory shadow-lift sm:px-12 md:py-20">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sage/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-teal/30 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
              <div>
                <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-sage-200">
                  <span className="h-px w-8 bg-sage-200" /> Contact
                </p>
                <h2 className="font-display text-3xl leading-tight sm:text-5xl">Let’s talk science, health & impact.</h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-ivory/75">
                  I welcome conversations with educators, researchers, healthcare professionals and students who share an interest in biochemistry, biomedical science and public health.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <LinkButton link={{ label: 'Connect on LinkedIn', href: site.linkedinUrl }} icon="linkedin" variant="light" />
                {site.contactEmail && <LinkButton link={{ label: site.contactEmail, href: `mailto:${site.contactEmail}` }} icon="mail" variant="light" />}
                <LinkButton link={{ label: 'Download Resume', href: site.resumeUrl }} icon="download" variant="light" download />
                <Link to="/ironwise" className="mt-2 inline-flex items-center justify-center gap-2 text-sm font-semibold text-sage-200 hover:text-white">
                  <Icon name="drop" className="h-4 w-4" /> Explore IronWise
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
