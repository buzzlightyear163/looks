import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Home } from '../pages/Home'
import { Docs } from '../pages/Docs'
import { Brand } from '../pages/Brand'
import { Tour } from '../pages/Tour'
import { ArtworkCredits } from '../pages/ArtworkCredits'
import { NotFound } from '../pages/NotFound'

/** Scroll to the top on page changes and to #hash targets (also across pages, e.g. /#faq) */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      let tries = 0
      const seek = () => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView()
        else if (tries++ < 20) requestAnimationFrame(seek)
      }
      requestAnimationFrame(seek)
    } else window.scrollTo(0, 0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])
  return null
}

/** Keeps the reference URLs working (/studio.html?coin=… → /studio?coin=…) */
function Legacy({ to }: { to: string }) {
  const { search, hash } = useLocation()
  return <Navigate replace to={to + search + hash} />
}

export function AppRoutes() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/brand" element={<Brand />} />
        <Route path="/tour" element={<Tour />} />
        <Route path="/artwork-credits" element={<ArtworkCredits />} />
        <Route path="/index.html" element={<Legacy to="/" />} />
        <Route path="/tour.html" element={<Legacy to="/tour" />} />
        <Route path="/artwork-credits.html" element={<Legacy to="/artwork-credits" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
