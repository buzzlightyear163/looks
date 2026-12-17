import { brand } from '../../config/brand'

const items = [
  {
    q: `What is ${brand.name}?`,
    a: (
      <>
        ${brand.root.ticker} is a coin on pump.fun where every Solana wallet has its own pixel face
        <br />
        <br />
        Paste any address to see it. Hold the coin and your face goes on the wall with everyone else&apos;s
      </>
    ),
    open: true,
  },
  {
    q: 'How is my face made?',
    a: (
      <>
        Your public address is the seed. It picks the animal, the coat, the clothes, the cap, the eyes and the sky
        <br />
        <br />
        Nothing is random at view time, so the same wallet always draws the same face on every device
      </>
    ),
  },
  {
    q: 'Do I need to connect my wallet?',
    a: (
      <>
        No. A face only needs your public address, which is already on the chain
        <br />
        <br />
        {brand.name} never asks you to sign anything or to share a seed phrase
      </>
    ),
  },
  {
    q: 'Who is on the wall?',
    a: (
      <>
        Right now the wall shows the last wallets to trade on pump.fun, read live from Solana
        <br />
        <br />
        After launch the wall shows ${brand.root.ticker} holders, ranked by the size of their bag
      </>
    ),
  },
  {
    q: 'Which artworks are real NFTs?',
    a: (
      <>
        The <a href="#gallery">gallery</a> links to existing CC0 works and their token records
        <br />
        <br />
        The faces on this site are generated pixel art and are not minted as NFTs
      </>
    ),
  },
]

export function Faq() {
  return (
    <section id="faq" className="wrap">
      <h2>
        <em>Questions?</em>
      </h2>
      <div>
        {items.map((item) => (
          <details key={item.q} open={item.open}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
