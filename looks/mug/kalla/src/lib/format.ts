export const num = (n: number) => n.toLocaleString('en-US')

export const usd = (n: number) =>
  '$' +
  Number(n).toLocaleString('en-US', {
    minimumFractionDigits: n < 100 ? 2 : 0,
    maximumFractionDigits: n < 100 ? 2 : 0,
  })

export const price = (n: number) =>
  '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: n < 0.01 ? 8 : 4 })

export function ago(at: number, now: number) {
  const seconds = Math.max(1, Math.round((now - at) / 1000))
  if (seconds < 60) return seconds + 's ago'
  if (seconds < 3600) return Math.round(seconds / 60) + 'm ago'
  if (seconds < 86400) return Math.round(seconds / 3600) + 'h ago'
  return Math.round(seconds / 86400) + 'd ago'
}

export const shortAddress = (address: string, n = 4) => address.slice(0, n) + '…' + address.slice(-n)

export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x))

export const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
