import { useEffect, useState } from 'react'
import { shortAddress } from '../lib/format'

// The contract address comes from /official.json and is re-read every 15 seconds.
// While no address is set the chip reads "CA soon" and copying is off.
async function readCa() {
  try {
    const response = await fetch(import.meta.env.BASE_URL + 'official.json', { cache: 'no-store' })
    if (!response.ok) return ''
    const body = await response.json()
    const value = String(body?.ca || '').trim()
    return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(value) ? value : ''
  } catch {
    return ''
  }
}

let shared: Promise<string> | null = null
let sharedAt = 0
function sharedCa() {
  if (!shared || Date.now() - sharedAt > 10000) {
    sharedAt = Date.now()
    shared = readCa()
  }
  return shared
}

export function CaChip({ full = false, className = '' }: { full?: boolean; className?: string }) {
  const [address, setAddress] = useState('')
  const [label, setLabel] = useState('Copy')
  useEffect(() => {
    let live = true
    const tick = () => sharedCa().then((a) => live && setAddress(a))
    tick()
    const timer = setInterval(tick, 15000)
    return () => {
      live = false
      clearInterval(timer)
    }
  }, [])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address)
      setLabel('Copied')
    } catch {
      setLabel('Copy failed')
    }
    setTimeout(() => setLabel('Copy'), 1600)
  }
  return (
    <div className={'ca ' + className + (address ? '' : ' empty')} aria-label="Contract address" role="group">
      <span className="ca-label">CA</span>
      <span className="ca-value">{address ? (full ? address : shortAddress(address)) : 'CA soon'}</span>
      {address && (
        <button type="button" className="ca-copy" aria-label="Copy contract address" onClick={copy}>
          {label}
        </button>
      )}
    </div>
  )
}
