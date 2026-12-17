import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { brand, shareURL } from '../config/brand'
import { Brand } from './Brand'
import { CaChip } from './CaChip'
import { Icon } from './Icon'

export interface NavItem {
  label: string
  href: string
}

/** Marketing header used on the home page and the credits page */
export function Topbar({ nav, showCa = true, extraNav }: { nav: NavItem[]; showCa?: boolean; extraNav?: ReactNode }) {
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const click = (e: MouseEvent) => {
      if (!e.composedPath().includes(menu.current as EventTarget)) setOpen(false)
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menu.current?.focus()
      }
    }
    document.addEventListener('click', click)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('click', click)
      document.removeEventListener('keydown', key)
    }
  }, [open])
  const share = shareURL(brand.siteUrl)
  return (
    <header className={'topbar' + (open ? ' open' : '')}>
      <Brand />
      <nav aria-label="Main">
        {nav.map((item) =>
          item.href.startsWith('#') ? (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ) : (
            <Link key={item.label} to={item.href}>
              {item.label}
            </Link>
          ),
        )}
        {extraNav}
        <a className="mobile-social" href={share} target="_blank" rel="noopener">
          Share on X
        </a>
      </nav>
      <div className="top-actions">
        {showCa && <CaChip />}
        <a className="social" href={share} target="_blank" rel="noopener" aria-label="Share on X (Twitter)">
          <Icon name="x" />
        </a>
        <a className="btn dark small" href={brand.buyUrl} target="_blank" rel="noopener">
          Buy ${brand.root.ticker}
        </a>
        <button
          id="menu"
          ref={menu}
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
      </div>
    </header>
  )
}

export function SiteFooter({ showCa = true, links }: { showCa?: boolean; links: NavItem[] }) {
  return (
    <footer className="wrap">
      <Link to="/" className="brand" aria-label={brand.wordmark}>
        <img src={brand.logo} alt="" width={28} height={28} />
        {brand.wordmark}
      </Link>
      {showCa && <CaChip full className="ca-footer" />}
      <nav aria-label="Footer">
        {links.map((l) =>
          l.href.startsWith('#') ? (
            <a key={l.label} href={l.href}>
              {l.label}
            </a>
          ) : (
            <Link key={l.label} to={l.href}>
              {l.label}
            </Link>
          ),
        )}
        <a className="social" href={shareURL(brand.siteUrl)} target="_blank" rel="noopener">
          <Icon name="x" />
          Share on X
        </a>
      </nav>
    </footer>
  )
}
