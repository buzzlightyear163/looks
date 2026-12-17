import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { exhibits } from '../../data/exhibits'
import { clamp, smooth } from '../../lib/format'
import { loadRoom, type RenderRoom } from '../../lib/room'
import { reduceQuery } from '../../hooks/useMedia'

/**
 * Scroll-driven walk through the WebGL exhibition hall (sticky, 320vh). Falls back to the still
 * render (/assets/room.webp) without WebGL or with reduced motion. Ported from hall.js.
 */
export function Hall() {
  const sectionRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const section = sectionRef.current!
    const hall = section.querySelector<HTMLElement>('.hall')!
    const canvas = section.querySelector<HTMLCanvasElement>('#gallery-canvas')!
    const beats = [...section.querySelectorAll<HTMLElement>('.hall-story p')]
    const bar = section.querySelector<HTMLElement>('.hall-progress i')!
    const reduce = matchMedia(reduceQuery)
    let render: RenderRoom | null = null,
      visible = false,
      loading = false,
      frame = 0,
      last = 0,
      position: number | undefined,
      velocity = 0,
      disposed = false
    let x = 0,
      y = 0,
      px = 0,
      py = 0

    function fallback() {
      render = null
      section.classList.add('still')
      section.classList.remove('ready')
    }
    async function start() {
      if (loading || render || reduce.matches) return
      loading = true
      try {
        const images = exhibits.slice(0, 12).map(({ src }) => {
          const image = new Image()
          image.src = src
          return image
        })
        const r = await loadRoom(canvas, images)
        if (disposed) return
        render = r
        section.classList.remove('still')
        refresh()
      } catch {
        fallback()
      } finally {
        loading = false
      }
    }
    function refresh() {
      if (visible && render && !reduce.matches && !document.hidden && !frame) frame = requestAnimationFrame(update)
    }
    function update(now: number) {
      frame = 0
      if (!visible || !render || reduce.matches || document.hidden) return
      const bounds = section.getBoundingClientRect()
      const travel = Math.max(1, bounds.height - hall.clientHeight)
      // Keep the gateway in view as the room begins to scroll away
      const target = 0.81 * clamp(-bounds.top / travel) + 0.12 * clamp((-bounds.top - travel) / hall.clientHeight)
      const dt = 1 - Math.exp(-clamp(now - last, 1, 60) / 92)
      last = now
      position ??= target
      velocity += (Math.min(1, Math.abs(target - position) * 18) - velocity) * dt
      position += (target - position) * dt
      if (Math.abs(target - position) < 0.0001) position = target
      px += (x - px) * dt
      py += (y - py) * dt
      try {
        render(position, velocity, px, py)
      } catch {
        fallback()
        return
      }
      section.classList.add('ready')
      const p = position
      beats.forEach((beat, i) => {
        const offset = p - i * 0.31
        const enter = smooth(0.015, 0.09, offset)
        const exit = smooth(0.225, 0.305, offset)
        beat.style.opacity = String(enter * (1 - exit))
        beat.style.transform = `translateY(${(1 - enter - exit) * 22}px)`
      })
      bar.style.transform = `scaleX(${Math.min(1, p / 0.81)})`
      if (position !== target || velocity > 0.005 || Math.abs(x - px) + Math.abs(y - py) > 0.0002) refresh()
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) {
          start()
          refresh()
        } else {
          position = undefined
          velocity = 0
        }
      },
      { rootMargin: '280px 0px' },
    )
    io.observe(section)
    const ro = new ResizeObserver(refresh)
    ro.observe(hall)
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x = (e.clientX / innerWidth - 0.5) * 0.32
      y = (e.clientY / innerHeight - 0.5) * 0.22
      refresh()
    }
    const leave = () => {
      x = y = 0
      refresh()
    }
    const lost = (e: Event) => {
      e.preventDefault()
      fallback()
    }
    const onReduce = () => {
      if (reduce.matches) section.classList.remove('ready')
      else if (visible) {
        position = undefined
        start()
        refresh()
      }
    }
    window.addEventListener('scroll', refresh, { passive: true })
    window.addEventListener('pageshow', refresh)
    document.addEventListener('visibilitychange', refresh)
    hall.addEventListener('pointermove', move, { passive: true })
    hall.addEventListener('pointerleave', leave)
    canvas.addEventListener('webglcontextlost', lost)
    canvas.addEventListener('webglcontextrestored', start)
    reduce.addEventListener('change', onReduce)
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('scroll', refresh)
      window.removeEventListener('pageshow', refresh)
      document.removeEventListener('visibilitychange', refresh)
      hall.removeEventListener('pointermove', move)
      hall.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('webglcontextlost', lost)
      canvas.removeEventListener('webglcontextrestored', start)
      reduce.removeEventListener('change', onReduce)
    }
  }, [])

  return (
    <section id="experience" ref={sectionRef} aria-label="Immersive NFT gallery">
      <div className="hall">
        <canvas id="gallery-canvas" aria-hidden="true" />
        <div className="hall-menu">
          <Link to="/tour">Gallery tour</Link>
          <a href="#how">Skip gallery</a>
        </div>
        <div className="hall-story" aria-hidden="true">
          <p>
            Charts fade, <em>faces stay</em>
          </p>
          <p>
            Every wallet has <em>a face</em>
          </p>
        </div>
        <div className="hall-progress" aria-hidden="true">
          <i />
        </div>
      </div>
    </section>
  )
}
