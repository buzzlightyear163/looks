import { useEffect, useState } from "react";
import { Ban, BadgeCheck, Clock3, FileCodeCorner, FingerprintPattern, Lock, Pause, ShieldCheck } from "lucide-react";
import { cn } from "../lib/cn";
import { useInView } from "../lib/inview";
import { SITE } from "../data/site";

/** Shared “illustration card” look used by the security + session widgets. */
export const card = "bg-illustration ring-border-illustration rounded-2xl border border-transparent shadow ring-1 shadow-black/6.5";

const FP =
  "M44.02 55.35C43.19 54.76 42.69 54.03 42.51 53.14C42.33 52.26 42.6 51.34 43.31 50.4C50.63 40.36 59.81 32.57 70.85 27.02C81.89 21.47 93.67 18.7 106.18 18.7C118.69 18.7 130.5 21.38 141.59 26.76C152.69 32.13 161.96 39.89 169.4 50.04C170.22 51.1 170.49 52.05 170.2 52.88C169.9 53.7 169.4 54.41 168.69 55C167.98 55.59 167.15 55.86 166.21 55.8C165.26 55.74 164.44 55.24 163.73 54.29C157.24 45.08 148.88 38.03 138.68 33.13C128.47 28.24 117.63 25.79 106.18 25.78C94.73 25.78 83.98 28.23 73.95 33.13C63.91 38.04 55.59 45.09 48.98 54.29C48.27 55.35 47.44 55.94 46.5 56.06C45.56 56.18 44.73 55.94 44.02 55.35ZM126.19 142.66C113.91 139.59 103.88 133.48 96.08 124.33C88.29 115.17 84.4 103.99 84.4 90.77C84.4 84.87 86.52 79.91 90.77 75.9C95.02 71.88 100.16 69.88 106.18 69.88C112.2 69.88 117.33 71.88 121.58 75.9C125.83 79.91 127.96 84.87 127.96 90.77C127.96 94.67 129.43 97.94 132.38 100.6C135.34 103.26 138.82 104.59 142.83 104.58C146.85 104.58 150.27 103.26 153.1 100.6C155.94 97.95 157.35 94.67 157.35 90.77C157.35 77.08 152.34 65.57 142.3 56.24C132.27 46.91 120.28 42.25 106.35 42.25C92.42 42.25 80.44 46.91 70.41 56.24C60.37 65.57 55.35 77.02 55.35 90.59C55.35 93.43 55.62 96.97 56.15 101.22C56.69 105.47 57.96 110.43 59.96 116.09C60.31 117.16 60.28 118.1 59.87 118.93C59.46 119.75 58.78 120.34 57.83 120.7C56.89 121.05 55.98 121.02 55.09 120.61C54.21 120.2 53.59 119.52 53.23 118.57C51.46 113.97 50.19 109.39 49.43 104.85C48.66 100.31 48.28 95.62 48.27 90.77C48.27 75.07 53.97 61.91 65.36 51.28C76.76 40.66 90.36 35.34 106.18 35.34C122.11 35.34 135.81 40.66 147.26 51.28C158.71 61.91 164.44 75.07 164.44 90.77C164.44 96.67 162.34 101.6 158.16 105.55C153.97 109.51 148.86 111.48 142.83 111.49C136.81 111.49 131.65 109.51 127.34 105.56C123.03 101.61 120.88 96.68 120.88 90.77C120.88 86.88 119.43 83.6 116.54 80.94C113.65 78.28 110.2 76.95 106.18 76.96C102.16 76.96 98.71 78.29 95.81 80.95C92.92 83.6 91.47 86.88 91.48 90.77C91.48 102.22 94.87 111.78 101.67 119.46C108.46 127.13 117.22 132.5 127.96 135.57C129.02 135.93 129.73 136.52 130.08 137.34C130.44 138.17 130.5 139.06 130.26 140C130.02 140.83 129.55 141.53 128.84 142.12C128.13 142.72 127.25 142.89 126.19 142.66ZM67.04 18.34C66.1 18.93 65.15 19.08 64.21 18.79C63.26 18.5 62.56 17.88 62.08 16.93C61.61 15.98 61.49 15.13 61.73 14.36C61.97 13.6 62.56 12.92 63.5 12.32C70.11 8.78 77.02 6.07 84.22 4.18C91.42 2.29 98.74 1.34 106.18 1.34C113.73 1.34 121.11 2.26 128.31 4.09C135.51 5.92 142.48 8.55 149.21 11.97C150.27 12.56 150.89 13.27 151.07 14.09C151.25 14.92 151.16 15.75 150.8 16.57C150.45 17.4 149.86 18.05 149.03 18.52C148.21 18.99 147.2 18.93 146.02 18.34C139.76 15.16 133.3 12.71 126.63 11C119.95 9.29 113.14 8.43 106.18 8.43C99.33 8.43 92.6 9.23 85.99 10.82C79.38 12.42 73.06 14.92 67.04 18.34ZM87.94 140.18C80.97 132.86 75.63 125.39 71.92 117.78C68.2 110.17 66.34 101.16 66.33 90.77C66.33 80.03 70.23 70.97 78.02 63.59C85.81 56.2 95.2 52.52 106.18 52.52C117.16 52.52 126.6 56.21 134.51 63.59C142.42 70.97 146.38 80.03 146.38 90.77C146.38 91.83 146.05 92.69 145.41 93.34C144.76 93.99 143.9 94.32 142.83 94.31C141.89 94.31 141.06 93.99 140.35 93.34C139.65 92.7 139.29 91.84 139.29 90.77C139.29 81.92 136.01 74.51 129.46 68.55C122.91 62.59 115.14 59.61 106.18 59.6C97.2 59.6 89.5 62.59 83.07 68.55C76.64 74.51 73.42 81.92 73.42 90.77C73.42 100.33 75.07 108.45 78.38 115.12C81.68 121.8 86.52 128.49 92.9 135.22C93.6 135.93 93.96 136.75 93.96 137.7C93.96 138.64 93.6 139.47 92.9 140.18C92.19 140.88 91.36 141.24 90.42 141.24C89.47 141.24 88.65 140.88 87.94 140.18ZM141.42 128.13C130.91 128.13 121.79 124.59 114.05 117.51C106.32 110.43 102.45 101.51 102.46 90.77C102.46 89.83 102.78 89 103.44 88.29C104.09 87.58 104.94 87.23 106 87.23C107.06 87.23 107.92 87.58 108.57 88.29C109.22 89 109.55 89.83 109.54 90.77C109.54 99.62 112.73 106.89 119.1 112.55C125.48 118.22 132.92 121.05 141.42 121.05C142.12 121.05 143.13 120.99 144.43 120.88C145.73 120.76 147.08 120.58 148.5 120.34C149.56 120.11 150.48 120.26 151.25 120.79C152.02 121.32 152.52 122.12 152.75 123.18C152.99 124.12 152.81 124.95 152.22 125.66C151.63 126.36 150.86 126.84 149.92 127.07C147.79 127.66 145.93 127.99 144.34 128.05C142.75 128.11 141.78 128.14 141.42 128.13Z";

function Corners() {
  const c = "animate-breathing absolute block size-2 border-foreground";
  return (
    <>
      <span className={cn(c, "-top-px -left-px rounded-tl border-t border-l")} />
      <span className={cn(c, "-top-px -right-px rounded-tr border-t border-r")} />
      <span className={cn(c, "-bottom-px -left-px rounded-bl border-b border-l")} />
      <span className={cn(c, "-right-px -bottom-px rounded-br border-r border-b")} />
    </>
  );
}

function Fingerprint() {
  return (
    <div aria-hidden className="relative aspect-3/4 w-16 rounded bg-radial from-white/5 to-transparent">
      <Corners />
      <svg aria-hidden="true" className="absolute inset-0 m-auto" viewBox="0 0 212 143" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path className="text-[#c4c4c4]" d={FP} fill="currentColor" />
        <g clipPath="url(#fp-clip)">
          <path d={FP} fill="url(#fp-grad)" />
        </g>
        <path className="text-brand" d="M3 72H209" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        <defs>
          <linearGradient id="fp-grad" x1="106.385" y1="1.34375" x2="106" y2="72" gradientUnits="userSpaceOnUse">
            <stop stopColor="white" stopOpacity="0" />
            <stop className="text-brand" offset="1" stopColor="currentColor" />
          </linearGradient>
          <clipPath id="fp-clip">
            <rect width="129" height="72" fill="white" transform="translate(41)" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

/** Security 1 – the dev key alone is refused. */
export function KeyLocal() {
  return (
    <div aria-hidden className="relative flex flex-col items-center gap-4">
      <div className="scale-[1.6]">
        <Fingerprint />
      </div>
      <div className={cn(card, "mt-6 flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-muted-foreground")}>
        <FingerprintPattern className="size-3.5 text-brand" /> dev key alone · release refused
      </div>
    </div>
  );
}

/** Security 2 – the 24 hour wait fills hour by hour and loops. */
export function LeafGrid() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const [n, setN] = useState(14);
  useEffect(() => {
    if (!seen) return;
    const t = setInterval(() => setN((v) => (v >= 24 ? 14 : v + 1)), 1400);
    return () => clearInterval(t);
  }, [seen]);
  return (
    <div ref={ref} aria-hidden className={cn(card, "w-[290px] space-y-3 p-4")}>
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Request #14 · public wait</span>
        <span className="tabular-nums text-foreground">{n} / 24 h</span>
      </div>
      <div className="grid grid-cols-12 gap-[3px]">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className={cn("aspect-square rounded-[2px] transition-colors duration-500", i < n ? "bg-[#d4d4d4]" : i === n ? "bg-brand iso-blink" : "bg-foreground/[.06]")}
          />
        ))}
      </div>
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Lock className="size-3" /> {n < 24 ? `release opens in ${24 - n} h` : "release open"}
      </div>
    </div>
  );
}

/** Security 3 – signed message with an incrementing nonce. */
export function NonceCard() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const [n, setN] = useState(41);
  useEffect(() => {
    if (!seen) return;
    const t = setInterval(() => setN((v) => v + 1), 2200);
    return () => clearInterval(t);
  }, [seen]);
  const parts = ["program_id", "vault", "request", "amount", "nonce"];
  return (
    <div ref={ref} aria-hidden className={cn(card, "w-[300px] p-4")}>
      <div className="text-xs text-muted-foreground">Signed message · ctx “{SITE.name.toLowerCase()}:v1”</div>
      <div className="mt-3 flex flex-wrap items-center gap-1 font-mono text-[11px]">
        {parts.map((p, i) => (
          <span key={p} className="flex items-center gap-1">
            <span
              className={cn(
                "rounded-md px-1.5 py-1 ring-1",
                p === "nonce" ? "bg-accent text-accent-foreground ring-[#d9c9ff]" : "bg-foreground/[.04] text-foreground ring-foreground/10",
              )}
            >
              {p === "nonce" ? (
                <span key={n} className="swap-in inline-block">
                  nonce {n}
                </span>
              ) : (
                p
              )}
            </span>
            {i < parts.length - 1 && <span className="text-muted-foreground">‖</span>}
          </span>
        ))}
      </div>
      <div className="mt-4 space-y-1.5 border-t border-dashed pt-3 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">signature with nonce {n - 1}</span>
          <span className="text-foreground">rejected</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">signature with nonce {n}</span>
          <span className="text-brand">accepted</span>
        </div>
      </div>
    </div>
  );
}

/** Security 4 – release waits on signatures, the veto is always on. */
export function PauseBars() {
  return (
    <div aria-hidden className="w-[290px] space-y-2">
      {[
        { label: "Release", state: "Needs 3 of 5", bars: "paused" },
        { label: "Veto", state: "Always on", bars: "on" },
      ].map((r) => (
        <div key={r.label} className={cn(card, "space-y-2.5 p-4", r.bars === "paused" && "opacity-70")}>
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              {r.bars === "paused" && <Pause className="size-3" />}
              {r.label}
            </span>
            <span className={r.bars === "on" ? "text-brand" : "text-foreground"}>{r.state}</span>
          </div>
          <div className="flex justify-between gap-px mask-x-from-70%">
            {Array.from({ length: 40 }).map((_, i) => (
              <div key={i} className={cn("h-6 w-0.5", r.bars === "on" ? "bg-brand" : i > 22 ? "bg-[#d4d4d4]" : "bg-foreground/70")} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Security 5 – spend cap, hover changes the split. */
export function FeeCard() {
  return (
    <div
      aria-hidden
      className="group relative w-[300px] mask-b-from-70% px-3 pt-5 before:absolute before:inset-x-6 before:top-2.5 before:bottom-0 before:rounded-2xl before:bg-card/75 before:ring-1 before:ring-border-illustration"
    >
      <div className={cn(card, "relative z-10 p-5 shadow-xl")}>
        <div className="font-medium text-foreground">
          <span className="bg-accent px-0.5 text-accent-foreground">Spend cap</span> per request
        </div>
        <div className="mt-0.5 text-sm text-muted-foreground">MAX_REQUEST_BPS = 1000, hard-coded</div>
        <div className="relative my-4 flex before:absolute before:inset-0 before:rounded-md before:border before:border-foreground/6.5">
          <div className="h-5 w-1/2 rounded-l-md bg-[#b79bfb]" />
          <div className="h-5 w-1/4 bg-brand transition-[width] duration-500 group-hover:w-[12%]" />
          <div className="h-5 w-1/4 rounded-r-md border bg-[linear-gradient(-45deg,var(--color-border-illustration)_25%,transparent_25%,transparent_50%,var(--color-border-illustration)_50%,var(--color-border-illustration)_75%,transparent_75%,transparent)] bg-size-[5px_5px] transition-[width] duration-500 group-hover:w-[38%]" />
        </div>
        <div className="flex gap-1 border-b border-dashed pb-3">
          <div className="w-3/4">
            <div className="text-xl font-medium text-foreground">12 SOL</div>
            <div className="text-sm text-muted-foreground">asked on #14</div>
          </div>
          <div className="w-1/4">
            <div className="text-xl font-medium text-foreground">10 %</div>
            <div className="text-sm text-muted-foreground">ceiling</div>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 text-sm">
          <Ban className="size-3.5 text-muted-foreground" /> Nobody can raise it
        </div>
      </div>
    </div>
  );
}

/** Security 6 – open source build badge. */
export function VerifiedCard() {
  return (
    <div
      aria-hidden
      className="relative mx-auto w-fit before:absolute before:inset-x-2 before:top-2 before:-bottom-2 before:rounded-xl before:border before:border-foreground/5 before:bg-background before:opacity-50 before:shadow"
    >
      <div className="border-border-illustration bg-illustration relative w-[270px] overflow-hidden rounded-xl border shadow-md shadow-black/6.5">
        <div className="grid grid-cols-[1fr_auto] gap-6 p-3">
          <div className="text-left text-sm">
            <div className="text-foreground">{SITE.name.toLowerCase()}.so</div>
            <div className="font-mono text-[11px] text-muted-foreground">fa64ca04…ed65c1</div>
          </div>
          <div className="grid size-9 place-items-center rounded-md border">
            <FileCodeCorner className="size-4" />
          </div>
        </div>
        <div className="flex items-center gap-1.5 border-t border-foreground/5 bg-linear-to-br from-[#9563ff] to-[#5e25e4] p-2 text-sm">
          <ShieldCheck className="size-4 text-white drop-shadow-sm" />
          <span className="text-white">Upgrade key burned</span>
        </div>
      </div>
    </div>
  );
}

/** Spend rules – a withdrawal request with animated bars + floating toast. */
export function SessionCard() {
  const [ref, seen] = useInView<HTMLDivElement>("0px 0px -15% 0px");
  return (
    <div ref={ref} aria-hidden className="relative w-full max-w-[420px]">
      <div className="absolute inset-x-6 -top-3 bottom-6 rounded-2xl bg-card/75 ring-1 ring-border-illustration" />
      <div className={cn(card, "relative p-5 shadow-xl")}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-ink text-white">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="8" cy="15" r="4" />
                <path d="M11 12l8-8M16 7l2 2M14 9l2 2" />
              </svg>
            </span>
            <div>
              <div className="text-sm font-medium text-foreground">Withdrawal request #14</div>
              <div className="font-mono text-[11px] text-muted-foreground">to 7kQ2…9fVd · marketing</div>
            </div>
          </div>
          <span className="flex items-center gap-1 rounded-md bg-accent px-2 py-0.5 text-[11px] text-accent-foreground">
            <BadgeCheck className="size-3" /> asked by the dev
          </span>
        </div>
        <div className="mt-5 text-[11px] uppercase tracking-[.1px] text-muted-foreground">Signed by</div>
        <div className="mt-2 flex gap-1.5">
          {["7xKq…aY2f", "Hn3d…92Lc", "9pRt…uQ7e"].map((r, i) => (
            <span
              key={r}
              style={{ transitionDelay: `${0.2 + i * 0.1}s` }}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-foreground ring-1 ring-foreground/10 transition-[opacity,transform] duration-500",
                seen ? "opacity-100" : "translate-y-1.5 opacity-0",
              )}
            >
              <span className="size-1.5 rounded-full bg-brand" />
              {r}
            </span>
          ))}
        </div>
        <div className="mt-5 space-y-3.5">
          {[
            { k: "Amount", v: "12 / 18.4 SOL cap", w: "65%" },
            { k: "Signatures", v: "3 / 5", w: "60%" },
            { k: "Public wait", v: "18 / 24 h", w: "75%" },
          ].map((r, i) => (
            <div key={r.k}>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{r.k}</span>
                <span className="tabular-nums text-foreground">{r.v}</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-foreground/[.07]">
                <div
                  className="h-full rounded-full bg-linear-to-r from-ink to-brand transition-[width] duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)]"
                  style={{ width: seen ? r.w : 0, transitionDelay: `${0.35 + i * 0.12}s` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2 border-t border-dashed pt-4 text-xs">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock3 className="size-3.5" /> releases in 6 h
          </div>
          <div className="flex items-center justify-end gap-1.5 text-foreground">
            <Ban className="size-3.5 text-brand" /> dev alone can't release
          </div>
        </div>
      </div>
      <div
        style={{ transitionDelay: "0.9s" }}
        className={cn(
          card,
          "transition-[opacity,transform] duration-700",
          seen ? "opacity-100" : "translate-x-4 translate-y-2.5 opacity-0",
          "absolute -bottom-8 -right-3 flex items-center gap-2.5 px-3 py-2 text-xs md:-right-10",
        )}
      >
        <span className="grid size-6 place-items-center rounded-full bg-accent text-accent-foreground">↺</span>
        <span>
          <span className="block text-foreground">Holder 9pRt…uQ7e signed</span>
          <span className="block text-muted-foreground">3 of 5 · on-chain</span>
        </span>
      </div>
    </div>
  );
}
