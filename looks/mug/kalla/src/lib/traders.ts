// Live faces for the hero: the wallets that most recently traded on pump.fun, read from a public
// Solana RPC in the browser. If the RPC can't be reached the fan falls back to demo wallets.
import { useEffect, useState } from 'react'
import { pixelArt, type Species } from './pixel'

const RPC = 'https://solana-rpc.publicnode.com'
const PUMP = '6EF8rrecthR5Dkzon8Nwu78hRvfCKubJ14M5uBEwF6P'
export const BASE58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/

export interface Face {
  wallet: string
  /** ms timestamp of the trade, or 0 for a demo wallet */
  at: number
}

export const DEMO_FACES: Face[] = [
  '7xKqPZr1mWvT8cLhN3sQe9GdYbJfUa2KoRtVwXyz5aY2',
  'Hn3dRb7QmLx2VcTe8WpZs4KfJg6NuYa9Br1CdEhG92Lc',
  '9pRtVw2XyZa3Bc4De5Fg6Hj7Km8Np9Qr1St2Uv3WuQ7e',
  'Bv5mQ8rT2wYx6Za1Cd3Ef4Gh5Jk7Lm9Np2Qr4St6kD1s',
  'Ez8wHu3Jk5Lm7Np9Qr2St4Uv6Wx8Yz1Ab3Cd5EftN4h',
  'C4fJ6kL8mN1pQ3rS5tU7vW9xY2zA4bC6dE8fG1hzR7m',
  'Dq2sW4eR6tY8uI1oP3aS5dF7gH9jK2lZ4xC6vBn8Mq3',
  'Fy7uJ9kL2mN4pQ6rS8tU1vW3xY5zA7bC9dE2fG4hPw5',
  'G1hK3mN5pQ7rS9tU2vW4xY6zA8bC1dE3fG5hJ7kLc9X',
].map((wallet) => ({ wallet, at: 0 }))

const species: Species[] = ['dog', 'cat', 'frog']
function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

/** The same wallet always draws the same face. */
export const faceFor = (wallet: string) => pixelArt(1, 'mug:' + wallet, speciesOf(wallet))

export const short = (w: string) => w.slice(0, 4) + '…' + w.slice(-4)

async function rpc<T>(method: string, params: unknown[]): Promise<T> {
  const r = await fetch(RPC, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  })
  if (!r.ok) throw new Error('rpc ' + r.status)
  const j = await r.json()
  if (j.error) throw new Error(j.error.message)
  return j.result as T
}

/** The fee payers of the latest successful pump.fun transactions, newest first, no repeats. */
export async function recentTraders(n = 9): Promise<Face[]> {
  const sigs = await rpc<{ signature: string; err: unknown; blockTime: number | null }[]>('getSignaturesForAddress', [
    PUMP,
    { limit: 150 },
  ])
  const ok = sigs.filter((s) => !s.err).slice(0, Math.min(30, n * 2))
  const txs = await Promise.all(
    ok.map((s) =>
      rpc<{ transaction: { message: { accountKeys: string[] } } } | null>('getTransaction', [
        s.signature,
        { maxSupportedTransactionVersion: 1, encoding: 'json' },
      ]).catch(() => null),
    ),
  )
  const seen = new Set<string>()
  const out: Face[] = []
  txs.forEach((tx, i) => {
    const key = tx?.transaction?.message?.accountKeys?.[0]
    if (key && BASE58.test(key) && !seen.has(key) && out.length < n) {
      seen.add(key)
      out.push({ wallet: key, at: (ok[i].blockTime ?? Date.now() / 1000) * 1000 })
    }
  })
  return out
}

// One fetch shared by the fan, the wall and the feed, refreshed at most every 25 s.
let cache: { at: number; p: Promise<Face[]> } | null = null
export function sharedTraders() {
  if (!cache || Date.now() - cache.at > 25000) cache = { at: Date.now(), p: recentTraders(18).catch(() => []) }
  return cache.p
}

/** Live faces (null until the first answer). Polls every 30 s while the tab is visible. */
export function useTraders() {
  const [faces, setFaces] = useState<Face[] | null>(null)
  useEffect(() => {
    let alive = true
    const load = () => sharedTraders().then((f) => alive && f.length > 0 && setFaces(f))
    load()
    const t = setInterval(() => !document.hidden && load(), 30000)
    return () => {
      alive = false
      clearInterval(t)
    }
  }, [])
  return faces
}

export const speciesOf = (wallet: string): Species => species[hash(wallet) % species.length]
export const speciesName: Record<Species, string> = { dog: 'Shiba', cat: 'Cat', frog: 'Frog' }
