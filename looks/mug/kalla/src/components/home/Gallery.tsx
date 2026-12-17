import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { exhibits, type Exhibit } from '../../data/exhibits'
import { reduce } from '../../hooks/useMedia'
import { Icon } from '../Icon'
import { Modal } from '../Modal'

/** "NFT originals": horizontal snap strip with scrubber, arrows and a detail dialog. */
export function Gallery() {
  const strip = useRef<HTMLDivElement>(null)
  const scrub = useRef<HTMLElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  const [original, setOriginal] = useState<Exhibit | null>(null)

  useEffect(() => {
    const el = strip.current!
    function update() {
      const size = el.clientWidth / el.scrollWidth
      const range = el.scrollWidth - el.clientWidth
      const progress = range > 0 ? el.scrollLeft / range : 0
      if (scrub.current) {
        scrub.current.style.width = size * 100 + '%'
        scrub.current.style.transform = `translateX(${progress * (1 / size - 1) * 100}%)`
      }
      setEdges({ start: progress < 0.001, end: progress > 0.999 })
    }
    el.addEventListener('scroll', update, { passive: true })
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', update)
      ro.disconnect()
    }
  }, [])

  const scrollStrip = (dir: number) =>
    strip.current?.scrollBy({ left: dir * strip.current.clientWidth * 0.75, behavior: reduce() ? 'instant' : 'smooth' })

  return (
    <section id="gallery">
      <div className="wrap split">
        <div>
          <h2>
            Faces that <em>came before</em>
          </h2>
          <p>The CC0 pixel classics that made a face the default profile picture</p>
        </div>
        <div className="actions">
          <Link className="btn" to="/artwork-credits">
            All artworks
          </Link>
          <Link className="btn dark" to="/tour">
            <Icon name="box" />
            Enter 3D gallery
          </Link>
        </div>
      </div>
      <div className="art-strip" ref={strip} role="region" aria-label="Scroll through original NFTs">
        {exhibits.map((item) => (
          <button key={item.src} type="button" onClick={() => setOriginal(item)}>
            <img loading="lazy" src={item.src} alt="" />
            <span>{item.name}</span>
            <small>{item.artist}</small>
          </button>
        ))}
      </div>
      <div className="wrap strip-controls">
        <div className="scrub">
          <i ref={scrub} />
        </div>
        <button className="round" id="back" type="button" aria-label="Previous artworks" disabled={edges.start} onClick={() => scrollStrip(-1)}>
          <Icon name="prev" />
        </button>
        <button className="round" id="forward" type="button" aria-label="Next artworks" disabled={edges.end} onClick={() => scrollStrip(1)}>
          <Icon name="next" />
        </button>
      </div>
      <Modal id="original" open={!!original} onClose={() => setOriginal(null)}>
        {original && (
          <div className="original-inner">
            <button className="round dismiss" type="button" aria-label="Close artwork" data-close>
              <Icon name="close" />
            </button>
            <img src={original.src} alt={original.name} />
            <h3>{original.name}</h3>
            <p>
              {original.artist} · {original.license}
            </p>
            <a href={original.url} target="_blank" rel="noopener" className="btn dark">
              View original
            </a>
          </div>
        )}
      </Modal>
    </section>
  )
}
