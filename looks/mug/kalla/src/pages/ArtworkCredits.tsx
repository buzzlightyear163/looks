import { Link } from 'react-router-dom'
import { exhibits } from '../data/exhibits'
import { usePageStyles } from '../hooks/usePageStyles'
import { useTitle } from '../hooks/useTitle'
import { Icon } from '../components/Icon'
import { SiteFooter, Topbar } from '../components/Topbar'
import base from '../styles/base.css?inline'
import live from '../styles/live.css?inline'
import pages from '../styles/pages.css?inline'

export function ArtworkCredits() {
  usePageStyles('credits', base, live, pages)
  useTitle('Artwork credits')
  return (
    <>
      <Topbar
        showCa={false}
        nav={[
          { label: 'How it works', href: '/#how' },
          { label: 'Gallery', href: '/#gallery' },
          { label: 'FAQ', href: '/#faq' },
        ]}
      />
      <main className="wrap">
        <div className="credits-head">
          <div>
            <h1>
              Artwork <em>credits</em>
            </h1>
            <p>
              Original NFTs on Ethereum, shared under{' '}
              <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">
                Creative Commons Zero
              </a>
            </p>
          </div>
          <Link className="btn dark" to="/tour">
            <Icon name="box" />
            Enter 3D gallery
          </Link>
        </div>
        <ul className="credit-grid" aria-label="Original artworks">
          {exhibits.map((item) => (
            <li key={item.src}>
              <a href={item.url} target="_blank" rel="noopener">
                <img src={item.src} alt="" loading="lazy" />
                <h2>{item.name}</h2>
                <p>
                  {item.artist} · {item.license}
                </p>
                <span className="view">View original</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter
        showCa={false}
        links={[
          { label: 'Docs', href: '/docs' },
          { label: 'Gallery', href: '/#gallery' },
        ]}
      />
    </>
  )
}
