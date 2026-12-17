import { useEffect, useRef } from 'react'
import { exhibits } from '../../data/exhibits'
import { clamp } from '../../lib/format'
import { reduceQuery } from '../../hooks/useMedia'

/** Sticky section where the original NFTs drift past in a 3D ribbon as you scroll. Ported from archive.js. */
export function Archive() {
  const archiveRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const archive = archiveRef.current!
    const space = archive.querySelector<HTMLElement>('#archive-space')!
    const heading = archive.querySelector<HTMLElement>('h2')!
    const prints = [...space.querySelectorAll<HTMLImageElement>('img')]
    const still = matchMedia(reduceQuery)
    const portrait = matchMedia('(max-aspect-ratio: 1/1)')
    function paint(progress: number) {
      const w = space.clientWidth
      const h = space.clientHeight
      const narrow = portrait.matches
      const center = 5 + (prints.length - 11) * progress
      heading.style.transform = 'translateY(' + (0.5 - progress) * 19 + 'px)'
      prints.forEach((image, index) => {
        const t = (index - center) * 0.75
        const phase = Math.sin(t * 0.77)
        const x = w * (narrow ? phase * 0.245 + t * 0.014 : 0.212 + phase * 0.148 + t * 0.011)
        const y = h * (t * 0.115 + Math.cos(t * 0.93) * 0.14)
        const z = 120 - Math.abs(t) * 82
        const scale = Math.max(0.42, 1 - Math.abs(t) * 0.095)
        const yaw = Math.cos(t * 0.66) * 43
        const tilt = Math.sin(t) * 8
        image.style.opacity = String(clamp((z + 390) / 205))
        image.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${z}px) rotateY(${yaw}deg) rotateZ(${tilt}deg) scale(${scale})`
        image.style.zIndex = String(Math.round(z + 1000))
      })
    }
    let frame = 0,
      visible = false,
      position: number | undefined,
      last = 0
    function update(time: number) {
      frame = 0
      if (!visible) return
      if (still.matches) return paint(0.5)
      const { top, height } = archive.getBoundingClientRect()
      const span = Math.max(1, height - (archive.firstElementChild as HTMLElement).clientHeight)
      const target = clamp((-top + span / 3) / ((span * 5) / 3))
      if (position === target) return
      const delta = Math.min(80, time - last)
      last = time
      position ??= target
      position += (target - position) * (1 - Math.exp(-delta / 125))
      if (Math.abs(target - position) < 0.0002) position = target
      paint(position)
      if (position !== target) requestPaint()
    }
    function requestPaint() {
      if (visible && !frame) frame = requestAnimationFrame(update)
    }
    function reset() {
      position = undefined
      requestPaint()
    }
    function sync() {
      reset()
      if (visible && !still.matches) window.addEventListener('scroll', requestPaint, { passive: true })
      else window.removeEventListener('scroll', requestPaint)
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    io.observe(archive)
    const ro = new ResizeObserver(reset)
    ro.observe(space)
    portrait.addEventListener('change', reset)
    still.addEventListener('change', sync)
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('scroll', requestPaint)
      portrait.removeEventListener('change', reset)
      still.removeEventListener('change', sync)
    }
  }, [])
  return (
    <section id="archive" ref={archiveRef} aria-label="Pixel face archive">
      <div className="archive-sticky">
        <div className="archive-copy">
          <h2>
            Faces outlive
            <br />
            <em>the chart</em>
          </h2>
        </div>
        <div id="archive-space" aria-hidden="true">
          {exhibits.map(({ src }) => (
            <img key={src} src={src} alt="" loading="lazy" decoding="async" />
          ))}
        </div>
      </div>
    </section>
  )
}
