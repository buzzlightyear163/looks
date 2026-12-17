import { useEffect, useState } from 'react'
import { brand } from '../config/brand'
import { usePageStyles } from '../hooks/usePageStyles'
import { useTitle } from '../hooks/useTitle'
import { Icon } from '../components/Icon'
import { SiteFooter, Topbar } from '../components/Topbar'
import { Fan } from '../components/home/Fan'
import { Hall } from '../components/home/Hall'
import { Explainer } from '../components/home/Explainer'
import { Archive } from '../components/home/Archive'
import { Gallery } from '../components/home/Gallery'
import { Faq } from '../components/home/Faq'
import { FindFace } from '../components/home/FindFace'
import { LiveSection } from '../components/live/LiveSection'
import base from '../styles/base.css?inline'
import home from '../styles/home.css?inline'
import archive from '../styles/archive.css?inline'
import live from '../styles/live.css?inline'

export function Home() {
  usePageStyles('home', base, home, archive, live)
  useTitle()
  const [find, setFind] = useState(false)
  useEffect(() => {
    const open = () => setFind(true)
    window.addEventListener('mug:find', open)
    return () => window.removeEventListener('mug:find', open)
  }, [])
  return (
    <>
      <Topbar
        nav={[
          { label: 'How it works', href: '#how' },
          { label: 'The wall', href: '#live' },
          { label: 'Gallery', href: '#gallery' },
          { label: 'FAQ', href: '#faq' },
          { label: 'Docs', href: '/docs' },
        ]}
      />
      <main>
        <section className="hero" aria-label={brand.tagline}>
          <div className="hero-copy">
            <h1>
              Every wallet, <em>a face</em>
            </h1>
            <p>
              Your Solana address draws its own pixel portrait.
              <br className="desktop" /> Hold ${brand.root.ticker} and yours goes on the wall
            </p>
            <div className="actions">
              <a className="btn dark" href={brand.buyUrl} target="_blank" rel="noopener">
                <Icon name="plus" />
                Buy ${brand.root.ticker}
              </a>
              <button className="btn" type="button" onClick={() => setFind(true)}>
                <span className="play">
                  <svg width="9" height="9" viewBox="0 0 12 12" aria-hidden="true" shapeRendering="crispEdges">
                    <path d="M2 2h3v3H2zM7 2h3v3H7zM2 7h1v1h6V7h1v2H2z" fill="currentColor" />
                  </svg>
                </span>
                Find my face
              </button>
            </div>
          </div>
          <Fan />
          <a className="scroll-instruction" href="#experience">
            <span className="scroll-mouse" aria-hidden="true" />
            Scroll to enter
          </a>
        </section>
        <Hall />
        <Explainer />
        <LiveSection />
        <Archive />
        <Gallery />
        <Faq />
        <section className="closing">
          <div className="beam" aria-hidden="true" />
          <img src={brand.logo} alt="" width={96} height={96} className="closing-mark" />
          <h2>
            Put your face <em>on the wall</em>
          </h2>
          <div className="actions">
            <a className="btn dark" href={brand.buyUrl} target="_blank" rel="noopener">
              <Icon name="plus" />
              Buy ${brand.root.ticker}
            </a>
            <button className="btn" type="button" onClick={() => setFind(true)}>
              Find my face
            </button>
          </div>
        </section>
        <FindFace open={find} onClose={() => setFind(false)} />
      </main>
      <SiteFooter
        links={[
          { label: 'Docs', href: '/docs' },
          { label: 'Artwork credits', href: '/artwork-credits' },
        ]}
      />
    </>
  )
}
