import { useEffect } from 'react'
import { Footer } from '../components/layout/Footer'
import { Navbar, type NavItem } from '../components/layout/Navbar'
import { IWAmbassadors, IWFounder, IWGallery, IWHero, IWHub, IWImpact, IWIntro, IWLearn, IWProblem, IWToolkit } from '../components/ironwise/Sections'
import { Icon } from '../components/ui/Icon'
import { ImageSlot } from '../components/ui/primitives'
import { iw } from '../content/ironwise'
import { usePageMeta } from '../hooks/usePageMeta'

const items: NavItem[] = [
  { id: 'iw-about', label: 'About' },
  { id: 'problem', label: 'Why It Matters' },
  { id: 'learn', label: 'Learn' },
  { id: 'hub', label: 'Digital Hub' },
  { id: 'ambassadors', label: 'Ambassadors' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'impact', label: 'Impact' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'founder', label: 'Founder' },
  { id: 'portfolio', label: 'Portfolio', to: '/', highlight: true },
]

export default function IronWise() {
  usePageMeta(
    'IronWise | Anaemia Awareness for Adolescent Girls',
    'IronWise is a student-led public health initiative making anaemia awareness accessible, bilingual and measurable for adolescent girls in India, through a digital hub, peer Iron Ambassadors and measured impact.',
    '#E0444F',
  )
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <>
      <Navbar
        theme="ironwise"
        homeRoute="/ironwise"
        items={items}
        brand={
          <span className="flex items-center gap-2.5">
            {iw.logo.src ? (
              <span className="h-9 w-9 overflow-hidden rounded-full"><ImageSlot image={iw.logo} aspect="aspect-square" rounded="rounded-full" /></span>
            ) : (
              <span className="grid h-9 w-9 place-items-center rounded-full bg-rose-iron text-white">
                <Icon name="drop" className="h-5 w-5" strokeWidth={2} />
              </span>
            )}
            <span className="font-display text-lg font-semibold tracking-wide text-navy">
              Iron<span className="text-rose-iron">Wise</span>
            </span>
          </span>
        }
      />
      <main>
        <IWHero />
        <IWIntro />
        <IWProblem />
        <IWLearn />
        <IWHub />
        <IWAmbassadors />
        <IWToolkit />
        <IWImpact />
        <IWGallery />
        <IWFounder />
      </main>
      <Footer variant="ironwise" />
    </>
  )
}
