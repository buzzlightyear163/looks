import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Plus, type LucideIcon, Vault, Timer, Users, ShieldAlert, Landmark, Hourglass, Receipt } from "lucide-react";
import { cn } from "../lib/cn";
import { SITE } from "../data/site";
import { Counter, Dashboard, Fluted, LogoMark, Reveal, Rule, SectionHead, Words } from "../components/primitives";
import { LiveVault } from "../components/LiveVault";
import { IllScan, IllVault, IllWhy, IllWords } from "../components/illustrations";

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */
export function Hero() {
  return (
    <section id="top" className="relative">
      <div className="relative overflow-hidden">
        <Fluted tone="violet" ribs={24} className="top-auto h-[44%] md:h-[62%]" />
        <div className="relative mx-auto flex max-w-[920px] flex-col items-center px-5 pt-20 text-center md:pt-[72px]">
          <Reveal
            as="a"
            kind="up"
            href="#how"
            className="group inline-flex items-center gap-2 rounded-full bg-background px-3.5 py-1 text-[12px] leading-[18px] tracking-[.1px] text-soft shadow-[0_0_0_1px_#e5e5e5] transition-shadow hover:shadow-[0_0_0_1px_#c6b2ff]"
          >
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
            </span>
            <span className="sm:hidden">Live · every withdrawal co-signed</span>
            <span className="hidden sm:inline">Live on Solana · every withdrawal co-signed by holders</span>
            <ArrowUpRight className="size-3 opacity-50 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
          </Reveal>
          <Words
            as="h1"
            text="The dev can't spend the fees alone"
            delay={0.08}
            className="h-display mt-5 text-balance text-[40px] leading-[1.04] text-ink sm:text-[50px] md:text-[60px]"
          />
          <Reveal kind="up" delay={0.45}>
            <p className="mt-5 max-w-[540px] text-pretty text-[16px] leading-6 text-soft md:text-[17px] md:leading-[26px]">
              {SITE.ticker}&apos;s creator fees sit in an on-chain vault. A withdrawal needs the dev&apos;s key and 3 of the 5 biggest holders, and it waits 24 hours in public before it moves.
            </p>
          </Reveal>
          <Reveal kind="up" delay={0.55} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href={SITE.buyUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              Buy {SITE.ticker}
            </a>
            <a href={SITE.docsUrl} className="btn btn-light">
              Read the docs
            </a>
          </Reveal>
          <Reveal kind="up" delay={0.62}>
            <CaChip />
          </Reveal>
        </div>
        <Reveal kind="scale" delay={0.5} className="relative mx-auto mt-12 max-w-[960px] px-4 pb-16 md:mt-[46px] md:pb-[88px]">
          <div id="vault" className="relative rounded-[22px] bg-[#f4f4f4] p-2.5 shadow-[0_0_0_1px_#ececec,0_30px_80px_-30px_rgba(48,5,157,.45)] md:p-3">
            <div className="relative overflow-hidden rounded-[14px] border border-[#e6e6e6] bg-white">
              <LiveVault />
            </div>
          </div>
        </Reveal>
      </div>
      <Rule full />
    </section>
  );
}

/** Contract address with one-click copy. */
function CaChip() {
  const [copied, setCopied] = useState(false);
  const ca: string = SITE.ca;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ca);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: the address stays selectable */
    }
  };
  return (
    <div className="mt-5 inline-flex max-w-full items-center gap-2 rounded-full bg-background py-1 pl-1 pr-1 text-[12.5px] shadow-[0_0_0_1px_#e5e5e5]">
      <span className="rounded-full bg-accent px-2 py-[3px] font-mono text-[10.5px] font-medium text-accent-foreground">CA</span>
      <span className="truncate font-mono text-soft select-all">
        <span className="sm:hidden">{ca.slice(0, 6)}…{ca.slice(-4)}</span>
        <span className="hidden sm:inline">{ca}</span>
      </span>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy contract address"
        className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[12px] text-ink transition-colors hover:bg-[#f4f4f4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
      >
        {copied ? <Check className="size-3.5 text-brand" /> : <Copy className="size-3.5" />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stats strip                                                         */
/* ------------------------------------------------------------------ */
const STATS: { n: number; f: (n: number) => string; l: string }[] = [
  { n: 24, f: (n) => `${n} h`, l: "public wait on every request" },
  { n: 3, f: (n) => `${n} of 5`, l: "holder signatures to release" },
  { n: 10, f: (n) => `${n} %`, l: "max of the vault per request" },
  { n: 0, f: (n) => `${n} SOL`, l: "the dev can move alone" },
  { n: 1, f: (n) => `${n}`, l: "request open at a time" },
];

export function Stats() {
  return (
    <section>
      <Reveal kind="up" className="px-5 py-9 text-center text-[16px] leading-6 text-soft">
        Every request, signature and release is on-chain. Read them yourself on{" "}
        <a href={SITE.explorerUrl} target="_blank" rel="noreferrer" className="text-ink underline decoration-line underline-offset-4 hover:decoration-brand">
          Solana Explorer
        </a>
      </Reveal>
      <Rule marks={[20, 40, 60, 80]} />
      <div className="grid grid-cols-2 md:grid-cols-5">
        {STATS.map((s, t) => (
          <Reveal
            key={s.l}
            kind="clip"
            delay={t * 0.08}
            className={cn(
              "group relative flex flex-col items-center justify-center gap-1 px-3 py-8 text-center",
              t > 0 && "md:border-l md:border-line",
              t % 2 === 1 && "border-l border-line md:border-l",
              t >= 2 && "border-t border-line md:border-t-0",
              t === 4 && "col-span-2 md:col-span-1",
            )}
          >
            <span className="h-display text-[26px] leading-8 text-ink transition-colors duration-300 group-hover:text-brand">
              <Counter to={s.n} format={s.f} />
            </span>
            <span className="text-[13px] leading-5 text-muted-foreground">{s.l}</span>
          </Reveal>
        ))}
      </div>
      <Rule full marks={[20, 40, 60, 80]} />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Features – auto-rotating tabs (6 s) that swap the screenshot        */
/* ------------------------------------------------------------------ */
const FEATURES: { icon: LucideIcon; title: string; text: string; variant: "wallet" | "terminal" | "keys"; shot: string; alt: string }[] = [
  {
    icon: Vault,
    title: "Fees land in the vault",
    text: `Every ${SITE.ticker} creator fee goes straight into the vault program. Nobody holds a key that opens it alone, the dev included.`,
    variant: "wallet",
    shot: "vault",
    alt: "The fee vault: locked fees and their history",
  },
  {
    icon: Timer,
    title: "Requests wait in public",
    text: "The dev asks for an amount, a reason and a wallet. The request sits in a public queue for 24 hours before anything moves.",
    variant: "terminal",
    shot: "requests",
    alt: "The public queue of withdrawal requests",
  },
  {
    icon: Users,
    title: "Holders hold the keys",
    text: "The 5 biggest holders sign or veto. Three signatures release the request, and one veto closes it.",
    variant: "keys",
    shot: "signers",
    alt: "The five signers and who has signed",
  },
];
const TAB_MS = 6000;

export function Features() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // advance every TAB_MS unless hovered
  useAutoAdvance(active, paused, () => setActive((a) => (a + 1) % FEATURES.length));

  const cur = FEATURES[active];
  return (
    <section id="features">
      <div className="pb-12 pt-16 md:pb-[80px] md:pt-[96px]">
        <SectionHead
          eyebrow="The vault"
          title="Fees you can watch, a dev who has to ask"
          lede={`${SITE.name} puts ${SITE.ticker}'s creator fees in an on-chain vault. The dev can spend them, but only in public and only with the holders' signatures.`}
        />
      </div>
      <Rule marks={[33.333, 66.666]} />
      <div className="grid md:grid-cols-3" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {FEATURES.map((f, i) => (
          <Reveal
            key={f.title}
            as="button"
            kind="clip"
            delay={i * 0.1}
            onClick={() => setActive(i)}
            className={cn(
              "relative bg-white px-6 pb-6 pt-12 text-left transition-colors md:pb-8",
              i > 0 && "border-t border-line md:border-l md:border-t-0",
              active !== i && "bg-background hover:bg-white",
            )}
          >
            <span className="absolute left-0 top-0 h-[2px] w-full overflow-hidden">
              {active === i && (
                <span
                  key={active}
                  className="tab-progress block h-full origin-left bg-ink"
                  style={{ animationDuration: `${TAB_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
                />
              )}
            </span>
            <f.icon className={cn("size-5 stroke-[1.5] transition-colors", active === i ? "text-brand" : "text-ink")} />
            <h3 className="mt-8 text-[22px] leading-[28.6px] tracking-[-.1px] text-ink">{f.title}</h3>
            <p className={cn("mt-3 max-w-[300px] text-[16px] leading-6 transition-colors", active === i ? "text-ink" : "text-soft")}>{f.text}</p>
          </Reveal>
        ))}
      </div>
      <Rule marks={[33.333, 66.666]} />
      <div className="relative overflow-hidden bg-[#0a0a0a] px-4 py-8 md:px-[220px] md:py-5">
        <Fluted tone="dark" ribs={20} />
        <Reveal kind="scale" className="relative">
          <div key={active} className="swap-in">
            <Dashboard dark variant={cur.variant} shot={cur.shot} alt={cur.alt} />
          </div>
        </Reveal>
      </div>
      <Rule full />
    </section>
  );
}

function useAutoAdvance(active: number, paused: boolean, next: () => void) {
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(next, TAB_MS);
    return () => clearTimeout(t);
  }, [active, paused]);
}

/* ------------------------------------------------------------------ */
/* How it works – three staggered steps                                */
/* ------------------------------------------------------------------ */
const STEPS = [
  { title: "Fees flow in", text: `Every trade of ${SITE.ticker} pays a creator fee. The program sends it to the vault, and the balance is public.`, Ill: IllVault, pad: "md:pt-10" },
  { title: "The dev asks", text: "A withdrawal starts as a request: how much, what for and to which wallet. It waits 24 hours where everyone can see it.", Ill: IllWords, pad: "md:pt-[100px]" },
  { title: "Holders sign", text: "Three of the five biggest holders sign and the program releases it. One veto and the request is closed.", Ill: IllScan, pad: "md:pt-[160px]" },
];

export function How() {
  return (
    <section id="how">
      <div className="pb-12 pt-16 md:pb-[80px] md:pt-[96px]">
        <SectionHead
          eyebrow="How it works"
          title="From a trade to a release, in three steps"
          lede="Nothing happens off-chain. The vault, the queue and the signatures are all rules in one program."
        />
      </div>
      <Rule marks={[33.333, 66.666]} />
      <div className="grid md:grid-cols-3">
        {STEPS.map((s, t) => (
          <div key={s.title} className={cn("relative flex flex-col", t > 0 && "border-t border-line md:border-l md:border-t-0")}>
            <div className={cn("relative border-b border-line px-6 pb-6 pt-6", s.pad)}>
              <p className="eyebrow absolute left-6 top-6 flex items-center gap-2">
                <Plus className="size-3 stroke-[2.5]" /> Step {t + 1}
              </p>
              <Reveal kind="up" delay={0.15 + t * 0.12} className="mt-12 md:mt-6">
                <h3 className="text-[22px] leading-[28.6px] tracking-[-.1px] text-ink">{s.title}</h3>
                <p className="mt-3 max-w-[300px] text-[16px] leading-6 text-soft">{s.text}</p>
              </Reveal>
              <span aria-hidden className="cross left-0 top-full hidden md:block" />
              <span aria-hidden className="cross left-full top-full hidden md:block" />
            </div>
            <Reveal delay={0.1 + t * 0.1} className="flex flex-1 items-center justify-center px-6 py-10 md:min-h-[440px]">
              <s.Ill className="h-auto w-full max-w-[330px]" />
            </Reveal>
          </div>
        ))}
      </div>
      <Rule full marks={[33.333, 66.666]} />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Why co-sign – quote card switched by a 5-tab row                   */
/* ------------------------------------------------------------------ */
const WHY: { name: string; icon: LucideIcon; quote: string; who: string; role: string }[] = [
  {
    name: "The rug",
    icon: ShieldAlert,
    quote:
      "On most launches the creator fees go to one wallet: the dev's. Nothing stops that wallet from selling, draining or vanishing the day volume dies. Holders only find out when it's already gone.",
    who: "The problem",
    role: "Fees sit in one person's wallet",
  },
  {
    name: "The vault",
    icon: Landmark,
    quote: `${SITE.name}'s fees never touch the dev's wallet. They go into a program-owned vault, and the program only releases them when its rules are met.`,
    who: "The fix",
    role: "A vault with rules, not a promise",
  },
  {
    name: "The wait",
    icon: Hourglass,
    quote:
      "Every request waits 24 hours in public. That's a full day for holders to read the reason, check the wallet and decide, before a single lamport moves.",
    who: "The time",
    role: "No surprise withdrawals",
  },
  {
    name: "The holders",
    icon: Users,
    quote:
      "The five biggest holders are the signers, and the list follows the chart every hour. The people with the most at stake are the ones who decide.",
    who: "The keys",
    role: "Signers are holders, not friends",
  },
  {
    name: "The receipts",
    icon: Receipt,
    quote:
      "Every request, signature, veto and release is a transaction you can open on Solana Explorer. If it isn't on-chain, it didn't happen.",
    who: "The proof",
    role: "Everything is a transaction",
  },
];

export function Why() {
  const [active, setActive] = useState(0);
  const cur = WHY[active];
  return (
    <section id="why">
      <div className="pb-12 pt-16 md:pb-[80px] md:pt-[96px]">
        <SectionHead
          eyebrow="Why co-sign"
          title="The fees outlive the hype, so the rules have to"
          lede={`Most fee rugs happen quietly, weeks after launch. ${SITE.name} makes every withdrawal loud, slow and up to the holders.`}
        />
      </div>
      <Rule marks={[20, 80]} />
      <div className="grid md:grid-cols-[240px_1fr_240px]">
        <div className="dots hidden opacity-70 md:block" />
        <div className="relative min-h-[400px] overflow-hidden border-line bg-white px-6 py-6 md:border-x">
          <div key={active} className="swap-in flex h-full min-h-[352px] flex-col">
            <p className="max-w-[570px] text-pretty text-[18px] leading-[29px] text-ink">{cur.quote}</p>
            <div className="mt-auto flex items-center gap-3 pt-10">
              <span className="grid size-12 place-items-center rounded-full bg-ink shadow-[0_0_0_1px_#e5e5e5,0_0_0_3px_#fff_inset]">
                <LogoMark className="size-5 text-white" />
              </span>
              <span>
                <span className="block text-[16px] leading-6 text-ink">{cur.who}</span>
                <span className="block text-[16px] leading-6 text-soft">{cur.role}</span>
              </span>
            </div>
          </div>
          <IllWhy className="pointer-events-none absolute -bottom-4 right-2 hidden w-[230px] opacity-90 lg:block" />
        </div>
        <div className="dots hidden opacity-70 md:block" />
      </div>
      <Rule marks={[20, 40, 60, 80]} />
      <div className="grid grid-cols-2 md:grid-cols-5">
        {WHY.map((w, r) => (
          <button
            key={w.name}
            onClick={() => setActive(r)}
            aria-pressed={active === r}
            className={cn(
              "group flex h-[88px] items-center justify-center gap-2.5 transition-colors",
              r > 0 && "border-l border-line",
              r >= 2 && "border-t border-line md:border-t-0",
              r === 2 && "border-l-0 md:border-l",
              r === 4 && "col-span-2 border-l-0 md:col-span-1 md:border-l",
              active === r ? "bg-white text-ink" : "text-[#6b6b6b] hover:text-[#404040]",
            )}
          >
            <w.icon className={cn("size-6 stroke-[1.6]", active === r && "text-brand")} />
            <span className="text-[17px] font-medium tracking-[-.01em]">{w.name}</span>
          </button>
        ))}
      </div>
      <Rule full />
    </section>
  );
}
