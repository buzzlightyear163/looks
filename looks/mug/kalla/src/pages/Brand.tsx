import { brand } from '../config/brand'
import { DEMO_FACES, faceFor, short } from '../lib/traders'

/*
 * Graphics source for the Mug look (not linked from the site). Open /brand#pfp, #banner,
 * #launch, #og or #gateway and screenshot the #art element:
 * pfp 1000x1000 · banner 1500x500 · launch 1600x900 · og 1200x630 · gateway 1024x504 (transparent).
 */
const SIZES = { pfp: [1000, 1000], banner: [1500, 500], launch: [1600, 900], og: [1200, 630], gateway: [1024, 504] } as const
type View = keyof typeof SIZES

const spectrum = 'linear-gradient(115deg, #69effc, #453cff 28%, #f279e2 50%, #ff6044 72%, #ffda54)'
const wallets = DEMO_FACES.map((f) => f.wallet)

function Card({ wallet, width, mark = true }: { wallet: string; width: number; mark?: boolean }) {
  return (
    <div
      style={{
        width,
        padding: width * 0.045,
        paddingBottom: 0,
        background: '#fff',
        borderRadius: width * 0.06,
        boxShadow: '0 1px 0 #0000000a, 0 24px 50px -20px #45318066, 0 0 0 1px #ececef',
      }}
    >
      <img src={faceFor(wallet).src} alt="" style={{ width: '100%', display: 'block', borderRadius: width * 0.035, imageRendering: 'pixelated' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: `${width * 0.05}px ${width * 0.01}px ${width * 0.055}px`, fontSize: width * 0.065, letterSpacing: '-0.03em' }}>
        <b style={{ fontWeight: 500 }}>
          ${brand.root.ticker} <span style={{ color: '#646469', fontWeight: 400 }}>{short(wallet)}</span>
        </b>
        {mark && <img src={brand.logo} alt="" style={{ width: width * 0.1, imageRendering: 'pixelated' }} />}
      </div>
    </div>
  )
}

/** The hero arc of cards, frozen. */
function Arc({ width, cx, top, count = 9, mark = true }: { width: number; cx: number; top: number; count?: number; mark?: boolean }) {
  const half = (count - 1) / 2
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const d = i - half
        const k = Math.abs(d)
        const x = d * (82 - 3.6 * k)
        const y = 3.3 * k * k + 4.6 * k
        const angle = d * (8 - 0.2 * k)
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: cx - width / 2,
              top,
              zIndex: 10 - Math.round(k),
              transform: `translate(${(x / 100) * width}px, ${(y / 100) * width}px) rotate(${angle}deg) scale(${1 - 0.05 * k})`,
            }}
          >
            <Card wallet={wallets[i % wallets.length]} width={width} mark={mark} />
          </div>
        )
      })}
    </>
  )
}

function Glow({ style }: { style: React.CSSProperties }) {
  return <div style={{ position: 'absolute', background: spectrum, filter: 'blur(60px)', opacity: 0.55, borderRadius: '50%', ...style }} />
}

function Head({ size }: { size: number }) {
  return (
    <span style={{ fontSize: size, fontWeight: 500, letterSpacing: '-0.062em', lineHeight: 1 }}>
      Every wallet, <em style={{ fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic', fontWeight: 400, letterSpacing: '-0.056em' }}>a face</em>
    </span>
  )
}

function Live({ size }: { size: number }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.55, background: '#fff', borderRadius: 99, padding: `${size * 0.45}px ${size}px`, boxShadow: '0 0 0 1px #e6e6e8', fontSize: size, color: '#3c3c40' }}>
      <i style={{ width: size * 0.5, height: size * 0.5, borderRadius: '50%', background: '#20c25a', boxShadow: '0 0 0 4px #20c25a26' }} />
      Live on pump.fun · ${brand.root.ticker}
    </span>
  )
}

export function Brand() {
  const v = ((location.hash.slice(1) as View) in SIZES ? location.hash.slice(1) : 'launch') as View
  const [w, h] = SIZES[v]
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif"
  return (
    <div style={{ background: v === 'gateway' ? 'transparent' : '#777', minHeight: '100vh' }}>
      <div id="art" style={{ position: 'relative', width: w, height: h, overflow: 'hidden', background: v === 'gateway' ? 'transparent' : '#fff', fontFamily: font, color: '#141416' }}>
        {v === 'pfp' && (
          <>
            <Glow style={{ left: 60, top: 760, width: 880, height: 300, opacity: 0.6 }} />
            <div style={{ position: 'absolute', left: 0, right: 0, top: 210, display: 'grid', placeItems: 'center' }}>
              <img src={brand.logo} alt="" style={{ width: 500, imageRendering: 'pixelated' }} />
            </div>
          </>
        )}
        {v === 'gateway' && (
          <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
            <img src={brand.logo} alt="" style={{ height: 460, imageRendering: 'pixelated' }} />
          </div>
        )}
        {v === 'banner' && (
          <>
            <Glow style={{ left: 760, top: 330, width: 900, height: 260 }} />
            <div style={{ position: 'absolute', left: 84, top: 96 }}>
              <Head size={80} />
              <p style={{ marginTop: 20, fontSize: 22, color: '#646469', letterSpacing: '-0.025em' }}>Your Solana address draws its own pixel portrait</p>
            </div>
            <Arc width={176} cx={1218} top={96} count={5} mark={false} />
          </>
        )}
        {(v === 'launch' || v === 'og') &&
          (() => {
            const s = v === 'og' ? 0.75 : 1
            return (
              <>
                <Glow style={{ left: -200 * s, top: 470 * s, width: 2000 * s, height: 420 * s }} />
                <div style={{ position: 'absolute', left: 56 * s, top: 46 * s, display: 'flex', alignItems: 'center', gap: 12 * s, fontSize: 34 * s, fontWeight: 600, letterSpacing: '-0.062em' }}>
                  <img src={brand.logo} alt="" style={{ width: 38 * s, imageRendering: 'pixelated' }} />
                  {brand.wordmark}
                </div>
                <div style={{ position: 'absolute', left: 0, right: 0, top: 118 * s, textAlign: 'center' }}>
                  <Live size={18 * s} />
                </div>
                <div style={{ position: 'absolute', left: 0, right: 0, top: 190 * s, textAlign: 'center' }}>
                  <Head size={128 * s} />
                </div>
                <p style={{ position: 'absolute', left: 0, right: 0, top: 338 * s, textAlign: 'center', fontSize: 26 * s, color: '#646469', letterSpacing: '-0.025em' }}>
                  Your Solana address draws its own pixel portrait. Hold ${brand.root.ticker} and yours goes on the wall
                </p>
                <Arc width={250 * s} cx={w / 2} top={430 * s} />
              </>
            )
          })()}
      </div>
    </div>
  )
}
