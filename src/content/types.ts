/**
 * Shared content types.
 *
 * HOW TO EDIT CONTENT
 * -------------------
 * Everything visible on the site lives in the files in `src/content/`.
 * - Images: drop a file into `public/images/` and set `src: 'images/your-file.jpg'`.
 *   Leave `src` empty ('') to show an elegant placeholder instead.
 * - Documents (resume, certificates, research PDFs): drop into `public/documents/`
 *   and set the link to `'documents/your-file.pdf'`, or paste a full https:// URL.
 *   Leave a link empty ('') and the button shows as "Coming soon".
 */

export type Status = 'completed' | 'ongoing' | 'planned' | 'published'

export interface ImageAsset {
  /** Path inside /public (e.g. 'images/hero.jpg') or full URL. Empty = placeholder. */
  src: string
  /** Describes the image for screen readers, and labels the placeholder. */
  alt: string
}

export interface LinkAsset {
  label: string
  /** Empty string = not yet available ("Coming soon"). */
  href: string
}
