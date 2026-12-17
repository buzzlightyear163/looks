import { createElement, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { useInView, useInViewClass } from "../lib/inview";
import { SITE } from "../data/site";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Dotted page background + bordered center frame (max 1200px). */
export function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="dots min-h-screen overflow-x-clip">
      <div className="frame relative mx-3 border-x border-line bg-background md:mx-[88px]">
        <div className="relative mx-auto max-w-[1200px] border-line md:border-x">{children}</div>
      </div>
    </div>
  );
}

export function Cross({ className, style }: { className?: string; style?: CSSProperties }) {
  return <span aria-hidden className={cn("cross", className)} style={style} />;
}

/** Horizontal grid rule that draws in, with "+" crosses at the given % marks. */
export function Rule({ className, marks = [], full = false }: { className?: string; marks?: number[]; full?: boolean }) {
  const ref = useInViewClass<HTMLDivElement>();
  return (
    <div ref={ref} aria-hidden className={cn("rule relative z-20 h-px w-full", className)}>
      <span className={cn("rule-line absolute inset-y-0 bg-line", full ? "rule-full" : "inset-x-0")} />
      <Cross className="left-0 top-0" />
      <Cross className="left-full top-0" />
      {full && <Cross className="cross-out-l top-0 hidden md:block" />}
      {full && <Cross className="cross-out-r top-0 hidden md:block" />}
      {marks.map((m) => (
        <Cross key={m} className="top-0 hidden md:block" style={{ left: `${m}%` }} />
      ))}
    </div>
  );
}

type RevealProps = {
  as?: string;
  kind?: "up" | "left" | "right" | "scale" | "clip";
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  [key: string]: unknown;
};

/** Reveal-on-scroll wrapper (.rv + .rv-kind → .in). */
export function Reveal({ as = "div", kind = "up", delay = 0, className, style, children, ...rest }: RevealProps) {
  const [ref, seen] = useInView<HTMLElement>();
  return createElement(
    as,
    { ref, className: cn("rv", `rv-${kind}`, seen && "in", className), style: { ...style, "--d": `${delay}s` } as Vars, ...rest },
    children,
  );
}

/** Headline that animates word by word. */
export function Words({ text, className, as = "h2", delay = 0 }: { text: string; className?: string; as?: string; delay?: number }) {
  const ref = useInViewClass<HTMLElement>();
  const words = text.split(" ");
  const nodes = words
    .map((w, i) => (
      <span key={i} aria-hidden className="word" style={{ "--i": i } as Vars}>
        <span>{w}</span>
      </span>
    ))
    .flatMap((n, i) => (i < words.length - 1 ? [n, " "] : [n]));
  return createElement(as, { ref, className: cn("words", className), "aria-label": text, style: { "--d": `${delay}s` } as Vars }, nodes);
}

export function SectionHead({ eyebrow, title, lede, className }: { eyebrow: string; title: string; lede?: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto flex max-w-[640px] flex-col items-center px-6 text-center", className)}>
      <Reveal kind="up">
        <p className="eyebrow">// {eyebrow}</p>
      </Reveal>
      <Words text={title} delay={0.05} className="h-display mt-5 text-balance text-[32px] leading-[1.15] text-ink md:text-[40px]" />
      {lede && (
        <Reveal kind="up" delay={0.25}>
          <p className="mt-4 text-pretty text-[16px] leading-6 text-soft">{lede}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Brand mark (four ellipses). Byt vid rebrand. */
/** Cosign mark: a double tick, two signatures on one withdrawal. */
export function LogoMark({ className, fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 58 36" className={className} aria-hidden>
      <g fill="none" stroke={fill} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 19.5 L14.5 29.5 L34.5 6.5" />
        <path d="M27 27 L29.5 29.5 L52.5 6.5" />
      </g>
    </svg>
  );
}

/** Mark + wordmark. 123×18 like the reference logo file. */
export function Logo({ className, tone = "black" }: { className?: string; tone?: "black" | "white" }) {
  return (
    <span
      role="img"
      aria-label={SITE.name}
      className={cn("block h-[18px] w-fit overflow-visible whitespace-nowrap", tone === "white" ? "text-[#f6f4ff]" : "text-[#000004]", className)}
    >
      <span className="flex h-full items-end gap-[5.5px]">
        <LogoMark className="h-full w-auto shrink-0" />
        <span className="font-display text-[22.6px] font-semibold leading-[17px] tracking-[-0.015em]">{SITE.name}</span>
      </span>
    </span>
  );
}

/** Animated fluted-glass ribs. */
export function Fluted({ tone = "violet", ribs = 22, className }: { tone?: "violet" | "dark" | "cta" | "foot"; ribs?: number; className?: string }) {
  const ref = useInViewClass<HTMLDivElement>();
  return (
    <div ref={ref} data-live aria-hidden className={cn("fluted absolute inset-0", `fluted-${tone}`, className)} style={{ "--n": ribs } as Vars}>
      {Array.from({ length: ribs }, (_, i) => (
        <span key={i} style={{ "--i": i } as Vars} />
      ))}
    </div>
  );
}

const sk = "rounded-[3px] bg-[#efefef]";

/** Neutral app skeleton used in place of product screenshots. */
export function DashboardSkeleton({ variant }: { variant: "wallet" | "terminal" | "keys" }) {
  const active = variant === "wallet" ? 0 : variant === "keys" ? 2 : 4;
  return (
    <div className="flex aspect-[16/10] w-full text-[0px]">
      <div className="hidden w-[52px] shrink-0 flex-col items-center gap-3 border-r border-[#efefef] py-4 sm:flex">
        <LogoMark className="size-5 text-brand" />
        <div className="mt-3 size-6 rounded-md bg-[#f3edff]" />
        <div className="size-6 rounded-md bg-[#f4f4f4]" />
        <div className="size-6 rounded-md bg-[#f4f4f4]" />
      </div>
      <div className="hidden w-[22%] shrink-0 flex-col gap-2.5 border-r border-[#efefef] p-4 md:flex">
        <div className={cn(sk, "h-7 w-full bg-[#f6f6f6]")} />
        <div className={cn(sk, "mt-3 h-2 w-1/3")} />
        {Array.from({ length: 7 }).map((_, n) => (
          <div key={n} className={cn("flex items-center gap-2 rounded-md px-2 py-1.5", n === active && "bg-[#f6f6f6]")}>
            <div className="size-3 rounded-[3px] bg-[#e9e9e9]" />
            <div className={cn(sk, "h-2")} style={{ width: `${40 + ((n * 17) % 35)}%` }} />
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {[56, 44, 64, 40].map((w, i) => (
              <div key={i} className={cn(sk, "h-6", i === 0 && "bg-[#f3edff]")} style={{ width: w }} />
            ))}
          </div>
          <div className="flex gap-2">
            <div className="size-6 rounded-full bg-[#f1f1f1]" />
            <div className="size-6 rounded-full bg-[#f1f1f1]" />
          </div>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-3">
          <div className="col-span-3 flex flex-col rounded-lg border border-[#efefef] p-4 lg:col-span-2">
            <div className={cn(sk, "h-2 w-20")} />
            <div className={cn(sk, "mt-2 h-5 w-36 bg-[#e8e8e8]")} />
            <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="mt-auto h-[46%] w-full">
              <defs>
                <linearGradient id={`a-${variant}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#7c42fa" stopOpacity=".18" />
                  <stop offset="1" stopColor="#7c42fa" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0,92 C40,88 60,70 100,74 C140,78 160,52 200,56 C240,60 260,30 300,36 C340,42 360,18 400,14 L400,120 L0,120 Z" fill={`url(#a-${variant})`} />
              <path
                d="M0,92 C40,88 60,70 100,74 C140,78 160,52 200,56 C240,60 260,30 300,36 C340,42 360,18 400,14"
                fill="none"
                stroke="#7c42fa"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
          <div className="hidden flex-col gap-2 rounded-lg border border-[#efefef] p-4 lg:flex">
            <div className={cn(sk, "h-2 w-16")} />
            {Array.from({ length: 5 }).map((_, t) => (
              <div key={t} className="flex items-center gap-2 py-1">
                <div className={cn("size-5 rounded-full", t === 1 ? "bg-[#e9dfff]" : "bg-[#f1f1f1]")} />
                <div className={cn(sk, "h-2 flex-1")} />
                <div className={cn(sk, "h-2 w-8")} />
              </div>
            ))}
          </div>
          <div className="col-span-3 flex flex-col gap-2 rounded-lg border border-[#efefef] p-4">
            {Array.from({ length: 3 }).map((_, t) => (
              <div key={t} className="flex items-center gap-3">
                <div className="size-4 rounded-[4px] bg-[#f1f1f1]" />
                <div className={cn(sk, "h-2 w-1/4")} />
                <div className={cn(sk, "h-2 w-1/6")} />
                <div className={cn(sk, "ml-auto h-2 w-12", t === 0 && "bg-[#e9dfff]")} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Product screenshot frame. Lägg egna skärmdumpar i public/shots/<name>.webp
 * (1440×900, plus valfri <name>@2x.webp) så visas de automatiskt – annars visas skelettet.
 */
export function Shot({ name, alt, eager }: { name: string; alt: string; eager?: boolean }) {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    let alive = true;
    const img = new Image();
    img.onload = () => alive && setOk(true);
    img.onerror = () => alive && setOk(false);
    img.src = `${import.meta.env.BASE_URL}shots/${name}.webp`;
    return () => {
      alive = false;
    };
  }, [name]);
  if (!ok) return null;
  return (
    <img
      src={`${import.meta.env.BASE_URL}shots/${name}.webp`}
      width={1440}
      height={900}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="block aspect-[16/10] h-auto w-full"
    />
  );
}

export function Dashboard({
  variant = "wallet",
  className,
  dark = false,
  shot,
  alt = `${SITE.name} app`,
  eager,
}: {
  variant?: "wallet" | "terminal" | "keys";
  className?: string;
  dark?: boolean;
  shot?: string;
  alt?: string;
  eager?: boolean;
}) {
  return (
    <div
      data-slot="dashboard"
      className={cn(
        "rounded-[22px] p-2.5 md:p-3",
        dark ? "bg-[#3a3a3a] shadow-[0_0_0_1px_#4a4a4a]" : "bg-[#f4f4f4] shadow-[0_0_0_1px_#ececec]",
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-[14px] border border-[#e6e6e6] bg-white">
        <DashboardSkeleton variant={variant} />
        {shot && (
          <div className="absolute inset-0 bg-white empty:hidden">
            <Shot name={shot} alt={alt} eager={eager} />
          </div>
        )}
      </div>
    </div>
  );
}

/** Count-up number, eased (1 - (1-t)^4) over 1.4s when visible. */
export function Counter({ to, format }: { to: number; format: (n: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setVal(0);
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 1400);
        setVal(Math.round(to * (1 - (1 - t) ** 4)));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref} className="tabular-nums">
      {format(val)}
    </span>
  );
}
