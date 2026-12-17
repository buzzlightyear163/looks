/**
 * Docs content (markdown-light), rendered by src/pages/Docs.tsx.
 * Supports: # / ## / ###, paragraphs, - lists, 1. lists, | tables |, ```code```,
 * > [hint-info|hint-warning|hint-success] ..., **bold**, *italic*, `code`, [link](url).
 * Demo coin for the looks library: replace the names and numbers for a real coin.
 */
export type DocPage = { slug: string; title: string; group: string; body: string };

export const DOC_GROUPS = ["", "Getting started", "The vault", "Holders", "Reference"] as const;

export const DOCS: DocPage[] = [
  {
    slug: "",
    group: "",
    title: "Welcome to Cosign",
    body: `**Cosign: the dev can't spend the fees alone.**

$COSIGN is a coin on pump.fun whose creator fees never reach the dev's wallet. They go into an on-chain **vault**, and the vault only pays out when its rules are met:

- the dev opens a **request** with an amount, a reason and a destination wallet,
- the request waits **24 hours** where everyone can see it,
- **3 of the 5 biggest holders** sign it.

One veto from a signer closes the request. A request that doesn't get three signatures in 72 hours expires. Either way, the fees stay in the vault.

## Why it matters

On most launches the creator fees go straight to the dev. That's fine while the dev is building, and a problem the day they stop. By then the fees are gone and holders find out last.

Cosign doesn't ask you to trust the dev. It makes every withdrawal slow, public and up to the people holding the most.

## Start

1. [Buy $COSIGN](/docs/getting-started/buy/) on pump.fun.
1. [Watch the vault](/docs/getting-started/watch/) and the open request.
1. If you're in the top five, [sign or veto](/docs/holders/sign/).

> [hint-info] Everything Cosign does is a transaction on Solana. If you can't find it on Solana Explorer, it didn't happen.`,
  },
  {
    slug: "getting-started/buy",
    group: "Getting started",
    title: "Buy $COSIGN",
    body: `$COSIGN trades on pump.fun like any other coin.

1. Copy the contract address from the top of the site. Always copy it from here or from the official X account.
1. Open pump.fun, paste the address and check that the name and ticker match.
1. Buy with any Solana wallet.

You don't need to register or connect anything to Cosign. Holding the coin is enough to see everything, and holding enough of it makes you a signer.

> [hint-warning] Copies of a coin often launch within minutes. Check the full contract address, not just the ticker.`,
  },
  {
    slug: "getting-started/watch",
    group: "Getting started",
    title: "Watch the vault",
    body: `The vault panel on the home page shows the same numbers the program holds.

| Field | What it means |
| --- | --- |
| Locked creator fees | SOL in the vault right now |
| Released this week | SOL paid out by requests that got three signatures |
| Dev alone | SOL the dev has moved without holders. It's always 0 |
| Withdrawal requests | The open request and the last ones, with their signatures |
| Signers | The five wallets that can sign the open request |

The Solana slot and SOL price at the bottom of the panel are live. A green dot means the site is reading the chain right now.`,
  },
  {
    slug: "vault/fees",
    group: "The vault",
    title: "How fees reach the vault",
    body: `pump.fun pays a creator fee on every trade of a coin. For $COSIGN the creator is the **vault program**, not a person.

- Fees are collected into the vault every hour by anyone who calls the claim instruction. The site does it automatically.
- The vault is a program-derived address. No private key exists for it.
- The balance and every deposit are public.

The dev wallet that launched the coin has no special access to the vault. It can only open requests.`,
  },
  {
    slug: "vault/requests",
    group: "The vault",
    title: "Withdrawal requests",
    body: `A request is the only way fees leave the vault.

## What a request contains

- **Amount** in SOL, at most 10 % of the vault at the time of the request.
- **Reason** in plain text, up to 280 characters. It's stored on-chain.
- **Destination** wallet that receives the SOL if the request is released.

## Life of a request

1. **Open.** The dev signs the request. Only one request can be open at a time.
1. **Public wait.** For 24 hours nothing can happen except signatures and vetoes.
1. **Signatures.** The signers sign at any time during the wait.
1. **Release.** After 24 hours, a request with 3 signatures can be released by anyone.
1. **Closed.** A veto closes it at once. After 72 hours without 3 signatures it expires.

> [hint-success] A release sends the SOL to the destination in the request, never to whoever pressed the button.`,
  },
  {
    slug: "vault/rules",
    group: "The vault",
    title: "Spend rules",
    body: `The rules are constants in the vault program. The upgrade key is burned, so they can't change after launch.

| Rule | Value |
| --- | --- |
| Max per request | 10 % of the vault |
| Open requests | 1 at a time |
| Public wait | 24 hours |
| Signatures to release | 3 of 5 |
| Veto | 1 signer, at any time before release |
| Expiry | 72 hours |
| Cooldown after a release | 24 hours |

There is no admin, no pause and no emergency withdrawal. If the dev disappears, the fees stay in the vault until a new request is opened from the dev wallet.`,
  },
  {
    slug: "holders/signers",
    group: "Holders",
    title: "Signers",
    body: `The signers are the **five biggest holders** of $COSIGN.

- The list is read on-chain every hour and stored in the vault.
- The bonding curve, the pool, the vault and the dev's wallets are left out.
- A request keeps the signer list it had when it opened, so a seat can't be bought in the middle of a vote.

If you drop out of the top five, you lose your seat at the next hourly check. If you climb into it, you get one.

> [hint-info] Signing never moves your coins. It's a signature on a message, checked by the program.`,
  },
  {
    slug: "holders/sign",
    group: "Holders",
    title: "Sign or veto",
    body: `You can sign from any Solana wallet that holds a seat.

1. Open the vault panel and pick the open request.
1. Read the amount, the reason and the destination.
1. Press **Sign** or **Veto** and approve the message in your wallet.

Your signature shows up on the request within a few seconds, with a link to the transaction.

## Without the site

The vault program exposes two instructions, \`sign_request\` and \`veto_request\`. Each takes the request number and is signed by your wallet:

\`\`\`
cosign sign  --request 14 --keypair ~/.config/solana/id.json
cosign veto  --request 14 --keypair ~/.config/solana/id.json
\`\`\``,
  },
  {
    slug: "reference/program",
    group: "Reference",
    title: "Program and addresses",
    body: `| Item | Address |
| --- | --- |
| $COSIGN mint | \`CoSign1111111111111111111111111111111111pump\` |
| Vault program | \`CoSgnVau1t11111111111111111111111111111111\` |
| Vault account | derived from the program and the mint |

The addresses above are demo values. Replace them with the real ones at launch.

The program is open source. Build it from the repository and compare the executable hash with the one on Solana Explorer.`,
  },
  {
    slug: "reference/faq",
    group: "Reference",
    title: "FAQ",
    body: `## Can the dev rug the fees?

Not alone. A withdrawal needs a public request, 24 hours and 3 of the 5 biggest holders.

## What if the signers don't sign?

Nothing moves. The request expires after 72 hours and the fees stay in the vault.

## Can the signers take the fees?

No. Signers can only approve or veto the dev's request. The SOL always goes to the destination written in the request.

## Does holding $COSIGN pay me anything?

No. $COSIGN gives no staking, no fee sharing and no return. The vault exists so the fees are spent in the open.`,
  },
];
