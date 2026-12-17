import { Link } from 'react-router-dom'
import { brand } from '../config/brand'

export function Brand({ label = brand.name + ' home' }: { label?: string }) {
  return (
    <Link to="/" className="brand" aria-label={label}>
      <img src={brand.logo} alt="" width={28} height={28} />
      {brand.wordmark}
    </Link>
  )
}
