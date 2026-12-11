import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { ImageAsset, LinkAsset, Status } from '../../content/types'
import { Icon, type IconName } from './Icon'

/** Resolve a /public-relative path so it works from any base URL. */
export function assetUrl(path: string) {
  if (!path || /^(https?:|mailto:|data:)/.test(path)) return path
  return import.meta.env.BASE_URL + path.replace(/^\//, '')
}

/* ---------------- Reveal: a quiet fade on first view ---------------- */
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
      { rootMargin: '0px 0px -6% 0px' },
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

/* ---------------- Section shell ---------------- */
export function Section({ id, children, className = '', tone = 'ivory' }: { id?: string; children: ReactNode; className?: string; tone?: 'ivory' | 'white' | 'navy' | 'sage' }) {
  const tones = {
    ivory: '',
    white: 'bg-ivory',
    navy: 'bg-navy text-ivory',
    sage: 'bg-sage-100/70',
  }
  return (
    <section id={id} className={`scroll-mt-16 py-16 md:py-24 ${tones[tone]} ${className}`}>
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  )
}

/**
 * Editorial section heading: a ruled line, a numbered label in the margin,
 * and the title beside it, like a chapter opening in a printed report.
 */
export function SectionHeading({ eyebrow, title, intro, light = false, center = false, number }: { eyebrow: string; title: string; intro?: string; light?: boolean; center?: boolean; number?: string }) {
  if (center) {
    return (
      <Reveal className="mx-auto mb-12 max-w-2xl text-center md:mb-14">
        <p className={`font-display text-base italic ${light ? 'text-sage-200' : 'text-teal'}`}>{eyebrow}</p>
        <h2 className={`mt-2 font-display text-3xl leading-tight sm:text-4xl ${light ? 'text-ivory' : 'text-navy'}`}>{title}</h2>
        {intro && <p className={`mt-4 text-[1.05rem] leading-relaxed ${light ? 'text-ivory/75' : 'text-charcoal/75'}`}>{intro}</p>}
      </Reveal>
    )
  }
  return (
    <Reveal className={`mb-12 grid gap-3 border-t pt-5 md:mb-16 md:grid-cols-[200px_1fr] md:gap-10 ${light ? 'border-white/20' : 'border-navy/20'}`}>
      <p className={`font-display text-[15px] italic ${light ? 'text-sage-200' : 'text-teal'}`}>
        {number && <span className="mr-2 not-italic tabular-nums">{number}</span>}
        {eyebrow}
      </p>
      <div className="max-w-3xl">
        <h2 className={`font-display text-[2rem] leading-[1.15] sm:text-[2.5rem] ${light ? 'text-ivory' : 'text-navy'}`}>{title}</h2>
        {intro && <p className={`mt-4 text-[1.05rem] leading-relaxed ${light ? 'text-ivory/75' : 'text-charcoal/75'}`}>{intro}</p>}
      </div>
    </Reveal>
  )
}

/* ---------------- Status: a quiet small-caps marker, not a pill ---------------- */
const statusStyles: Record<Status, { label: string; dot: string; text: string }> = {
  completed: { label: 'Completed', dot: 'bg-sage', text: 'text-[#2E8A5E]' },
  published: { label: 'Published', dot: 'bg-teal', text: 'text-teal' },
  ongoing: { label: 'Ongoing', dot: 'bg-[#F0A93B]', text: 'text-[#A0640E]' },
  planned: { label: 'Planned', dot: 'border border-navy/50 bg-transparent', text: 'text-navy/70' },
}
export function StatusBadge({ status }: { status: Status }) {
  const s = statusStyles[status]
  return (
    <span className={`smallcaps inline-flex items-center gap-1.5 text-[13px] font-semibold ${s.text}`}>
      <span className={`h-[7px] w-[7px] rounded-full ${s.dot}`} />
      {s.label}
    </span>
  )
}

/* ---------------- Photographs ---------------- */
/**
 * Shows the real image when `src` is set. Otherwise shows a paper print
 * waiting for its photo, captioned in handwriting with what belongs there.
 */
export function ImageSlot({ image, className = '', aspect = 'aspect-[4/3]', tone = 'sage', rounded = 'rounded-[3px]', pinned = false, tilt = 0 }: { image: ImageAsset; className?: string; aspect?: string; tone?: 'sage' | 'navy' | 'rose'; rounded?: string; pinned?: boolean; tilt?: number }) {
  const frame = pinned ? 'tape relative bg-white p-2 pb-9 shadow-paper' : ''
  const style = tilt ? { transform: `rotate(${tilt}deg)` } : undefined
  if (image.src) {
    const img = <img src={assetUrl(image.src)} alt={image.alt} loading="lazy" className={`${aspect} ${rounded} w-full object-cover ${pinned ? '' : className}`} />
    return pinned ? (
      <figure className={`${frame} ${className}`} style={style}>
        {img}
        <figcaption className="absolute inset-x-2 bottom-1.5 truncate text-center font-hand text-lg text-charcoal/70">{image.alt}</figcaption>
      </figure>
    ) : (
      img
    )
  }
  const tones = {
    sage: 'bg-[#EAF4FA] text-teal/80',
    navy: 'bg-navy-700 text-sage-200',
    rose: 'bg-[#FFF0F1] text-rose-iron/80',
  }
  const empty = (
    <div
      role="img"
      aria-label={`Photo to be added: ${image.alt}`}
      className={`relative flex ${aspect} ${rounded} w-full items-center justify-center overflow-hidden ${tones[tone]} ${pinned ? '' : className}`}
      style={{ backgroundImage: 'repeating-linear-gradient(135deg, transparent 0 9px, rgba(22,51,92,.04) 9px 10px)' }}
    >
      <span className="flex max-w-[80%] flex-col items-center gap-1 text-center">
        <Icon name="image" className="h-5 w-5 opacity-50" />
        {!pinned && <span className="font-hand text-xl leading-tight opacity-90">{image.alt}</span>}
      </span>
    </div>
  )
  return pinned ? (
    <figure className={`${frame} ${className}`} style={style}>
      {empty}
      <figcaption className="absolute inset-x-2 bottom-1 truncate text-center font-hand text-lg text-charcoal/65">{image.alt}</figcaption>
    </figure>
  ) : (
    empty
  )
}

/* ---------------- Buttons & document links ---------------- */
type BtnVariant = 'primary' | 'outline' | 'light' | 'ghost' | 'rose'
const btn: Record<BtnVariant, string> = {
  primary: 'bg-navy text-ivory hover:bg-navy-700',
  outline: 'border border-navy/30 text-navy hover:border-navy hover:bg-navy/[0.03]',
  light: 'bg-ivory text-navy hover:bg-white',
  ghost: '!px-0 !py-0 ink-link',
  rose: 'bg-rose-iron text-white hover:bg-[#C5333E]',
}
export const btnBase = 'inline-flex items-center justify-center gap-2 rounded-[3px] px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal'

/**
 * A link button. When its href is empty it renders as a quiet note
 * ("coming soon") so placeholders never become broken links.
 */
export function LinkButton({ link, icon = 'arrow', variant = 'outline', className = '', download = false }: { link: LinkAsset; icon?: IconName; variant?: BtnVariant; className?: string; download?: boolean }) {
  if (!link.href) {
    const onDark = variant === 'light'
    return (
      <span aria-disabled="true" title="Coming soon" className={`inline-flex cursor-default items-center gap-1.5 py-2.5 text-sm ${onDark ? 'text-ivory/70' : 'text-charcoal/55'} ${className.replace(/!?p[xy]?-\S+/g, '')}`}>
        <span className="underline decoration-dashed decoration-1 underline-offset-4">{link.label}</span>
        <span className="font-hand text-lg leading-none opacity-80">· soon</span>
      </span>
    )
  }
  const external = /^https?:/.test(link.href)
  const isFile = /\.(pdf|jpe?g|png|webp)$/i.test(link.href)
  return (
    <a
      href={assetUrl(link.href)}
      target={external || download || isFile ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      download={download || undefined}
      className={`${variant === 'ghost' ? 'inline-flex items-center gap-1.5 text-sm font-semibold' : btnBase} ${btn[variant]} ${className}`}
    >
      {variant !== 'ghost' && <Icon name={icon} className="h-4 w-4" />}
      {link.label}
      {variant === 'ghost' && <Icon name="arrow" className="h-3.5 w-3.5" />}
    </a>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[4px] border border-navy/[0.12] bg-white/80 ${className}`}>{children}</div>
}
