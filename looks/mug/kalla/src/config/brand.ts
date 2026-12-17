// All branding lives here. Rebrand the project by editing this file and the files in
// public/assets/brand/. Mug ($MUG) is a demo coin for the looks library.

export const brand = {
  /** Display name, used in headings and copy */
  name: 'Mug',
  /** Lowercase wordmark next to the logo */
  wordmark: 'mug',
  /** Logo mark (header, cards, closing section) */
  logo: import.meta.env.BASE_URL + 'assets/brand/mark.svg',
  /** Transparent mark used as the gateway at the end of the 3D hall */
  gateway: import.meta.env.BASE_URL + 'assets/brand/gateway.png',
  /** The root collection shown first in "Launched on …" */
  root: { ticker: 'MUG', seed: 2036853139, species: 'dog' as const, decimals: 6 },
  /** The illustrated example collection (hero fan, explainer, Studio examples) */
  example: { name: 'Mug', ticker: 'MUG' },
  /**
   * Optional illustrated founder portraits for the example collection, serial 1–9.
   * Leave empty to use generated pixel portraits. Example: ['/assets/founders/0.webp', …]
   */
  founders: [] as string[],
  /** Public site URL, used in share links */
  siteUrl: 'https://looks-nine.vercel.app/looks/mug/demo/',
  tagline: 'Every wallet, a face',
  description: 'Every Solana wallet draws its own pixel portrait. Hold $MUG and yours goes on the wall',
  /** Where Buy sends people (demo) */
  buyUrl: 'https://pump.fun',
}

export const shareURL = (url: string, title = brand.tagline) =>
  'https://twitter.com/intent/tweet?text=' +
  encodeURIComponent(title + ' — ' + brand.name) +
  '&url=' +
  encodeURIComponent(url)
