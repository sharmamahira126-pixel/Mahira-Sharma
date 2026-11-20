import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Icon } from '../ui/Icon'
import { scrollToId } from '../../hooks/usePageMeta'

export interface NavItem {
  id: string
  label: string
  /** Route to navigate to (e.g. '/ironwise'). Without it, the item scrolls to section `id` on `homeRoute`. */
  to?: string
  highlight?: boolean
}

interface Props {
  brand: React.ReactNode
  items: NavItem[]
  /** Route whose sections the plain items scroll to. */
  homeRoute: string
  theme?: 'portfolio' | 'ironwise'
}

/** Sticky, responsive navigation shared by both pages. */
export function Navbar({ brand, items, homeRoute, theme = 'portfolio' }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>('')
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy: highlight the section currently in view.
  useEffect(() => {
    if (pathname !== homeRoute) return
    const sections = items.filter((i) => !i.to).map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [items, pathname, homeRoute])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const go = (item: NavItem) => {
    setOpen(false)
    if (item.to) {
      navigate(item.to)
      window.scrollTo({ top: 0 })
      return
    }
    if (pathname === homeRoute) scrollToId(item.id)
    else navigate(homeRoute, { state: { section: item.id } })
  }

  const isIW = theme === 'ironwise'
  const bar = scrolled
    ? isIW
      ? 'bg-white/90 shadow-[0_1px_0_rgba(23,43,69,.08)] backdrop-blur-md'
      : 'bg-ivory/90 shadow-[0_1px_0_rgba(23,43,69,.08)] backdrop-blur-md'
    : 'bg-transparent'

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${bar}`}>
      <nav className="mx-auto flex h-16 max-w-site items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8" aria-label="Main">
        <Link to={homeRoute} onClick={() => { setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="shrink-0">
          {brand}
        </Link>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {items.map((item) => {
            const isActive = item.to ? pathname === item.to : pathname === homeRoute && active === item.id
            if (item.highlight) {
              return (
                <li key={item.id} className="mx-1.5">
                  <button onClick={() => go(item)} className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${isIW ? 'bg-navy text-ivory hover:bg-navy-700' : 'bg-rose-iron text-white hover:bg-[#9c3a3e]'}`}>
                    <Icon name={isIW ? 'arrow' : 'drop'} className={`h-3.5 w-3.5 ${isIW ? 'rotate-180' : ''}`} strokeWidth={2} />
                    {item.label}
                  </button>
                </li>
              )
            }
            return (
              <li key={item.id}>
                <button
                  onClick={() => go(item)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative rounded-full px-3 py-2 text-[13px] font-medium transition-colors ${isActive ? 'text-navy' : 'text-charcoal/70 hover:text-navy'}`}
                >
                  {item.label}
                  <span className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-teal transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0'}`} />
                </button>
              </li>
            )
          })}
        </ul>

        <button onClick={() => setOpen((o) => !o)} className="grid h-11 w-11 place-items-center rounded-full text-navy hover:bg-navy/5 xl:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
        </button>
      </nav>

      {/* Mobile menu */}
      <div id="mobile-menu" className={`fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-ivory transition-all duration-300 xl:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        <ul className="flex flex-col px-4 py-6 sm:px-6">
          {items.map((item) => (
            <li key={item.id} className="border-b border-navy/[0.07]">
              <button onClick={() => go(item)} className={`flex w-full items-center justify-between py-4 text-left font-display text-2xl ${item.highlight ? (isIW ? 'text-navy' : 'text-rose-iron') : 'text-navy'}`}>
                {item.label}
                <Icon name="arrow" className="h-5 w-5 text-teal" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
