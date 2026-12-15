// verify.js — the exact draw functions the payout engine uses (copied from it). Anyone can rerun a draw with these.
/* ---------- fairness: weighted draw without replacement (Efraimidis–Spirakis), keyed by the seed block hash ---------- */
const unit = (E, h) => (Number(BigInt(h) >> 203n) + 0.5) / 2 ** 53;
export function pickWinners(E, seedHash, drawId, cands, k) {
  return cands
    .map((c) => ({ ...c, key: Math.log(unit(E, E.keccak256(E.solidityPacked(['bytes32', 'string', 'address'], [seedHash, drawId, c.addr])))) / c.w }))
    .sort((a, b) => b.key - a.key || (a.addr < b.addr ? -1 : 1))
    .slice(0, k);
}
/** Uneven shares like a WeChat lucky packet: each share is 1–5 parts, so the biggest is at most 5× the smallest. */
export function luckySplit(E, seedHash, drawId, total, k) {
  if (k <= 0) return [];
  const parts = Array.from({ length: k }, (_, i) => BigInt(Math.round((1 + 4 * unit(E, E.keccak256(E.solidityPacked(['bytes32', 'string', 'string', 'uint256'], [seedHash, drawId, 'amount', i])))) * 1e6)));
  const sum = parts.reduce((a, b) => a + b, 0n);
  const out = parts.map((p) => (total * p) / sum);
  out[0] += total - out.reduce((a, b) => a + b, 0n);
  return out;
}

