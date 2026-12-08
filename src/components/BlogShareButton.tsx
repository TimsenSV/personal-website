import { useEffect, useState } from 'react'
import { Check, Link2 } from 'lucide-react'
import { blogHref, postQuery } from '../content/blog'
import { siteConfig } from '../content/site'
import { ClimbingTim } from './ClimbingTim'

export function BlogShareButton({ slug }: { slug: string }) {
  const [feedback, setFeedback] = useState<'idle' | 'copied' | 'manual'>('idle')
  const url = new URL(blogHref + postQuery(slug), siteConfig.seo.url).href
  const copied = feedback === 'copied'

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setFeedback('idle'), 2400)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url)
      setFeedback('copied')
    } catch {
      setFeedback('manual')
    }
  }

  return <div className="blog-share">
    <button className="blog-share-button" type="button" onClick={copyLink}>
      <span className="blog-share-label">
        {copied ? <Check size={14} aria-hidden="true"/> : <Link2 size={14} aria-hidden="true"/>}
        <span aria-live="polite" aria-atomic="true">{copied ? 'Copied!' : 'Share link'}</span>
      </span>
      <svg className="blog-share-tim" viewBox="-4 2 50 53" aria-hidden="true" focusable="false" shapeRendering="crispEdges">
        <g className="share-tim-idle"><ClimbingTim pose="hero"/></g>
        <g className="share-tim-guard">
          <ClimbingTim pose="guard"/>
          <path d="M-1 16h13v9h-2v3H8v2H4v-2H2v-3h-3z" fill="#263859"/>
          <path d="M1 18h9v6H8v3H6v1H5v-2H3v-3H1z" fill="#6488ef"/>
          <path d="M2 19h2v5H2zm3 1h4v2H5z" fill="#dbe8ff"/>
        </g>
      </svg>
    </button>
    {feedback === 'manual' && <label className="blog-share-manual">
      Copy this link manually
      <input type="text" readOnly autoFocus value={url} onFocus={event => event.currentTarget.select()}/>
    </label>}
  </div>
}
