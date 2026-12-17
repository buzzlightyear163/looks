import { useState } from 'react'

/** A portrait that will not load falls back to a drawn mark rather than an empty box */
export function Art({ src, alt, className }: { src: string; alt: string; className: string }) {
  const [missing, setMissing] = useState(false)
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className + (missing ? ' art-missing' : '')}
      onError={() => setMissing(true)}
    />
  )
}
