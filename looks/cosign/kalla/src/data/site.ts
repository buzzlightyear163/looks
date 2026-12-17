/**
 * Alla namn och länkar på ett ställe – byt här vid rebrand.
 * TODO(backend): peka APP_URL m.fl. på egna tjänster.
 */
export const SITE = {
  name: "Cosign",
  ticker: "$COSIGN",
  title: "Cosign — the dev can't spend the fees alone",
  appUrl: "#vault",
  buyUrl: "https://pump.fun",
  ca: "CoSign1111111111111111111111111111111111pump", // demo: replace with the real CA at launch
  xUrl: "https://x.com/",
  docsUrl: `${import.meta.env.BASE_URL}docs/`,
  githubUrl: "https://github.com/",
  verifyUrl: "#security",
  explorerUrl: "https://explorer.solana.com/",
  securityUrl: "https://github.com/",
} as const;

export const NAV = [
  { id: "features", label: "The vault" },
  { id: "how", label: "How it works" },
  { id: "why", label: "Why co-sign" },
  { id: "signatures", label: "Signers" },
  { id: "sessions", label: "Spend rules" },
  { id: "security", label: "Security" },
  { id: "tiers", label: "Holders" },
  { id: "faq", label: "FAQ" },
] as const;

export const HEADER_OFFSET = 72;
