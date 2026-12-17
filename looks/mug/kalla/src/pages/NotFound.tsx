import { Link } from 'react-router-dom'
import { usePageStyles } from '../hooks/usePageStyles'
import { useTitle } from '../hooks/useTitle'
import { Topbar } from '../components/Topbar'
import base from '../styles/base.css?inline'
import live from '../styles/live.css?inline'
import pages from '../styles/pages.css?inline'

export function NotFound() {
  usePageStyles('missing', base, live, pages)
  useTitle('Page not found')
  return (
    <>
      <Topbar nav={[{ label: 'Home', href: '/' }]} />
      <main className="tour-closing">
        <h1 className="tour-title">
          Page <em>not found</em>
        </h1>
        <Link className="btn dark" to="/">
          Back home
        </Link>
      </main>
    </>
  )
}
