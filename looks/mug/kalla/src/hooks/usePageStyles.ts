import { useLayoutEffect } from 'react'

/**
 * Each reference page loads its own stylesheets, and several of them style the same bare
 * selectors (h2, main, footer, dialog) differently. Injecting each page's CSS while the page is
 * mounted keeps that cascade exact instead of merging every page's rules globally.
 */
export function usePageStyles(key: string, ...sheets: string[]) {
  useLayoutEffect(() => {
    const nodes = sheets.map((css, i) => {
      const style = document.createElement('style')
      style.dataset.page = key + '-' + i
      style.textContent = css
      document.head.append(style)
      return style
    })
    return () => nodes.forEach((n) => n.remove())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
}
