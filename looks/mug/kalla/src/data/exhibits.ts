
/** Base path of the site ("/" on its own domain, the demo folder in the looks library). */
const B = import.meta.env.BASE_URL
// CC0 gallery previews from existing Ethereum collections (pixel faces that came before Mug).
// The images live in public/assets/exhibits/.

export interface Exhibit {
  name: string
  artist: string
  src: string
  url: string
  license: string
}

const entries: Exhibit[] = [
  { name: 'Runner #102', artist: 'Chain Runners', src: B + 'assets/exhibits/runner-102.webp', url: 'https://etherscan.io/nft/0x97597002980134beA46250Aa0510C9B90d87A587/102', license: 'CC0 1.0' },
  { name: 'CrypToadz #13', artist: 'Gremplin', src: B + 'assets/exhibits/cryptoadz-13.webp', url: 'https://etherscan.io/nft/0x1CB1A5e65610AEFF2551A50f76a87a7d3fB649C6/13', license: 'CC0 1.0' },
  { name: 'mfer #9737', artist: 'Sartoshi', src: B + 'assets/exhibits/mfer-9737.webp', url: 'https://etherscan.io/nft/0x79FCDEF22feeD20eDDacbB2587640e45491b757f/9737', license: 'CC0 1.0' },
  { name: 'Noun #60', artist: 'Nouns', src: B + 'assets/exhibits/noun-60.webp', url: 'https://etherscan.io/nft/0x9c8ff314c9bc7f6e59a9d9225fb22946427edc03/60', license: 'CC0 1.0' },
  { name: 'Right-click and Save As guy', artist: 'XCOPY', src: B + 'assets/exhibits/xcopy-1154.webp', url: 'https://xcopy.art/works/right-click-and-save-as-guy', license: 'CC0 1.0' },
  { name: 'Pebbles #9', artist: 'Zeblocks', src: B + 'assets/exhibits/pebbles-9.webp', url: 'https://etherscan.io/nft/0x45882f9bc325e14fbb298a1df930c43a874b83ae/10000000009', license: 'CC0 1.0' },
  { name: 'Runner #33', artist: 'Chain Runners', src: B + 'assets/exhibits/runner-33.webp', url: 'https://etherscan.io/nft/0x97597002980134beA46250Aa0510C9B90d87A587/33', license: 'CC0 1.0' },
  { name: 'Noun #1', artist: 'Nouns', src: B + 'assets/exhibits/noun-1.webp', url: 'https://etherscan.io/nft/0x9c8ff314c9bc7f6e59a9d9225fb22946427edc03/1', license: 'CC0 1.0' },
  { name: 'CrypToadz #33', artist: 'Gremplin', src: B + 'assets/exhibits/cryptoadz-33.webp', url: 'https://etherscan.io/nft/0x1CB1A5e65610AEFF2551A50f76a87a7d3fB649C6/33', license: 'CC0 1.0' },
  { name: 'Pebbles #2', artist: 'Zeblocks', src: B + 'assets/exhibits/pebbles-2.webp', url: 'https://etherscan.io/nft/0x45882f9bc325e14fbb298a1df930c43a874b83ae/10000000002', license: 'CC0 1.0' },
  { name: 'Runner #11', artist: 'Chain Runners', src: B + 'assets/exhibits/runner-11.webp', url: 'https://etherscan.io/nft/0x97597002980134beA46250Aa0510C9B90d87A587/11', license: 'CC0 1.0' },
  { name: 'Noun #69', artist: 'Nouns', src: B + 'assets/exhibits/noun-69.webp', url: 'https://etherscan.io/nft/0x9c8ff314c9bc7f6e59a9d9225fb22946427edc03/69', license: 'CC0 1.0' },
  { name: 'CrypToadz #69', artist: 'Gremplin', src: B + 'assets/exhibits/cryptoadz-69.webp', url: 'https://etherscan.io/nft/0x1CB1A5e65610AEFF2551A50f76a87a7d3fB649C6/69', license: 'CC0 1.0' },
  { name: 'Runner #40', artist: 'Chain Runners', src: B + 'assets/exhibits/runner-40.webp', url: 'https://etherscan.io/nft/0x97597002980134beA46250Aa0510C9B90d87A587/40', license: 'CC0 1.0' },
  { name: 'Pebbles #1', artist: 'Zeblocks', src: B + 'assets/exhibits/pebbles-1.webp', url: 'https://etherscan.io/nft/0x45882f9bc325e14fbb298a1df930c43a874b83ae/10000000001', license: 'CC0 1.0' },
  { name: 'Noun #94', artist: 'Nouns', src: B + 'assets/exhibits/noun-94.webp', url: 'https://etherscan.io/nft/0x9c8ff314c9bc7f6e59a9d9225fb22946427edc03/94', license: 'CC0 1.0' },
]

export const exhibits = entries
