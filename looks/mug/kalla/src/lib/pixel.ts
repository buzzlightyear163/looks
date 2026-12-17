// 48 × 48 pixel portraits, rendered lazily at the requested serial.
// Every serial + seed + species maps deterministically to one portrait.

export type Species = 'dog' | 'cat' | 'frog'
type Swatch = [string, string, string, string, string]
type Fabric = [string, string, string, string]

const skies: [string, string][] = [
  ['Glacier', '86d4ef'],
  ['Peach', 'ffb790'],
  ['Lilac', 'b8acff'],
  ['Melon', 'ff93a5'],
  ['Mint', '83dccb'],
  ['Marine', '5189ef'],
  ['Iris', '8867ec'],
  ['Lemon', 'f8d96e'],
  ['Rose', 'ec9edd'],
  ['Cloud', 'c9d9f0'],
  ['Night', '293963'],
  ['Lagoon', '3db7c6'],
]

// Shadow, midtone, main, highlight
const coats: Swatch[] = [
  ['Sesame', 'a84525', 'd66827', 'f89638', 'ffbc59'],
  ['Honey', 'b65628', 'df862e', 'ffb934', 'ffdb79'],
  ['Ember', '92342b', 'c54928', 'f46f30', 'ff9858'],
  ['Charcoal', '232236', '343445', '48495d', '66667d'],
  ['Mochi', 'e5a3a4', 'f4c6b4', 'fff2d9', 'fffdfa'],
  ['Bluebell', '464998', '606cd9', '82a2ff', 'a3caff'],
  ['Blush', '9d3d68', 'dc6085', 'f990ac', 'ffb7c3'],
  ['Orchid', '613892', '904cce', 'bd85ff', 'dab0ff'],
  ['Mocha', '653438', '934637', 'b96641', 'dd8851'],
  ['Jade', '1d6d73', '2a9f89', '55d6a8', '88f0c7'],
]

const skins: Swatch[] = [
  ['Bamboo', '437135', '62a642', '92d84e', 'bcf671'],
  ['Matcha', '358458', '42b369', '71db76', '9df38b'],
  ['Wasabi', '6e912a', '97b82c', 'c2e343', 'e0f976'],
  ...coats.slice(5),
]

const fabrics: Fabric[] = [
  ['Onyx', '242233', '39364c', '595771'],
  ['Royal', '2e2d80', '4344db', '6989ff'],
  ['Plum', '54268b', '9750ea', 'bd94ff'],
  ['Cream', '968aa8', 'e7e5ef', 'fffef1'],
  ['Poppy', '91233e', 'e93c4d', 'ff7d68'],
  ['Saffron', 'ba572b', 'ffab19', 'ffda5d'],
  ['Lagoon', '14617e', '1598b7', '3adccf'],
  ['Fern', '235353', '258170', '48c578'],
  ['Guava', 'ba3364', 'f96798', 'ffb3c7'],
]

const ink = '201c2b',
  white = 'fffefa',
  cream = 'fff1d3',
  shade = 'e9b78e'
const gold = 'ffa51c',
  gleam = 'ffe465',
  blush = 'f78072'

function hash(text: string) {
  let n = 2166136261
  for (const c of text) n = Math.imul(n ^ c.charCodeAt(0), 16777619)
  return n
}

// Multiplication by odd numbers and xorshifts both permute uint32
function mix(n: number) {
  n = Math.imul(n ^ (n >>> 16), 0x7feb352d)
  n = Math.imul(n ^ (n >>> 15), 0x846ca68b)
  return (n ^ (n >>> 16)) >>> 0
}

type Key = Record<string, string>
interface Canvas {
  grid: string[][]
  box: (x: number, y: number, w: number, h: number, c: string) => void
  rows: (y: number, c: string, ...spans: number[]) => void
  stamp: (x: number, y: number, key: Key, ...lines: string[]) => void
  url: () => string
}

function portrait(background: string): Canvas {
  const grid = Array.from({ length: 48 }, () => Array<string>(48).fill(background))
  const box = (x: number, y: number, w: number, h: number, c: string) => {
    for (let i = y; i < y + h; i++) grid[i].fill(c, x, x + w)
  }
  // Each row defines the two inclusive ends of a colored span
  const rows = (y: number, c: string, ...spans: number[]) => {
    for (let i = 0; i < spans.length; i += 2) grid[y++].fill(c, spans[i], spans[i + 1] + 1)
  }
  const stamp = (x: number, y: number, key: Key, ...lines: string[]) => {
    lines.forEach((line, j) => {
      for (let i = 0; i < line.length; i++) {
        const color = key[line[i]]
        if (color) grid[y + j][x + i] = color
      }
    })
  }
  const url = () => {
    const paints = new Map<string, string>()
    grid.forEach((line, y) => {
      for (let x = 0; x < 48; ) {
        const color = line[x]
        let end = x + 1
        while (end < 48 && line[end] === color) end++
        if (color !== background) {
          const w = end - x
          paints.set(color, (paints.get(color) || '') + 'M' + x + ' ' + y + 'h' + w + 'v1h-' + w + 'Z')
        }
        x = end
      }
    })
    // Integral zoom still looks sharp in clients ignoring shape-rendering
    let svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="768" height="768" viewBox="0 0 48 48" shape-rendering="crispEdges"><path fill="#' +
      background +
      '" d="M0 0H48V48H0Z"/>'
    for (const [color, path] of paints) svg += '<path fill="#' + color + '" d="' + path + '"/>'
    return 'data:image/svg+xml;base64,' + btoa(svg + '</svg>')
  }
  return { box, rows, stamp, url, grid }
}

// Two small constellations each encode 16 bits in their outer pixels.
// They live outside all silhouettes. Different skies also differ at (0,0)
function stars({ box }: Canvas, sky: string, bits: number) {
  const colors = [sky, 'fffdf6', 'ffefac', 'c5ffff']
  for (const [x, y] of [
    [4, 7],
    [43, 5],
  ]) {
    box(x - 2, y, 5, 1, white)
    box(x, y - 2, 1, 5, white)
    for (const [dx, dy] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
      [-2, 4],
      [2, 5],
      [-2, -4],
      [2, -3],
    ]) {
      box(x + dx, y + dy, 1, 1, colors[bits & 3])
      bits >>>= 2
    }
  }
}

function outfit({ box, rows, stamp }: Canvas, garment: string, [, dark, mid, light]: Fabric) {
  rows(34, ink, 15, 34, 13, 36, 11, 37, 10, 38, 9, 39, 8, 40, 7, 41, 6, 42, 6, 43, 5, 43, 5, 44, 4, 44, 4, 45, 4, 45)
  rows(35, mid, 15, 34, 13, 35, 11, 37, 10, 38, 9, 39, 8, 40, 7, 41, 7, 42, 6, 42, 6, 43, 5, 43, 5, 44, 5, 44)
  rows(40, light, 9, 11, 8, 10, 7, 9, 7, 8, 6, 7, 6, 7, 5, 6, 5, 6)
  rows(41, dark, 37, 41, 38, 42, 39, 42, 39, 43, 40, 43, 40, 44, 40, 44)
  box(13, 44, 1, 4, dark)
  box(12, 42, 1, 2, dark)
  box(37, 44, 1, 4, dark)
  box(38, 42, 1, 2, dark)
  if (garment === 'Hoodie') {
    rows(34, ink, 10, 37, 9, 38, 8, 39, 8, 40, 8, 40, 9, 39, 10, 38, 12, 37, 15, 35, 18, 33, 21, 30)
    rows(35, light, 10, 37, 9, 38, 9, 39, 9, 39, 10, 38, 11, 37, 13, 36, 16, 34, 19, 32)
    rows(35, dark, 12, 37, 12, 37, 13, 38, 16, 37, 18, 36, 20, 35, 22, 33, 24, 31)
    rows(37, mid, 12, 13, 13, 15, 15, 19, 18, 22, 21, 25, 23, 26, 25, 28)
    for (const x of [21, 31]) {
      box(x - 1, 41, 3, 2, ink)
      box(x, 42, 1, 6, white)
      box(x, 46, 1, 1, shade)
    }
  } else if (garment === 'Chain') {
    for (const [x, y] of [
      [15, 38],
      [17, 40],
      [20, 42],
      [23, 43],
      [26, 44],
      [29, 43],
      [32, 41],
      [34, 39],
    ]) {
      stamp(x, y, { i: ink, g: gold, h: gleam }, 'iii', 'ihgi', 'iggi', '.ii')
    }
    box(26, 46, 3, 2, gleam)
  } else if (garment === 'Jacket') {
    rows(35, ink, 15, 36, 16, 35, 17, 34, 18, 33, 19, 32, 20, 31, 21, 30, 22, 29, 23, 28, 24, 27)
    rows(36, cream, 17, 34, 18, 33, 19, 32, 20, 31, 21, 30, 22, 29, 23, 28, 24, 27)
    box(25, 44, 2, 4, ink)
    box(26, 44, 1, 4, shade)
    box(16, 44, 5, 1, light)
    box(30, 44, 5, 1, light)
    box(8, 45, 4, 1, white)
    box(39, 45, 4, 1, white)
  } else {
    box(14, 44, 23, 2, cream)
    box(7, 44, 6, 2, cream)
    box(38, 44, 5, 2, cream)
    rows(37, ink, 15, 35, 16, 34, 17, 33, 19, 31, 22, 29)
    rows(37, light, 16, 34, 17, 33, 18, 32, 20, 30)
  }
}

function face({ box, rows, stamp }: Canvas, species: Species, [, deep, shadeFur, fur, shine]: Swatch, tabby: boolean) {
  const cat = species === 'cat',
    frog = species === 'frog'
  if (!frog) {
    const ear = { i: ink, f: fur, s: shadeFur, d: deep, h: shine, p: blush, l: 'ffb49e' }
    stamp(
      8,
      cat ? 3 : 5,
      ear,
      cat ? '.iii' : '..iii',
      cat ? 'ihhhii' : '.ihhhii',
      'ihhhhfi',
      'ihfffhfi',
      'ihfdffhfi',
      'ihfdpffhfi',
      'ihfdppffhfi',
      'ihfdplpfffi',
      'ihfdpplpfffi',
      'ihfdpllpffffi',
      'ifffddpffffffi',
      'ifffffffffffff',
      'iffffffffffff',
      'ifffffffffff',
    )
    stamp(
      26,
      cat ? 3 : 5,
      ear,
      cat ? '........iii' : '.......iii',
      cat ? '......iihfsi' : '.....iihhfi',
      '.....iihffsi',
      '....iihfffsi',
      '...iihffdpsi',
      '..iihffdppsi',
      '.iihffdpplsi',
      'iihffdppplsi',
      'ihfffpppllfi',
      'iffffsllllfi',
      'ifffffssfffi',
      'iffffffffffi',
      'iffffffffffi',
      'iffffffffffi',
    )
  }
  // Silhouette, light-facing left contour and shaded right cheek
  rows(
    11, ink,
    19, 28, 16, 31, 13, 34, 12, 35, 10, 37, 9, 38, 8, 39, 7, 39, 7, 40, 6, 40, 6, 41, 5, 41, 5, 41, 5, 42,
    4, 42, 4, 43, 4, 43, 4, 43, 5, 42, 5, 42, 6, 41, 7, 40, 8, 39, 10, 38, 12, 36, 14, 34, 17, 32, 20, 29,
  )
  rows(
    12, shine,
    19, 28, 16, 31, 13, 34, 12, 35, 10, 37, 9, 38, 8, 38, 8, 39, 7, 39, 7, 40, 6, 40, 6, 40, 6, 41, 5, 41,
    5, 42, 5, 42, 5, 42, 6, 41, 6, 41, 7, 40, 8, 39, 9, 38, 11, 37, 13, 35, 15, 33, 18, 31,
  )
  rows(
    14, fur,
    16, 31, 14, 34, 12, 35, 11, 37, 10, 38, 9, 38, 9, 39, 8, 39, 8, 40, 7, 40, 7, 40, 6, 41, 6, 41, 6, 42,
    6, 42, 6, 41, 6, 41, 7, 40, 8, 39, 9, 38, 11, 37, 13, 35, 15, 33, 18, 31,
  )
  rows(
    16, shadeFur,
    34, 37, 36, 38, 37, 38, 38, 39, 39, 39, 39, 40, 40, 40, 40, 40, 39, 41, 39, 41, 39, 42, 38, 42, 37, 42,
    36, 41, 36, 41, 36, 40, 35, 39,
  )
  if (frog) {
    rows(25, shadeFur, 8, 10, 7, 10, 7, 11, 7, 11, 8, 12)
    for (const x of [7, 27]) {
      stamp(
        x,
        10,
        { i: ink, h: shine, f: fur, s: shadeFur },
        '.....iiiiii',
        '...iihhhhhhi',
        '..ihhhhhhhhhi',
        '.ihhhffffffhhi',
        '.ihhfffffffffsi',
        'ihhffffffffffsi',
        'ihfffffffffffsi',
        'ihfffffffffffsi',
        'ihfffffffffffsi',
        'ihfffffffffffsi',
        'ihfffffffffffsi',
        '.hffffffffffffs',
        '...fffffffffff',
      )
    }
    rows(27, shade, 12, 38, 9, 40, 8, 41, 8, 41, 8, 40, 9, 39, 10, 38, 11, 37, 13, 35, 15, 33, 18, 31)
    rows(27, cream, 12, 38, 9, 40, 8, 40, 8, 40, 8, 39, 9, 38, 10, 37, 12, 35, 15, 33)
    box(24, 24, 1, 2, deep)
    box(28, 24, 1, 2, deep)
    return
  }
  // Blend the base of the ears into the skull
  rows(11, fur, 17, 18, 17, 18, 17, 18, 16, 18, 15, 17, 12, 15)
  rows(12, fur, 29, 31, 29, 32, 30, 33, 30, 34, 31, 35)
  box(9, 14, 2, 4, shine)
  box(36, 15, 1, 3, shadeFur)
  if (cat && tabby) {
    box(20, 13, 2, 4, deep)
    box(24, 12, 2, 7, deep)
    box(28, 13, 2, 4, deep)
    box(7, 23, 5, 2, deep)
    box(7, 27, 3, 1, deep)
    box(38, 24, 3, 1, deep)
  } else if (!cat) {
    rows(17, cream, 16, 18, 15, 19, 14, 18)
    rows(17, cream, 33, 35, 32, 36, 33, 37)
  }
  // Contrasting bib and muzzle
  rows(25, shade, 27, 30, 25, 32, 24, 33, 21, 36, 13, 40, 9, 41, 8, 40, 9, 39, 10, 38, 11, 37, 13, 35, 15, 33, 18, 31)
  rows(25, cream, 27, 30, 25, 32, 24, 33, 21, 36, 13, 40, 9, 40, 8, 39, 10, 38, 12, 36, 14, 35, 18, 33)
  rows(27, cream, 10, 13, 11, 15)
  box(13, 26, 4, 2, blush)
  box(37, 26, 3, 2, blush)
  if (cat) {
    for (let i = 0; i < 2; i++) {
      box(4, 28 + 3 * i, 7, 1, ink)
      box(39, 28 + 3 * i, 6, 1, ink)
    }
    stamp(26, 27, { i: ink, p: blush }, 'iiiii', 'ipppi', '.iii.', '..i')
  } else {
    rows(24, cream, 27, 30, 25, 32, 23, 34, 21, 35, 19, 36)
    rows(25, cream, 9, 11, 8, 12, 7, 14, 7, 17, 7, 21)
    rows(26, shade, 6, 6, 6, 6, 6, 6, 7, 8)
    stamp(24, 26, { i: ink, v: '675565' }, '.iiiiiii.', 'iivvviiii', 'iiiiiiiii', '.iiiiiii.', '...iii...')
    box(22, 30, 1, 1, shade)
    box(20, 31, 1, 1, shade)
    box(35, 30, 1, 1, shade)
  }
}

function details({ box, stamp }: Canvas, species: Species, eyes: string, expression: string) {
  const frog = species === 'frog'
  const y = frog ? 17 : 21,
    x = frog ? 13 : 16
  const key: Key = {
    i: ink,
    w: white,
    g: gleam,
    p: 'fa5b73',
    s: '6a68af',
    a: '53e3fa',
    v: 'cba3ff',
    h: 'ffb89d',
  }
  for (const l of [x, 33]) {
    if (eyes === 'Joy') {
      stamp(l - 1, y + 1, key, '..iii..', '.i...i.', 'i.....i')
    } else if (eyes === 'Heart') {
      stamp(l - 2, y - 1, key, '.iii.iii.', 'ipppipppi', 'ipwpppppi', 'ipppppppi', '.ipppppi.', '..ipppi..', '...ipi...', '....i....')
    } else if (eyes === 'Side eye') {
      stamp(l - 1, y, key, 'iiiiiii', 'iwwwiii', 'iwwwisi', '.iiiii.')
    } else if (frog) {
      stamp(l - 2, y - 2, key, '..iiiii..', '.iwwwwwi.', 'iwwiiiiwi', 'iwiiwiiii', 'iwiiiiiii', 'iwiiiiiii', '.iwiiiii.', '..iiiii..')
      if (eyes === 'Ice') box(l + 1, y + 3, 3, 1, '53e3fa')
    } else if (eyes === 'Midnight') {
      stamp(l, y, key, '.iii.', 'iiwii', 'iiiii', 'iiiii', '.iii.')
    } else {
      stamp(l, y, key, '.iii.', 'iwiii', 'iiiii', 'iaaai', '.iii.')
    }
  }
  if (eyes === 'Shades') {
    box(x - 7, y, 44 - x + 7, 2, ink)
    for (const l of [x - 4, 29]) {
      stamp(l, y, key, 'iiiiiiiiiiii', 'iiissiiisiii', 'iissiiisiiii', 'issiiisiiiii', '.siiisiiiii.', '.iiisiiiiii.', '..iiiiiiii..')
    }
  } else if (eyes === 'Visor') {
    box(7, y, 36, 3, ink)
    stamp(
      11,
      y - 1,
      key,
      '..iiiiiiiiiiiiiiiiiiiiiiiiiiiii',
      '.iaaawwaaawaaaaaaaaaaawwaawaaaii',
      'iaaawwaaawaaaaaaaaaaawwaawaaaaai',
      'iaawwaaawaaaaaaaaaaawwaawaaaaaai',
      'ivwwvvvwvvvvvvvvvvvwwvvwvvvvvvvi',
      '.iwwwvwvvvvvvviivvwwvvwvvvvvvvi.',
      '..issssssssssi..issssssssssssi..',
      '...iiiiiiiiii....iiiiiiiiiiii...',
    )
  }
  if (frog) {
    box(14, 25, 5, 2, blush)
    box(34, 25, 5, 2, blush)
    box(21, 29, 12, 1, ink)
    box(33, 28, 2, 1, ink)
    box(35, 27, 1, 1, ink)
    if (expression !== 'Smirk') box(18, 28, 3, 1, ink)
    if (expression === 'Blep') stamp(25, 30, key, 'ihhhi', 'ipppi', '.iii.')
    if (expression === 'Grin') stamp(21, 30, key, 'iwwwwwwwwwi', '.iiiiiiiii.')
  } else {
    box(28, 30, 1, 2, ink)
    if (expression === 'Blep') stamp(23, 31, key, 'i....i....i', '.iiiiiiiii.', '...ihhhi...', '...ipppi...', '....iii....')
    if (expression === 'Smile') stamp(23, 31, key, 'i....i....i', '.iiii.iiii.')
    if (expression === 'Smirk') stamp(23, 31, key, '.....i...ii', '..iiiiiii..')
    if (expression === 'Grin') stamp(23, 31, key, 'i....i....i', '.iiiiiiiii.', '..iwwwwwi..', '...iiiii...')
  }
}

function headwear(canvas: Canvas, hat: string, [, dark, mid, light]: Fabric, species: Species) {
  const { box } = canvas
  let { rows, stamp } = canvas
  const key: Key = { i: ink, d: dark, m: mid, h: light, g: gold, w: white, y: gleam, r: 'e3326d' }
  if (hat === 'Crown') {
    stamp(
      13,
      2,
      key,
      '..........iii..........',
      '.........iywyi.........',
      '.iii.....iyyyi.....iii.',
      'iywyi....igygi....iywyi',
      'iyyyi...igyywgi...iyyyi',
      '.iyggi.igyyyyygi.iggyi.',
      '.iyyygigyyyyyyyigyygyi.',
      '..iyyyyyyyrrryyyyyygi..',
      '..iggyyyyrwwwryyyyggi..',
      '..iygyyyyyrwryyyyyygi..',
      '..igyyyyyyyryyyyyyggi..',
      '...igggggggggggggggi...',
      '....iiiiiiiiiiiiiii....',
    )
  }
  if (hat === 'Halo') {
    stamp(
      13,
      1,
      key,
      '.....gyyyyyyyyyyyg.....',
      '..gywwwyyyyyyyyyyyyyg..',
      '.gyw...............yyg.',
      '.gyg...............yyg.',
      '..ggyywwwwyyyyyyyyygg..',
      '.....ggggggggggggg.....',
    )
  }
  if (hat === 'Beanie') {
    rows(3, ink, 19, 27, 16, 30, 14, 32, 13, 33, 12, 34, 11, 35, 10, 36, 10, 36, 9, 37, 9, 37, 9, 37, 9, 37, 9, 37, 10, 36)
    rows(4, mid, 19, 27, 16, 30, 14, 32, 13, 33, 12, 34, 11, 35, 11, 35, 10, 36, 10, 36, 10, 36, 10, 36, 10, 36)
    rows(4, light, 19, 25, 16, 19, 14, 16, 13, 15, 12, 14, 11, 13, 11, 12)
    rows(5, dark, 27, 30, 29, 32, 30, 33, 31, 34, 32, 35, 32, 35)
    box(10, 11, 27, 1, ink)
    for (let x = 11; x < 37; x += 3) box(x, 12, 1, 4, dark)
    box(23, 12, 6, 4, white)
    box(24, 13, 4, 2, mid)
  }
  if (hat === 'Cap') {
    if (species === 'frog') {
      const baseRows = rows,
        baseStamp = stamp
      rows = (y, c, ...spans) => baseRows(y - 3, c, ...spans)
      stamp = (x, y, k, ...lines) => baseStamp(x, y - 3, k, ...lines)
    }
    rows(4, ink, 19, 26, 16, 30, 13, 32, 11, 33, 10, 34, 9, 35, 9, 36, 8, 36, 8, 36, 8, 41, 8, 43, 8, 44, 8, 44, 8, 43, 8, 26, 8, 15)
    rows(5, mid, 19, 26, 16, 30, 13, 32, 11, 33, 10, 34, 10, 35, 9, 35, 9, 35, 9, 36, 9, 32, 9, 28, 9, 23, 9, 18, 9, 14)
    rows(6, light, 16, 20, 13, 17, 11, 14, 10, 12, 10, 11)
    rows(8, dark, 18, 19, 16, 17, 15, 16, 14, 15, 14, 15, 13, 14, 13, 14, 13, 14, 13, 14, 13, 14)
    rows(13, ink, 26, 39, 20, 41, 17, 42, 13, 43, 11, 20)
    rows(14, light, 26, 41, 20, 43, 17, 43)
    rows(15, mid, 25, 42, 19, 42)
    stamp(23, 7, key, '..w..', '..w..', 'wwwww', '.www.', '..w..')
  }
  if (hat === 'Band') {
    const y = species === 'frog' ? 9 : 15
    box(9, y, 29, 4, ink)
    box(10, y + 1, 27, 2, mid)
    box(25, y, 6, 4, white)
    box(27, y + 1, 2, 2, 'e34253')
    stamp(7, y + 1, key, '..iii.', '.immii', 'ihhmi.', 'immi..', 'imi...', '.i....')
  }
  if (hat === 'Hoop') {
    stamp(5, species === 'frog' ? 21 : 14, key, '.iyyyi', 'iyw.gi', 'iy..yi', 'igyygi', '.iiii.')
  }
}

export interface PixelArt {
  src: string
  grid: string[][]
  signature: string
  traits: Record<string, string>
}

export function pixelArt(id: number, seed: string | number = '', species: Species = 'dog'): PixelArt {
  if (!Number.isInteger(id) || id < 1 || id > 1_000_000_000) throw new RangeError('Invalid serial')
  const signature = mix(id ^ hash(String(seed) + '/' + species))
  let state = signature
  const pick = <T,>(options: T[]): T => options[mix((state += 0x9e3779b9)) % options.length]
  const sky = pick(skies)
  const coat = pick(species === 'frog' ? skins : coats)
  const clothes = pick(fabrics)
  const cap = pick(fabrics)
  const garment = pick(['Hoodie', 'Jacket', 'Chain', 'Stripe'])
  const eyes = pick(['Midnight', 'Midnight', 'Joy', 'Side eye', 'Heart', 'Shades', 'Shades', 'Visor', 'Ice'])
  const hat = pick(['None', 'None', 'None', 'Crown', 'Cap', 'Cap', 'Beanie', 'Halo', 'Band', 'Hoop'])
  const expression = pick(['Smile', 'Blep', 'Grin', 'Smirk'])
  const tabby = species === 'cat' && pick([true, false])
  const art = portrait(sky[1])
  outfit(art, garment, clothes)
  face(art, species, coat, tabby)
  headwear(art, hat, cap, species)
  details(art, species, eyes, expression)
  stars(art, sky[1], signature)
  return {
    src: art.url(),
    grid: art.grid,
    signature: signature.toString(16).padStart(8, '0').toUpperCase(),
    traits: {
      [species === 'frog' ? 'Skin' : 'Fur']: coat[0] + (tabby ? ' Tabby' : ''),
      Eyes: eyes,
      Headwear: (['Cap', 'Beanie', 'Band'].includes(hat) ? cap[0] + ' ' : '') + hat,
      Outfit: clothes[0] + ' ' + garment,
      Expression: expression,
      Background: sky[0],
    },
  }
}
