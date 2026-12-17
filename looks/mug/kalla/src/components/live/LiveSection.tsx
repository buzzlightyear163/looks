import { useEffect, useState } from 'react'
import { brand } from '../../config/brand'
import { ago, num } from '../../lib/format'
import { faceFor, short, speciesName, speciesOf, useTraders, type Face } from '../../lib/traders'
import { Icon } from '../Icon'
import { openFindFace } from '../home/FindFace'
import { Art } from './Art'

/** Re-renders every few seconds so the "12s ago" labels keep moving. */
function useNow(ms = 5000) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), ms)
    return () => clearInterval(t)
  }, [ms])
  return now
}

function count(faces: Face[]) {
  const c = { dog: 0, cat: 0, frog: 0 }
  faces.forEach((f) => c[speciesOf(f.wallet)]++)
  return c
}

/** The wall: faces of the wallets that just traded on pump.fun, read live from Solana. */
export function LiveSection() {
  const faces = useTraders()
  const now = useNow()
  const c = faces ? count(faces) : null
  const newest = faces?.[0]?.at
  return (
    <section id="live" aria-label="The wall">
      <div className="split">
        <div>
          <h2>
            The <em>wall</em>
          </h2>
          <p>Faces of the last wallets to trade on pump.fun, read live from Solana</p>
        </div>
        <a className="btn dark" href={brand.buyUrl} target="_blank" rel="noopener">
          <Icon name="plus" />
          Buy ${brand.root.ticker}
        </a>
      </div>
      <div id="live-stats">
        <div className="stat-row">
          {(
            [
              [faces ? num(faces.length) : '…', 'Faces on the wall'],
              [newest ? ago(newest, now) : '…', 'Newest trade'],
              [c ? num(c.dog) : '…', speciesName.dog + 's'],
              [c ? num(c.cat) : '…', speciesName.cat + 's'],
              [c ? num(c.frog) : '…', speciesName.frog + 's'],
              ['30 s', 'Refresh'],
            ] as const
          ).map(([value, label]) => (
            <div className="stat" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="live-grid">
        <div>
          <div id="live-root">
            <article className="root-card">
              <Art src={faceFor(brand.root.ticker).src} alt={brand.name + ' face'} className="root-art" />
              <div className="root-body">
                <div className="root-head">
                  <h3>{brand.name}</h3>
                  <span className="tag">${brand.root.ticker}</span>
                </div>
                <p className="sub">Every Solana wallet draws its own face. Holders go on the wall, biggest bags first</p>
                <dl className="root-facts">
                  <dt>Chain</dt>
                  <dd>Solana</dd>
                  <dt>Launch</dt>
                  <dd>pump.fun</dd>
                  <dt>Supply</dt>
                  <dd>{num(1_000_000_000)}</dd>
                  <dt>Faces</dt>
                  <dd>One per wallet</dd>
                </dl>
                <div className="root-actions">
                  <button className="btn small dark" type="button" onClick={openFindFace}>
                    Find my face
                  </button>
                </div>
              </div>
            </article>
          </div>
          <div className="coin-wall" id="live-collections">
            {(faces ?? []).slice(0, 12).map((f) => (
              <a className="coin-card" key={f.wallet} href={'https://solscan.io/account/' + f.wallet} target="_blank" rel="noopener">
                <Art src={faceFor(f.wallet).src} alt={'Face of ' + short(f.wallet)} className="coin-art" />
                <div className="coin-body">
                  <div className="coin-head">
                    <strong>{short(f.wallet)}</strong>
                    <span className="tag">{speciesName[speciesOf(f.wallet)]}</span>
                  </div>
                  <div className="coin-line">
                    <span>pump.fun trader</span>
                    <span>{ago(f.at, now)}</span>
                  </div>
                </div>
              </a>
            ))}
            {!faces && <p className="quiet wall-wait">Reading the latest pump.fun trades…</p>}
          </div>
        </div>
        <section className="feed-panel" aria-label="Activity">
          <div className="section-head">
            <h2>Activity</h2>
          </div>
          <ul className="feed" id="live-feed">
            {(faces ?? []).map((f) => (
              <li className="feed-row" key={f.wallet}>
                <Art src={faceFor(f.wallet).src} alt="" className="pfp" />
                <div className="feed-text">
                  <div className="feed-line">
                    <strong>{short(f.wallet)}</strong>
                    <span>traded on pump.fun</span>
                    <span className="quiet">· face drawn</span>
                  </div>
                  <div className="feed-meta">
                    <span>{ago(f.at, now)}</span>
                    <a href={'https://solscan.io/account/' + f.wallet} target="_blank" rel="noopener noreferrer">
                      Wallet
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  )
}
