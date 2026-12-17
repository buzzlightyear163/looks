import { useEffect, useState } from 'react'
import { brand } from '../../config/brand'
import { useReducedMotion } from '../../hooks/useMedia'
import { DEMO_FACES, faceFor, short } from '../../lib/traders'
import { openFindFace } from './FindFace'

const steps = [
  {
    title: 'Paste any address',
    text: 'Any public Solana address works. Nothing to connect, nothing to sign',
  },
  {
    title: 'The address is the seed',
    text: 'Coat, cap, eyes and sky all come from the address itself. Same wallet, same face, every time',
  },
  {
    title: 'Hold to hang it',
    text: `Wallets that hold $${brand.root.ticker} get their face on the wall, ranked by bag`,
  },
]

const wallets = DEMO_FACES.map((f) => f.wallet)

/** Cycles through faces like an animated GIF */
function Cycle({ list, caption, interval }: { list: string[]; caption: (w: string) => string; interval: number }) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((n) => (n + 1) % list.length), interval)
    return () => clearInterval(t)
  }, [reduce, list.length, interval])
  const w = list[reduce ? 0 : i]
  return (
    <figure className="art-print">
      <img alt={'Face of ' + short(w)} src={faceFor(w).src} />
      <figcaption>
        ${brand.root.ticker} <span>{caption(w)}</span>
      </figcaption>
    </figure>
  )
}

export function Explainer() {
  const [step, setStep] = useState(0)
  return (
    <section className="explainer wrap" id="how">
      <div>
        <h2>
          Your address
          <br />
          <em>Your face</em>
        </h2>
        <div className="steps">
          {steps.map((s, i) => (
            <button key={s.title} type="button" data-step={i} aria-pressed={step === i} onClick={() => setStep(i)}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <strong>{s.title}</strong>
              <small>{s.text}</small>
            </button>
          ))}
        </div>
        <a className="btn dark" href="#live">
          See the wall
        </a>
      </div>
      <div className="showcase" id="process">
        {step === 0 && <Cycle key="a" list={wallets} caption={short} interval={900} />}
        {step === 1 && <Cycle key="b" list={[wallets[2]]} caption={(w) => short(w) + ' · always'} interval={1000} />}
        {step === 2 && <Cycle key="c" list={wallets.slice(0, 5)} caption={(w) => 'on the wall · ' + short(w)} interval={1200} />}
        <button className="btn small" type="button" onClick={openFindFace}>
          Find my face
        </button>
      </div>
    </section>
  )
}
