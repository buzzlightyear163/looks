import { useEffect, useState, type ReactNode } from 'react'
import { brand } from '../config/brand'
import { usePageStyles } from '../hooks/usePageStyles'
import { useTitle } from '../hooks/useTitle'
import { CaChip } from '../components/CaChip'
import { SiteFooter, Topbar } from '../components/Topbar'
import { DEMO_FACES, faceFor, short, speciesName, speciesOf } from '../lib/traders'
import base from '../styles/base.css?inline'
import live from '../styles/live.css?inline'
import pages from '../styles/pages.css?inline'

const T = '$' + brand.root.ticker

const sections: { id: string; title: string; body: ReactNode }[] = [
  {
    id: 'what',
    title: `What is ${brand.name}`,
    body: (
      <>
        <p>
          {T} is a coin on pump.fun where every Solana wallet has its own pixel face. The face is drawn from the wallet&apos;s public address, so it exists before you
          ever hold the coin, and it never changes.
        </p>
        <p>Holders go on the wall. The bigger the bag, the higher the face hangs.</p>
      </>
    ),
  },
  {
    id: 'buy',
    title: `Buy ${T}`,
    body: (
      <>
        <ol>
          <li>Copy the contract address below. Only copy it from this site or the official X account.</li>
          <li>Open pump.fun, paste the address and check that the name and ticker match.</li>
          <li>Buy with any Solana wallet. Your face is on the wall at the next refresh.</li>
        </ol>
        <div className="docs-ca">
          <CaChip full />
        </div>
      </>
    ),
  },
  {
    id: 'face',
    title: 'How a face is drawn',
    body: (
      <>
        <p>
          The address is the seed. It is hashed into a number, and that number picks every trait in order: the animal, the coat, the clothes, the cap, the eyes and the
          sky. Nothing is random when the page loads, so the same wallet draws the same face on every device.
        </p>
        <table>
          <thead>
            <tr>
              <th>Trait</th>
              <th>Options</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Animal</td>
              <td>Shiba, Cat, Frog</td>
            </tr>
            <tr>
              <td>Clothes</td>
              <td>Hoodie, Jacket, Chain, Stripe</td>
            </tr>
            <tr>
              <td>Cap</td>
              <td>None, Crown, Cap, Beanie, Halo, Band, Hoop</td>
            </tr>
            <tr>
              <td>Eyes</td>
              <td>Midnight, Joy, Side eye, Heart, Shades, Visor, Ice</td>
            </tr>
          </tbody>
        </table>
        <div className="docs-faces">
          {DEMO_FACES.slice(0, 4).map((f) => (
            <figure key={f.wallet}>
              <img src={faceFor(f.wallet).src} alt="" />
              <figcaption>
                {short(f.wallet)} <span>{speciesName[speciesOf(f.wallet)]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </>
    ),
  },
  {
    id: 'wall',
    title: 'The wall',
    body: (
      <>
        <p>
          Before launch the wall shows the last wallets to trade on pump.fun, read live from Solana every 30 seconds. After launch it shows {T} holders, ranked by
          balance. The bonding curve, the pool and the dev&apos;s wallets are left out.
        </p>
        <p>Click any face to open the wallet on Solscan.</p>
      </>
    ),
  },
  {
    id: 'safety',
    title: 'Safety',
    body: (
      <>
        <p>
          {brand.name} never asks you to connect a wallet, sign a message or share a seed phrase. A face only needs a public address, which is already on the chain.
        </p>
        <p className="docs-note">If a site or a DM asks for your seed phrase to &quot;claim your face&quot;, it is a scam.</p>
      </>
    ),
  },
  {
    id: 'faq',
    title: 'FAQ',
    body: (
      <>
        <h3>Can I change my face?</h3>
        <p>No. A new face needs a new wallet.</p>
        <h3>Is my face an NFT?</h3>
        <p>No. Faces are drawn on the page and can be saved as a PNG. Nothing is minted.</p>
        <h3>Does holding {T} pay me anything?</h3>
        <p>No. {T} gives no staking, no fee sharing and no return. It puts your face on the wall.</p>
      </>
    ),
  },
]

export function Docs() {
  usePageStyles('docs', base, live, pages)
  useTitle('Docs')
  const [active, setActive] = useState(sections[0].id)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id)
      },
      { rootMargin: '-20% 0px -65% 0px' },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return (
    <>
      <Topbar
        nav={[
          { label: 'How it works', href: '/#how' },
          { label: 'The wall', href: '/#live' },
          { label: 'FAQ', href: '/#faq' },
          { label: 'Docs', href: '/docs' },
        ]}
      />
      <main className="wrap docs">
        <aside className="docs-nav" aria-label="On this page">
          <p>Docs</p>
          {sections.map((s) => (
            <a key={s.id} href={'#' + s.id} aria-current={active === s.id ? 'true' : undefined}>
              {s.title}
            </a>
          ))}
        </aside>
        <article className="docs-body">
          <h1>
            {brand.name} <em>docs</em>
          </h1>
          <p className="docs-lede">Everything about the faces, the wall and the coin, in five minutes</p>
          {sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2>{s.title}</h2>
              {s.body}
            </section>
          ))}
        </article>
      </main>
      <SiteFooter
        links={[
          { label: 'Home', href: '/' },
          { label: 'Artwork credits', href: '/artwork-credits' },
        ]}
      />
    </>
  )
}
