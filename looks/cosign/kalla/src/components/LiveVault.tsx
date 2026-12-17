import { useEffect, useState } from "react";
import { cn } from "../lib/cn";
import { LogoMark } from "./primitives";

/*
 * Hero product window. The vault, its requests and signers are demo values (labelled "Demo vault").
 * The Solana slot and the SOL price are live: public RPC every 2 s, CoinGecko every 60 s.
 */
const RPC = "https://solana-rpc.publicnode.com";
const PRICE = "https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd";
const VAULT_SOL = 184.62;

// Signers on the open request (#14): the five biggest holders right now (demo).
const SIGNERS = [
  { w: "7xKq…aY2f", pct: 4.1, signed: true },
  { w: "Hn3d…92Lc", pct: 3.6, signed: true },
  { w: "9pRt…uQ7e", pct: 2.9, signed: true },
  { w: "Bv5m…kD1s", pct: 2.4, signed: false },
  { w: "Ez8w…tN4h", pct: 1.8, signed: false },
];

const REQUESTS = [
  { n: 14, sol: 12, what: "Marketing push", signed: 3, need: 5, state: "open" as const, note: "18 h left" },
  { n: 13, sol: 8.5, what: "Dev, week 2", signed: 5, need: 5, state: "released" as const, note: "Released" },
  { n: 12, sol: 40, what: "Treasury move", signed: 1, need: 5, state: "rejected" as const, note: "Rejected" },
];

// Locked fees per day for the last 14 days (demo), as a step chart.
const DAYS = [6, 19, 33, 41, 58, 71, 80, 97, 110, 124, 139, 151, 168, 184.62];

function useLive() {
  const [slot, setSlot] = useState<number | null>(null);
  const [price, setPrice] = useState<number | null>(null);
  const [ok, setOk] = useState(true);
  useEffect(() => {
    let alive = true;
    const getSlot = async () => {
      try {
        const r = await fetch(RPC, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "getSlot" }),
        });
        const j = await r.json();
        if (alive && typeof j.result === "number") {
          setSlot(j.result);
          setOk(true);
        }
      } catch {
        if (alive) setOk(false);
      }
    };
    const getPrice = async () => {
      try {
        const j = await (await fetch(PRICE)).json();
        if (alive && j?.solana?.usd) setPrice(j.solana.usd);
      } catch {
        /* keep the last price */
      }
    };
    getSlot();
    getPrice();
    const a = setInterval(getSlot, 2000);
    const b = setInterval(getPrice, 60000);
    return () => {
      alive = false;
      clearInterval(a);
      clearInterval(b);
    };
  }, []);
  return { slot, price, ok };
}

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function Chart() {
  const w = 400,
    h = 120,
    max = 200;
  const pts = DAYS.map((v, i) => [(i / (DAYS.length - 1)) * w, h - (v / max) * h * 0.92] as const);
  let d = `M0,${pts[0][1]}`;
  pts.forEach(([x, y], i) => {
    if (i) d += ` H${x.toFixed(1)} V${y.toFixed(1)}`;
  });
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-full w-full">
      <defs>
        <linearGradient id="vault-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7c42fa" stopOpacity=".2" />
          <stop offset="1" stopColor="#7c42fa" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} stroke="#0a0a0a" strokeOpacity=".06" vectorEffect="non-scaling-stroke" />
      ))}
      <path d={`${d} V${h} H0 Z`} fill="url(#vault-fill)" />
      <path d={d} fill="none" stroke="#7c42fa" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Sigs({ signed, need, state }: { signed: number; need: number; state: "open" | "released" | "rejected" }) {
  return (
    <span className="flex gap-[3px]">
      {Array.from({ length: need }, (_, i) => (
        <i
          key={i}
          className={cn(
            "block size-[7px] rounded-full",
            i < signed ? (state === "rejected" ? "bg-[#c9c9c9]" : "bg-brand") : "bg-[#ececec]",
            i < signed && state === "open" && i === signed - 1 && "animate-pulse",
          )}
        />
      ))}
    </span>
  );
}

export function LiveVault() {
  const { slot, price, ok } = useLive();
  return (
    <div className="flex w-full flex-col text-left sm:aspect-[16/10]">
      <div className="flex min-h-0 flex-1">
        {/* rail */}
        <div className="hidden w-[52px] shrink-0 flex-col items-center gap-3 border-r border-[#efefef] py-4 sm:flex">
          <LogoMark className="h-[14px] w-auto text-brand" />
          <div className="mt-3 size-6 rounded-md bg-[#f3edff]" />
          <div className="size-6 rounded-md bg-[#f4f4f4]" />
          <div className="size-6 rounded-md bg-[#f4f4f4]" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-3 p-3.5 sm:gap-4 sm:p-5">
          {/* top bar */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1 text-[12px]">
              <span className="rounded-md bg-[#f3edff] px-2 py-1 font-medium text-accent-foreground">Fee vault</span>
              <span className="hidden px-2 py-1 text-muted-foreground sm:inline">Requests</span>
              <span className="hidden px-2 py-1 text-muted-foreground sm:inline">Signers</span>
              <span className="hidden px-2 py-1 text-muted-foreground md:inline">Log</span>
            </div>
            <span className="rounded-full px-2 py-[3px] font-mono text-[10.5px] text-muted-foreground shadow-[0_0_0_1px_#ececec]">Demo vault</span>
          </div>

          <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-[1.45fr_1fr]">
            {/* balance + chart */}
            <div className="flex min-h-[210px] flex-col rounded-lg border border-[#efefef] p-4">
              <span className="text-[11.5px] text-muted-foreground">Locked creator fees</span>
              <div className="mt-1 flex flex-wrap items-baseline gap-x-2.5">
                <span className="font-display text-[26px] font-semibold leading-8 tracking-[-0.01em] text-ink sm:text-[30px]">
                  {VAULT_SOL.toFixed(2)} <span className="text-[17px]">SOL</span>
                </span>
                <span className="font-mono text-[12px] text-soft">{price ? `≈ ${usd(VAULT_SOL * price)}` : "≈ …"}</span>
              </div>
              <div className="mt-1 flex gap-3 text-[11.5px] text-muted-foreground">
                <span>
                  Released this week <b className="font-medium text-ink">8.5 SOL</b>
                </span>
                <span className="hidden sm:inline">
                  Dev alone <b className="font-medium text-ink">0 SOL</b>
                </span>
              </div>
              <div className="mt-3 min-h-[70px] flex-1">
                <Chart />
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#a3a3a3]">
                <span>14 d ago</span>
                <span>today</span>
              </div>
            </div>

            {/* requests */}
            <div className="flex flex-col rounded-lg border border-[#efefef] p-4">
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] text-muted-foreground">Withdrawal requests</span>
                <span className="font-mono text-[10.5px] text-muted-foreground">3 of 5 to release</span>
              </div>
              <ul className="mt-2 divide-y divide-[#f1f1f1]">
                {REQUESTS.map((r) => (
                  <li key={r.n} className="flex items-center gap-3 py-2.5">
                    <span className="font-mono text-[10.5px] text-[#a3a3a3]">#{r.n}</span>
                    <span className="min-w-0 flex-1">
                      <span className={cn("block truncate text-[13px] font-medium", r.state === "rejected" ? "text-muted-foreground line-through decoration-[#d4d4d4]" : "text-ink")}>
                        {r.sol} SOL
                      </span>
                      <span className="block truncate text-[11px] text-muted-foreground">{r.what}</span>
                    </span>
                    <span className="flex flex-col items-end gap-1">
                      <Sigs signed={r.signed} need={r.need} state={r.state} />
                      <span
                        className={cn(
                          "font-mono text-[10px]",
                          r.state === "open" ? "text-accent-foreground" : r.state === "released" ? "text-ink" : "text-[#a3a3a3]",
                        )}
                      >
                        {r.signed}/{r.need} · {r.note}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto hidden border-t border-[#f1f1f1] pt-3 lg:block">
                <span className="text-[11.5px] text-muted-foreground">Signers on #14 · top 5 holders</span>
                <ul className="mt-2 grid grid-cols-5 gap-1.5">
                  {SIGNERS.map((s) => (
                    <li
                      key={s.w}
                      className={cn(
                        "flex flex-col items-center gap-1 rounded-md py-2",
                        s.signed ? "bg-[#f6f1ff] text-accent-foreground" : "bg-[#f7f7f7] text-[#a3a3a3]",
                      )}
                    >
                      <span className={cn("grid size-5 place-items-center rounded-full", s.signed ? "bg-brand text-white" : "border border-dashed border-[#cfcfcf]")}>
                        {s.signed && <LogoMark className="h-[7px] w-auto" />}
                      </span>
                      <span className="font-mono text-[9.5px] text-ink/70">{s.w.slice(0, 4)}</span>
                      <span className="font-mono text-[9.5px]">{s.pct}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* live strip */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#efefef] bg-[#fcfcfc] px-3.5 py-2 font-mono text-[10.5px] text-muted-foreground sm:px-5">
        <span className="flex items-center gap-1.5">
          <span className="relative flex size-1.5">
            {ok && <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60" />}
            <span className={cn("relative inline-flex size-1.5 rounded-full", ok ? "bg-brand" : "bg-[#c9c9c9]")} />
          </span>
          <span className="text-ink">{ok ? "Live" : "Reconnecting"}</span>
        </span>
        <span>
          Solana slot <b className="font-normal tabular-nums text-ink">{slot ? slot.toLocaleString("en-US") : "…"}</b>
        </span>
        <span>
          SOL <b className="font-normal tabular-nums text-ink">{price ? `$${price.toFixed(2)}` : "…"}</b>
        </span>
        <span className="ml-auto hidden sm:inline">Vault program · checks every signature on-chain</span>
      </div>
    </div>
  );
}
