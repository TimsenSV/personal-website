import { useEffect, useState } from 'react'
import { Check, Link2 } from 'lucide-react'
import { blogHref, postQuery } from '../content/blog'
import { siteConfig } from '../content/site'
import { ClimbingTim } from './ClimbingTim'

const guardPoses = ['guard', 'guardShift', 'guardLow', 'guardHigh'] as const
const frameWidth = 50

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
      <svg className="blog-share-tim" viewBox={`-4 2 ${frameWidth} 53`} aria-hidden="true" focusable="false" shapeRendering="crispEdges">
        <g className="share-tim-idle"><ClimbingTim pose="hero"/></g>
        <g className="share-tim-guard">
          <g className="share-tim-guard-frames">
            {guardPoses.map((pose, index) => <g key={pose} transform={`translate(${index * frameWidth} 0)`}>
              <ClimbingTim pose={pose} shield/>
            </g>)}
          </g>
        </g>
      </svg>
    </button>
    {feedback === 'manual' && <label className="blog-share-manual">
      Copy this link manually
      <input type="text" readOnly autoFocus value={url} onFocus={event => event.currentTarget.select()}/>
    </label>}
  </div>
}
