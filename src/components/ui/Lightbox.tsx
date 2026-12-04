import { useCallback, useEffect, useState } from 'react'
import type { ImageAsset } from '../../content/types'
import { Icon } from './Icon'
import { ImageSlot } from './primitives'

/** Grid gallery with accessible keyboard-navigable lightbox. */
export function Gallery({ images, tone = 'sage' }: { images: ImageAsset[]; tone?: 'sage' | 'rose' | 'navy' }) {
  const [open, setOpen] = useState<number | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length])

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, close, step])

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setOpen(i)}
            className={`group relative overflow-hidden rounded-[4px] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
            aria-label={`Open image: ${img.alt}`}
          >
            <ImageSlot image={img} tone={tone} aspect={i === 0 ? 'aspect-square md:aspect-auto md:h-full' : 'aspect-square'} className="transition-transform duration-700 group-hover:scale-[1.03]" />
            <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/85 text-navy opacity-0 shadow transition-opacity group-hover:opacity-100">
              <Icon name="zoom" className="h-4 w-4" />
            </span>
          </button>
        ))}
      </div>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={images[open].alt} className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-900/92 p-4 backdrop-blur-sm" onClick={close}>
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <ImageSlot image={images[open]} tone="navy" aspect="aspect-[3/2]" className="max-h-[78vh] object-contain" />
            <p className="mt-4 text-center text-sm text-ivory/80">
              {images[open].alt} <span className="text-ivory/40">· {open + 1} / {images.length}</span>
            </p>
          </div>
          <button onClick={close} className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-ivory hover:bg-white/20" aria-label="Close gallery">
            <Icon name="close" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); step(-1) }} className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-ivory hover:bg-white/20 sm:left-6" aria-label="Previous image">
            <Icon name="chevronLeft" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); step(1) }} className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-ivory hover:bg-white/20 sm:right-6" aria-label="Next image">
            <Icon name="chevronRight" />
          </button>
        </div>
      )}
    </>
  )
}
