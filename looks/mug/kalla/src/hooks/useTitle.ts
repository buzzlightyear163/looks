import { useEffect } from 'react'
import { brand } from '../config/brand'

/** Page title in the reference format: "<page> — <brand>" */
export function useTitle(page?: string) {
  useEffect(() => {
    document.title = (page ?? brand.tagline) + ' — ' + brand.name
  }, [page])
}
