import type { ImageAsset } from './types'
import type { NavItem } from '../components/layout/Navbar'

/**
 * Global profile + links. Edit these first.
 * Private details (phone, home address, parent info, personal email) are
 * intentionally NOT stored here; keep them out of the public website.
 */
export const site = {
  name: 'Mahira Sharma',
  /** Path to resume PDF, e.g. 'documents/Mahira-Sharma-Resume.pdf'. Empty = "Coming soon". */
  resumeUrl: '',
  /** Full LinkedIn profile URL, e.g. 'https://www.linkedin.com/in/your-handle'. */
  linkedinUrl: '',
  /** Optional public contact email. Leave empty to show LinkedIn only. */
  contactEmail: '',
  location: 'Gujarat, India',

  portrait: {
    src: '',
    alt: "Mahira Sharma's professional photograph",
  } satisfies ImageAsset,
  aboutPhoto: {
    src: '',
    alt: 'Mahira in a laboratory, classroom or field setting',
  } satisfies ImageAsset,
}

/** Main navigation. Items without `to` scroll to the section with that id on the homepage. */
export const navLinks: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'academics', label: 'Academics' },
  { id: 'activities', label: 'Activities' },
  { id: 'research', label: 'Research' },
  { id: 'internships', label: 'Internships' },
  { id: 'blogs', label: 'Blogs' },
  { id: 'ironwise', label: 'IronWise', to: '/ironwise', highlight: true },
  { id: 'contact', label: 'Contact' },
]
