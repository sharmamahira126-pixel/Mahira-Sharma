import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { ImageAsset, LinkAsset, Status } from '../../content/types'
import { Icon, type IconName } from './Icon'

/** Resolve a /public-relative path so it works from any base URL. */
export function assetUrl(path: string) {
  if (!path || /^(https?:|mailto:|data:)/.test(path)) return path
  return import.meta.env.BASE_URL + path.replace(/^\//, '')
}

/* ---------------- Reveal: fade-up on scroll ---------------- */
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) return setShown(true)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${shown ? 'is-visible' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

/* ---------------- Section shell + heading ---------------- */
export function Section({ id, children, className = '', tone = 'ivory' }: { id?: string; children: ReactNode; className?: string; tone?: 'ivory' | 'white' | 'navy' | 'sage' }) {
  const tones = {
    ivory: 'bg-ivory',
    white: 'bg-white',
    navy: 'bg-navy text-ivory',
    sage: 'bg-sage-100',
  }
  return (
    <section id={id} className={`scroll-mt-20 py-20 md:py-28 ${tones[tone]} ${className}`}>
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  )
}

export function SectionHeading({ eyebrow, title, intro, light = false, center = false }: { eyebrow: string; title: string; intro?: string; light?: boolean; center?: boolean }) {
  return (
    <Reveal className={`mb-12 md:mb-16 ${center ? 'mx-auto text-center' : ''} max-w-3xl`}>
      <p className={`mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] ${light ? 'text-sage-200' : 'text-teal'} ${center ? 'justify-center' : ''}`}>
        <span className={`h-px w-8 ${light ? 'bg-sage-200' : 'bg-teal'}`} />
        {eyebrow}
      </p>
      <h2 className={`font-display text-3xl leading-tight sm:text-4xl md:text-[2.75rem] ${light ? 'text-ivory' : 'text-navy'}`}>{title}</h2>
      {intro && <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-ivory/75' : 'text-charcoal/75'}`}>{intro}</p>}
    </Reveal>
  )
}

/* ---------------- Status badge ---------------- */
const statusStyles: Record<Status, { label: string; cls: string; icon: IconName }> = {
  completed: { label: 'Completed', cls: 'bg-sage-100 text-[#4E6B53] ring-sage/40', icon: 'check' },
  published: { label: 'Published', cls: 'bg-teal-100 text-teal ring-teal/30', icon: 'check' },
  ongoing: { label: 'Ongoing', cls: 'bg-[#F4EBD9] text-[#8A6A2E] ring-[#D9C49A]', icon: 'clock' },
  planned: { label: 'Planned', cls: 'bg-white text-navy/70 ring-navy/20 border-dashed', icon: 'clock' },
}
export function StatusBadge({ status }: { status: Status }) {
  const s = statusStyles[status]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ring-1 ${s.cls}`}>
      <Icon name={s.icon} className="h-3 w-3" strokeWidth={2.2} />
      {s.label}
    </span>
  )
}

/* ---------------- Image slot: real image or elegant placeholder ---------------- */
export function ImageSlot({ image, className = '', aspect = 'aspect-[4/3]', tone = 'sage', rounded = 'rounded-2xl' }: { image: ImageAsset; className?: string; aspect?: string; tone?: 'sage' | 'navy' | 'rose'; rounded?: string }) {
  if (image.src) {
    return <img src={assetUrl(image.src)} alt={image.alt} loading="lazy" className={`${aspect} ${rounded} w-full object-cover ${className}`} />
  }
  const tones = {
    sage: 'from-sage-100 via-ivory to-teal-100 text-teal',
    navy: 'from-navy-700 via-navy to-navy-900 text-sage-200',
    rose: 'from-rose-soft via-ivory to-sage-100 text-rose-iron',
  }
  return (
    <div role="img" aria-label={`Placeholder: ${image.alt}`} className={`placeholder-grain relative flex ${aspect} ${rounded} w-full items-center justify-center overflow-hidden bg-gradient-to-br ${tones[tone]} ${className}`}>
      <div className="absolute inset-3 rounded-[inherit] border border-dashed border-current opacity-25" />
      <div className="relative flex max-w-[80%] flex-col items-center gap-2 text-center">
        <Icon name="image" className="h-7 w-7 opacity-70" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] opacity-80">{image.alt}</span>
      </div>
    </div>
  )
}

/* ---------------- Buttons & document links ---------------- */
type BtnVariant = 'primary' | 'outline' | 'light' | 'ghost' | 'rose'
const btn: Record<BtnVariant, string> = {
  primary: 'bg-navy text-ivory hover:bg-navy-700 shadow-card',
  outline: 'border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-ivory',
  light: 'bg-ivory text-navy hover:bg-white',
  ghost: 'text-navy hover:text-teal px-0',
  rose: 'bg-rose-iron text-white hover:bg-[#9c3a3e] shadow-card',
}
export const btnBase = 'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal'

/**
 * A link button that degrades to a "Coming soon" state when its href is empty,
 * so placeholders never produce broken links.
 */
export function LinkButton({ link, icon = 'arrow', variant = 'outline', className = '', download = false }: { link: LinkAsset; icon?: IconName; variant?: BtnVariant; className?: string; download?: boolean }) {
  if (!link.href) {
    return (
      <span aria-disabled="true" title="Coming soon" className={`${btnBase} cursor-not-allowed border border-dashed ${variant === 'light' ? 'border-ivory/40 text-ivory/80' : 'border-navy/25 text-navy/70'} ${className}`}>
        <Icon name={icon} className="h-4 w-4" />
        {link.label}
        <span className="text-[10px] font-medium uppercase tracking-wider opacity-80">· soon</span>
      </span>
    )
  }
  const external = /^https?:/.test(link.href)
  return (
    <a
      href={assetUrl(link.href)}
      target={external || download ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      download={download || undefined}
      className={`${btnBase} ${btn[variant]} ${className}`}
    >
      <Icon name={icon} className="h-4 w-4" />
      {link.label}
    </a>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-navy/[0.07] bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${className}`}>{children}</div>
}
