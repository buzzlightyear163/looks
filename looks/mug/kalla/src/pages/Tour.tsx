import { Link } from 'react-router-dom'
import { brand } from '../config/brand'
import { exhibits } from '../data/exhibits'
import { usePageStyles } from '../hooks/usePageStyles'
import { useTitle } from '../hooks/useTitle'
import { Brand } from '../components/Brand'
import base from '../styles/base.css?inline'
import pages from '../styles/pages.css?inline'

export function Tour() {
  usePageStyles('tour', base, pages)
  useTitle('NFT gallery')
  return (
    <>
      <header className="tour-bar">
        <Brand />
        <nav aria-label="Gallery">
          <a href="/#gallery">Back to gallery</a>
          <Link to="/artwork-credits">Artwork credits</Link>
        </nav>
      </header>
      <main>
        <h1 className="tour-title">
          The NFT <em>gallery</em>
        </h1>
        <div className="tour-grid">
          {exhibits.slice(0, 12).map((item) => (
            <a key={item.src} href={item.url} target="_blank" rel="noopener">
              <img src={item.src} alt="" loading="lazy" />
              <span>{item.name}</span>
              <small>{item.artist}</small>
            </a>
          ))}
        </div>
        <section className="tour-closing">
          <h2>
            Every wallet, <em>a face</em>
          </h2>
          <a className="btn dark" href={brand.buyUrl} target="_blank" rel="noopener">
            Buy ${brand.root.ticker}
          </a>
        </section>
      </main>
    </>
  )
}
