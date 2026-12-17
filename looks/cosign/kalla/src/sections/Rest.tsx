import { useState, type ReactNode } from "react";
import { Check, Plus } from "lucide-react";
import { cn } from "../lib/cn";
import { NAV, SITE } from "../data/site";
import { Cross, Fluted, Logo, Reveal, Rule, SectionHead, Words } from "../components/primitives";
import { IllLayers, IllTree } from "../components/illustrations";
import { FeeCard, KeyLocal, LeafGrid, NonceCard, PauseBars, SessionCard, VerifiedCard } from "../components/cards";
import { scrollToId } from "../components/Header";

/* ------------------------------------------------------------------ */
/* Signers                                                             */
/* ------------------------------------------------------------------ */
const PATHS = [
  {
    tag: "Dev key",
    title: "The key that can only ask",
    text: "The launch wallet can open one request at a time, with an amount, a reason and a destination. It can't sign its own request and it can't skip the wait.",
    Ill: IllTree,
    specs: [
      ["1", "key"],
      ["0 SOL", "alone"],
      ["1", "open request"],
    ],
  },
  {
    tag: "Holder keys",
    title: "The keys that decide",
    text: "The five biggest wallets sign or veto from any Solana wallet. The list is read on-chain every hour, and pools, the curve and the dev's wallets never count.",
    Ill: IllLayers,
    specs: [
      ["5", "signers"],
      ["3 of 5", "to release"],
      ["1 h", "list refresh"],
    ],
  },
];

export function Signatures() {
  return (
    <section id="signatures">
      <div className="pb-12 pt-16 md:pb-[80px] md:pt-[96px]">
        <SectionHead
          eyebrow="Signers"
          title="Two kinds of key, one vault"
          lede="The dev holds the key that asks. The holders hold the keys that answer. Neither side can move the fees alone."
        />
      </div>
      <Rule marks={[50]} />
      <div className="grid md:grid-cols-2">
        {PATHS.map((p, t) => (
          <div key={p.tag} className={cn("flex flex-col", t > 0 && "border-t border-line md:border-l md:border-t-0")}>
            <div className="relative flex h-[340px] items-center justify-center overflow-hidden bg-white md:h-[420px]">
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,10,10,.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,10,10,.045)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(60%_60%_at_50%_50%,#000,transparent)]"
              />
              <p className="eyebrow absolute left-6 top-6 flex items-center gap-2">
                <Plus className="size-3 stroke-[2.5]" /> {p.tag}
              </p>
              <Reveal kind="scale" className="relative w-[78%] max-w-[380px]">
                <p.Ill className="h-auto w-full" />
              </Reveal>
            </div>
            <div className="relative border-t border-line px-6 pb-8 pt-7">
              <Cross className="left-0 top-0 hidden md:block" />
              <Cross className="left-full top-0 hidden md:block" />
              <h3 className="text-[22px] leading-[28.6px] tracking-[-.1px] text-ink">{p.title}</h3>
              <p className="mt-3 max-w-[460px] text-[16px] leading-6 text-soft">{p.text}</p>
            </div>
            <div className="grid grid-cols-3 border-t border-line">
              {p.specs.map(([v, l], n) => (
                <div key={l} className={cn("px-4 py-5 sm:px-6", n > 0 && "border-l border-line")}>
                  <div className="h-display whitespace-nowrap text-[17px] leading-7 text-ink sm:text-[22px]">{v}</div>
                  <div className="mt-0.5 text-[13px] text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Rule full />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Spend rules                                                         */
/* ------------------------------------------------------------------ */
const RULES = [
  "Every request names an amount, a reason and a wallet",
  "At most 10 % of the vault per request",
  "One open request at a time, 24 hours in public",
  "3 of the 5 biggest holders must sign",
  "One veto closes it, and it expires after 72 hours",
];

export function Sessions() {
  return (
    <section id="sessions">
      <div className="grid md:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col justify-center px-6 py-20 md:px-10 md:py-[120px]">
          <Reveal kind="up">
            <p className="eyebrow">// Spend rules</p>
          </Reveal>
          <Words
            text="Ask in public. Release only with holders."
            delay={0.05}
            className="h-display mt-5 max-w-[440px] text-balance text-[32px] leading-[1.15] text-ink md:text-[40px]"
          />
          <Reveal kind="up" delay={0.3}>
            <p className="mt-4 max-w-[440px] text-[16px] leading-6 text-soft">
              The rules live in the vault program, not in a promise. They're checked on every request, and nobody can change them after launch, the dev included.
            </p>
          </Reveal>
          <ul className="mt-8 space-y-3">
            {RULES.map((r, t) => (
              <Reveal key={r} as="li" kind="left" delay={0.35 + t * 0.07} className="flex items-start gap-3 text-[15px] leading-6 text-ink">
                <Check className="mt-1 size-4 shrink-0 text-brand" />
                {r}
              </Reveal>
            ))}
          </ul>
          <Reveal kind="up" delay={0.75}>
            <a href={SITE.docsUrl + "vault/rules/"} className="btn btn-dark mt-10 w-fit">
              Read the rules
            </a>
          </Reveal>
        </div>
        <div className="relative flex items-center justify-center overflow-hidden border-t border-line bg-white px-8 pb-24 pt-16 md:border-l md:border-t-0 md:px-14">
          <div aria-hidden className="dots absolute inset-0 opacity-60 [mask-image:radial-gradient(70%_70%_at_50%_50%,#000,transparent)]" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(60%_90%_at_50%_100%,rgba(124,66,250,.16),transparent_70%)]"
          />
          <Reveal kind="right" delay={0.2} className="relative w-full max-w-[420px]">
            <SessionCard />
          </Reveal>
        </div>
      </div>
      <Rule full />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Security                                                            */
/* ------------------------------------------------------------------ */
function SecCell({ title, text, children, className }: { title: string; text: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("group relative flex flex-col", className)}>
      <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-white px-6">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(rgba(10,10,10,.08)_1px,transparent_1px)] bg-[size:14px_14px] opacity-0 transition-opacity duration-500 [mask-image:radial-gradient(55%_55%_at_50%_50%,#000,transparent)] group-hover:opacity-100"
        />
        <Reveal kind="up" delay={0.1} className="relative">
          {children}
        </Reveal>
      </div>
      <div className="border-t border-line px-6 pb-8 pt-6">
        <h3 className="text-[20px] leading-[26px] tracking-[-.1px] text-ink">{title}</h3>
        <p className="mt-2.5 max-w-[340px] text-[15px] leading-6 text-soft">{text}</p>
      </div>
    </div>
  );
}

const sep = "border-t border-line md:border-l md:border-t-0";

export function Security() {
  return (
    <section id="security">
      <div className="pb-12 pt-16 md:pb-[80px] md:pt-[96px]">
        <SectionHead
          eyebrow="Security"
          title="Every way out of the vault is checked on-chain"
          lede="No server, admin or multisig of friends stands between the fees and the holders. These are rules in the program."
        />
      </div>
      <Rule marks={[33.333, 66.666]} />
      <div className="grid md:grid-cols-3">
        <SecCell title="The dev key can't act alone" text="A request signed only by the dev is just a request. Without three holder signatures the program refuses to release it.">
          <KeyLocal />
        </SecCell>
        <SecCell className={sep} title="24 hours in public, every time" text="The release can't happen before the wait is over, even with five signatures. Everyone gets a full day to look.">
          <LeafGrid />
        </SecCell>
        <SecCell className={sep} title="Old signatures are dead" text="Every signature covers the program, the vault, the request, the amount and a nonce that goes up after each use. Replays fail.">
          <NonceCard />
        </SecCell>
      </div>
      <Rule marks={[33.333, 66.666]} />
      <div className="grid md:grid-cols-3">
        <SecCell title="A veto always works" text="Any signer can veto a request until it's released. A veto doesn't need anyone else's permission, and it closes the request at once.">
          <PauseBars />
        </SecCell>
        <SecCell className={sep} title="Spend cap in code" text="One request can take at most 10 % of the vault. The cap is a constant in the program, so no one can raise it later.">
          <FeeCard />
        </SecCell>
        <SecCell className={sep} title="What runs is what you read" text="The vault program is open source and its upgrade key is burned. Rebuild it from the repository and the hash matches.">
          <VerifiedCard />
        </SecCell>
      </div>
      <Rule full />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Holders (roles)                                                     */
/* ------------------------------------------------------------------ */
const TIERS: { name: string; note: string; price: string; unit: string; badge?: string; items: string[]; cta: [string, string] }[] = [
  {
    name: "Holder",
    note: `For anyone holding ${SITE.ticker}`,
    price: "Any",
    unit: "amount",
    items: ["See every request and signature live", "Alerts when a request opens", "The full vault history", "Become a signer by climbing the list", "Nothing to stake or lock"],
    cta: [`Buy ${SITE.ticker}`, SITE.buyUrl],
  },
  {
    name: "Signer",
    note: "For the five biggest holders",
    price: "Top 5",
    unit: "by balance",
    badge: "Holds the keys",
    items: ["Sign or veto every request", "Seat checked on-chain every hour", "Sign from any Solana wallet", "One veto closes a request", "Your seat moves if your bag does"],
    cta: [`Buy ${SITE.ticker}`, SITE.buyUrl],
  },
  {
    name: "Dev",
    note: "For the launch wallet",
    price: "1",
    unit: "key",
    items: ["Open one request at a time", "Up to 10 % of the vault per request", "Can't sign its own request", "Can't skip the 24 hour wait", "Can't change the rules"],
    cta: ["Read the rules", SITE.docsUrl + "vault/rules/"],
  },
];

export function Tiers() {
  return (
    <section id="tiers">
      <div className="pb-12 pt-16 md:pb-[80px] md:pt-[96px]">
        <SectionHead
          eyebrow="Holders"
          title="Hold it to watch. Hold more to sign."
          lede="There are only three roles, and the chart decides who has which. No applications, no votes, no council."
        />
      </div>
      <Rule marks={[33.333, 66.666]} />
      <div className="grid md:grid-cols-3">
        {TIERS.map((tier, t) => {
          const hot = t === 1;
          return (
            <Reveal
              key={tier.name}
              kind="clip"
              delay={t * 0.12}
              className={cn("relative overflow-hidden px-6 pb-16 pt-6 md:pb-[88px]", hot ? "bg-ink text-white" : "bg-white", t > 0 && !hot && "border-t border-line md:border-t-0")}
            >
              {hot && <Fluted tone="dark" ribs={9} />}
              <div className="relative flex items-center justify-between">
                <h3 className="text-[22px] leading-[28.6px] tracking-[-.1px]">{tier.name}</h3>
                {tier.badge && (
                  <span className="rounded-[2px] bg-[#e0d1ff] px-2 py-0.5 text-[12px] uppercase leading-[18px] tracking-[.1px] text-ink">{tier.badge}</span>
                )}
              </div>
              <p className={cn("relative mt-2 text-[14px] leading-[21px]", hot ? "text-white/85" : "text-muted-foreground")}>{tier.note}</p>
              <div className="relative mt-6 flex items-baseline gap-3">
                <span className="h-display text-[40px] leading-[52px]">{tier.price}</span>
                <span className={cn("text-[14px]", hot ? "text-white/70" : "text-muted-foreground")}>/ {tier.unit}</span>
              </div>
              <a href={tier.cta[1]} {...(tier.cta[1].startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className={cn("btn relative mt-5 w-full", hot ? "btn-primary" : "btn-dark")}>
                {tier.cta[0]}
              </a>
              <p className={cn("eyebrow relative mt-10", hot ? "text-white/80" : "text-muted-foreground")}>Includes</p>
              <ul className="relative mt-4 space-y-3">
                {tier.items.map((it) => (
                  <li key={it} className="flex items-center gap-4 text-[14px] leading-[22px]">
                    <Check className={cn("size-4 shrink-0 stroke-[1.75]", hot ? "text-lavender" : "text-ink")} />
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
      <Rule marks={[33.333, 66.666]} />
      <p className="mx-auto max-w-[720px] px-6 py-6 text-center text-[12px] leading-[18px] text-muted-foreground">
        Signer seats go to the five biggest {SITE.ticker} wallets at each hourly check. The bonding curve, the pool, the vault and the dev's wallets are left out. {SITE.ticker} gives
        no staking, no fee sharing and no return, and nothing here is financial advice.
      </p>
      <Rule full />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ – single-open accordion                                         */
/* ------------------------------------------------------------------ */
const FAQ: [string, string][] = [
  [`Can the dev rug the fees?`, `Not alone. The fees sit in a program-owned vault, and a withdrawal needs the dev's request, 24 hours in public and 3 of the 5 biggest holders.`],
  ["Who are the signers?", "The five biggest holders, read on-chain every hour. The bonding curve, the pool, the vault and the dev's own wallets don't count."],
  ["What if the signers don't sign?", "Nothing moves. A request that doesn't get three signatures in 72 hours expires, and the fees stay in the vault."],
  ["Can someone buy their way into a seat?", "Yes, by holding a lot of the coin, which means they have the most to lose from a bad release. Every signature is public, and one veto closes a request."],
  [`What happens if the ${SITE.name} site goes down?`, "The vault is on-chain. Requests, signatures and releases can be read on Solana Explorer, and signers can sign from any wallet with the program's instructions in the docs."],
  ["What can the fees be spent on?", "Whatever the dev writes in the request: marketing, listings, development. The holders decide if the reason is good enough."],
];

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq">
      <div className="pb-12 pt-16 md:pb-[56px] md:pt-[96px]">
        <SectionHead eyebrow="FAQ" title="Everything you need to know" lede="The vault, the signers and what happens if nobody signs. More in the docs." />
      </div>
      <div className="mx-auto max-w-[700px] px-4 pb-24 md:pb-[120px]">
        <div className="border border-line bg-white">
          {FAQ.map(([q, a], i) => (
            <div key={q} className={cn(i > 0 && "border-t border-line")}>
              <button
                onClick={() => setOpen((o) => (o === i ? -1 : i))}
                aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-6 px-6 py-[25px] text-left text-[16px] leading-[21px] text-ink"
              >
                {q}
                <Plus className={cn("size-[18px] shrink-0 stroke-[1.5] transition-transform duration-300", open === i && "rotate-45")} />
              </button>
              <div
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
                  open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  <p className="border-t border-line px-6 py-6 text-[15px] leading-6 text-soft">{a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Rule full />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* CTA                                                                 */
/* ------------------------------------------------------------------ */
export function Cta() {
  return (
    <section>
      <div className="h-24 md:h-40" />
      <Rule full />
      <div className="relative overflow-hidden bg-brand px-6 py-24 text-center md:py-[118px]">
        <Fluted tone="cta" ribs={26} />
        <div className="relative mx-auto max-w-[680px]">
          <Words text="Hold a coin whose dev has to ask" className="h-display text-[34px] leading-[1.1] text-white md:text-[44px]" />
          <Reveal kind="up" delay={0.35}>
            <p className="mt-4 text-[16px] leading-6 text-white/85">
              Every fee in a vault, every withdrawal in public, and the biggest holders holding the keys.
            </p>
          </Reveal>
          <Reveal kind="up" delay={0.5} className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={SITE.buyUrl} target="_blank" rel="noreferrer" className="btn btn-dark">
              Buy {SITE.ticker}
            </a>
            <a href={SITE.docsUrl} className="btn bg-white/12 text-white shadow-[0_0_0_1px_rgba(255,255,255,.28)] backdrop-blur hover:bg-white/20">
              Read the docs
            </a>
          </Reveal>
        </div>
      </div>
      <Rule full />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */
export function Footer() {
  const resources: [string, string, boolean][] = [
    [`Buy ${SITE.ticker}`, SITE.buyUrl, true],
    ["Docs", SITE.docsUrl, false],
    ["Vault on Explorer", SITE.explorerUrl, true],
    ["Source code", SITE.githubUrl, true],
  ];
  const link = "text-[14px] text-soft transition-colors hover:text-ink";
  return (
    <footer className="relative overflow-hidden">
      <Fluted tone="foot" ribs={24} className="top-auto h-[62%]" />
      <div className="relative grid gap-10 px-6 pb-[200px] pt-10 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:pb-[260px]">
        <div>
          <a href="#top" onClick={(e) => scrollToId("top", e)} aria-label="Back to top">
            <Logo />
          </a>
          <p className="mt-4 text-[14px] text-soft">© 2026 {SITE.name}</p>
          <p className="mt-2 max-w-[320px] text-[13px] leading-5 text-muted-foreground">Not financial advice. Memecoins and smart contracts carry risk.</p>
        </div>
        <div>
          <p className="eyebrow">Product</p>
          <ul className="mt-4 space-y-2.5">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={(e) => scrollToId(n.id, e)} className={link}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Resources</p>
          <ul className="mt-4 space-y-2.5">
            {resources.map(([label, href, ext]) => (
              <li key={label}>
                <a href={href} {...(ext ? { target: "_blank", rel: "noreferrer" } : {})} className={link}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Community</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={SITE.xUrl} target="_blank" rel="noreferrer" className={link}>
                X (Twitter)
              </a>
            </li>
            <li>
              <a href={SITE.docsUrl + "reference/program/"} className={link}>
                Program and addresses
              </a>
            </li>
            <li>
              <a href="#top" onClick={(e) => scrollToId("top", e)} className={link}>
                Back to top ↑
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
