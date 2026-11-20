import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { About } from '../components/home/About'
import { Academics } from '../components/home/Academics'
import { Activities } from '../components/home/Activities'
import { Blogs } from '../components/home/Blogs'
import { Contact } from '../components/home/Contact'
import { Hero } from '../components/home/Hero'
import { Internships } from '../components/home/Internships'
import { Research } from '../components/home/Research'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { navLinks, site } from '../content/site'
import { scrollToId, usePageMeta } from '../hooks/usePageMeta'

export default function Home() {
  usePageMeta(
    `${site.name} | Biochemistry & Biomedical Science Portfolio`,
    'Portfolio of Mahira Sharma, a high-school IB student exploring Biochemistry, Biomedical Science, healthcare research and public health, and founder of the IronWise anaemia-awareness initiative.',
  )

  // When arriving from the IronWise page via a section link, scroll to that section.
  const location = useLocation()
  useEffect(() => {
    const section = (location.state as { section?: string } | null)?.section
    if (section) requestAnimationFrame(() => setTimeout(() => scrollToId(section), 60))
    else window.scrollTo({ top: 0 })
  }, [location])

  return (
    <>
      <button onClick={() => scrollToId('about')} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </button>
      <Navbar
        homeRoute="/"
        items={navLinks}
        brand={
          <span className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-navy font-display text-sm text-ivory">MS</span>
            <span className="font-display text-lg font-semibold text-navy">{site.name}</span>
          </span>
        }
      />
      <main>
        <Hero />
        <About />
        <Academics />
        <Activities />
        <Research />
        <Internships />
        <Blogs />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
