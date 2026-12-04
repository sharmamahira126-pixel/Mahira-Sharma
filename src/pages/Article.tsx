import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { assetUrl } from '../components/ui/primitives'
import { posts } from '../content/blogs'
import { navLinks, site } from '../content/site'
import { usePageMeta } from '../hooks/usePageMeta'

/** Reader view for a single essay: /#/writing/:slug */
export default function Article() {
  const { slug } = useParams()
  const index = posts.findIndex((p) => p.slug === slug)
  const post = posts[index]

  usePageMeta(post ? `${post.title} | ${site.name}` : site.name, post ? post.paragraphs[0].slice(0, 155) : '')
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [slug])

  if (!post) return <Navigate to="/" replace />
  const prev = posts[index - 1]
  const next = posts[index + 1]

  return (
    <>
      <Navbar
        homeRoute="/"
        items={navLinks}
        brand={<span className="font-display text-lg font-semibold text-navy">{site.name}</span>}
      />
      <main className="px-4 pb-20 pt-28 sm:px-6 lg:pt-36">
        <article className="mx-auto max-w-[680px]">
          <Link to="/" state={{ section: 'blogs' }} className="text-sm text-charcoal/55 hover:text-navy">
            ← All essays
          </Link>
          <p className="smallcaps mt-10 text-[13px] font-semibold text-teal">
            Essay {String(index + 1).padStart(2, '0')} · {post.topic}
          </p>
          <h1 className="mt-3 font-display text-[2.3rem] leading-[1.12] text-navy sm:text-[3rem]">{post.title}</h1>
          <p className="mt-5 border-b border-navy/15 pb-6 text-sm text-charcoal/55">
            By {site.name} · {post.minutes} min read
          </p>
          {post.cover && <img src={assetUrl(post.cover)} alt="" className="mt-8 w-full rounded-[2px]" />}
          <div className="essay mt-8 space-y-6 text-[1.12rem] leading-[1.85] text-charcoal/90">
            {post.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <p className="mt-10 text-center font-display text-xl text-sage" aria-hidden="true">⁂</p>
        </article>

        <nav className="mx-auto mt-14 grid max-w-[680px] gap-4 border-t border-navy/15 pt-6 sm:grid-cols-2" aria-label="More essays">
          {prev ? (
            <Link to={`/writing/${prev.slug}`} className="group">
              <span className="text-sm text-charcoal/50">← Previous</span>
              <span className="mt-1 block font-display text-lg leading-snug text-navy group-hover:text-teal">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to={`/writing/${next.slug}`} className="group sm:text-right">
              <span className="text-sm text-charcoal/50">Next →</span>
              <span className="mt-1 block font-display text-lg leading-snug text-navy group-hover:text-teal">{next.title}</span>
            </Link>
          )}
        </nav>
      </main>
      <Footer />
    </>
  )
}
