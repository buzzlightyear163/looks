import { useEffect, useRef } from 'react'
import { brand } from '../../config/brand'
import { reduceQuery } from '../../hooks/useMedia'
import { ago } from '../../lib/format'
import { DEMO_FACES, faceFor, short, useTraders, type Face } from '../../lib/traders'
import { Icon } from '../Icon'

const order = [8, 1, 5, 2, 4, 3, 7, 0, 6]
const count = order.length
const wrap = (n: number) => ((n % count) + count) % count
const distance = (n: number) => wrap(n + count / 2) - count / 2

/**
 * The fanned arc of example portraits in the hero. It drifts slowly, eases where a portrait is
 * centred, and can be dragged, clicked or driven with the arrows. Ported from portraits.js.
 */
export function Fan() {
  const live = useTraders()
  const faces: Face[] = live && live.length >= 9 ? live.slice(0, 9) : DEMO_FACES
  const facesRef = useRef<Face[]>(DEMO_FACES)
  facesRef.current = faces
  const fanRef = useRef<HTMLDivElement>(null)
  const serialRef = useRef<HTMLSpanElement>(null)
  const whenRef = useRef<HTMLSpanElement>(null)

  // Live: the last nine wallets to trade on pump.fun (shared feed, refreshed every 30 s).
  const prevRef = useRef<HTMLButtonElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const fan = fanRef.current!
    const slides = [...fan.querySelectorAll<HTMLAnchorElement>('.print')]
    const reduce = matchMedia(reduceQuery)
    // Keep the fan silhouette. Open a small gap as the centre pair trades places so the change
    // in stacking order is invisible.
    let current = 4,
      phase = 4,
      position = 4,
      correction = 0
    let raf = 0,
      last = 0,
      active = false
    let start: number | null = null,
      dragged = false

    function paint() {
      slides.forEach((card, i) => {
        const d = distance(i - position)
        const k = Math.abs(d)
        const handoff = k < 1 ? 13 * Math.sin(Math.PI * k) ** 2 : 0
        const x = d * (82 - 3.6 * k) + Math.sign(d) * handoff
        const y = 3.3 * k * k + 4.6 * k
        const angle = d * (8 - 0.2 * k)
        card.style.transform = `translate3d(${x}%,${y}%,0) rotate(${angle}deg) scale(${1 - 0.05 * k})`
        card.style.opacity = String(Math.min(1, (count / 2 - k) * 3))
        const layer = String(10 - Math.round(k))
        if (card.style.zIndex !== layer) card.style.zIndex = layer
        const selected = i === current
        if (card.tabIndex !== (selected ? 0 : -1)) card.tabIndex = selected ? 0 : -1
      })
      const face = facesRef.current[current]
      const label = short(face.wallet)
      if (serialRef.current && serialRef.current.textContent !== label) serialRef.current.textContent = label
      const when = face.at ? 'pump.fun trader · ' + ago(face.at, Date.now()) : 'Demo wallet'
      if (whenRef.current && whenRef.current.textContent !== when) whenRef.current.textContent = when
    }
    function animate(now: number) {
      raf = 0
      if (!active || reduce.matches || document.hidden) return
      const dt = last ? Math.max(0, Math.min(64, now - last)) : 0
      last = now
      phase = wrap(phase + dt / 3600)
      // Slow down, without stopping, when a portrait is centred
      const angle = phase * 2 * Math.PI
      correction *= Math.exp(-dt / 97)
      position = phase - (0.81 * Math.sin(angle)) / (2 * Math.PI) + correction
      const previous = current
      if (Math.abs(correction) < 0.15) current = wrap(Math.round(position))
      paint()
      if (current !== previous && slides[previous].matches(':focus-visible')) slides[current].focus({ preventScroll: true })
      raf = requestAnimationFrame(animate)
    }
    function go(index: number, instant = false) {
      current = wrap(index)
      correction = reduce.matches || instant ? 0 : distance(position - current)
      phase = current
      position = current + correction
      paint()
    }
    function resume() {
      cancelAnimationFrame(raf)
      last = 0
      if (reduce.matches) go(current, true)
      else if (active && !document.hidden) raf = requestAnimationFrame(animate)
    }
    const clicks = slides.map((a, i) => {
      const onClick = (event: MouseEvent) => {
        if (dragged && event.detail) return event.preventDefault()
        if (i !== current && event.detail) {
          event.preventDefault()
          go(i)
        }
      }
      a.addEventListener('click', onClick)
      return onClick
    })
    const prev = (e: MouseEvent) => go(current - 1, !e.detail)
    const next = (e: MouseEvent) => go(current + 1, !e.detail)
    prevRef.current!.addEventListener('click', prev)
    nextRef.current!.addEventListener('click', next)
    fan.onpointerdown = (e) => {
      dragged = false
      start = e.clientX
    }
    fan.onpointerup = (e) => {
      if (start != null && Math.abs(e.clientX - start) > 40) {
        dragged = true
        go(current + (e.clientX < start ? 1 : -1))
      }
      start = null
    }
    fan.onpointercancel = fan.onpointerleave = () => {
      start = null
    }
    fan.onkeydown = (e) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return
      e.preventDefault()
      go(current + (e.key === 'ArrowLeft' ? -1 : 1), true)
      slides[current].focus({ preventScroll: true })
    }
    document.addEventListener('visibilitychange', resume)
    reduce.addEventListener('change', resume)
    const io = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting
      resume()
    })
    io.observe(fan)
    paint()
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      document.removeEventListener('visibilitychange', resume)
      reduce.removeEventListener('change', resume)
      slides.forEach((a, i) => a.removeEventListener('click', clicks[i]))
      prevRef.current?.removeEventListener('click', prev)
      nextRef.current?.removeEventListener('click', next)
    }
  }, [])

  return (
    <div className="collection" role="region" aria-label="Faces of the latest pump.fun traders">
      <div className="beams" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="fan" id="fan" ref={fanRef}>
        {order.map((n, i) => {
          const face = faces[i]
          const art = faceFor(face.wallet)
          return (
            <a
              key={n}
              className="print"
              href={'https://solscan.io/account/' + face.wallet}
              target="_blank"
              rel="noopener"
              draggable={false}
              aria-label={'Face of wallet ' + short(face.wallet) + ', open on Solscan'}
            >
              <img className="portrait pixel" draggable={false} src={art.src} alt="" />
              <span className="caption">
                <b>
                  ${brand.root.ticker} <span>{short(face.wallet)}</span>
                </b>
                <img alt="" src={brand.logo} />
              </span>
            </a>
          )
        })}
      </div>
      <div className="transport">
        <button className="round" id="prev" ref={prevRef} type="button" aria-label="Previous portrait">
          <Icon name="prev" />
        </button>
        <div className="current" aria-live="polite">
          <span id="serial" ref={serialRef}>
            {short(faces[4].wallet)}
          </span>
          <span ref={whenRef}>{faces[4].at ? 'pump.fun trader' : 'Demo wallet'}</span>
        </div>
        <button className="round" id="next" ref={nextRef} type="button" aria-label="Next portrait">
          <Icon name="next" />
        </button>
      </div>
    </div>
  )
}
