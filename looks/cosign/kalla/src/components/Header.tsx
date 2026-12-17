import { useEffect, useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "../lib/cn";
import { HEADER_OFFSET, NAV, SITE } from "../data/site";
import { Logo } from "./primitives";

/** Smooth-scroll to a section id, offset for the sticky header. */
export function scrollToId(id: string, e?: MouseEvent) {
  const el = document.getElementById(id);
  if (!el) return;
  e?.preventDefault();
  const target = () => el.getBoundingClientRect().top + window.scrollY - (id === "top" ? 0 : HEADER_OFFSET);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: target(), behavior: reduced ? "auto" : "smooth" });
  const fix = () => {
    if (Math.abs(window.scrollY - target()) > 2) window.scrollTo({ top: target(), behavior: "auto" });
  };
  if ("onscrollend" in window) window.addEventListener("scrollend", fix, { once: true });
  else setTimeout(fix, 900);
  history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
}

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const update = () => {
      let cur: string | null = null;
      for (const item of NAV) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top - HEADER_OFFSET - 8 <= 0) cur = item.id;
      }
      setActive(cur);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return active;
}

function useHashOnLoad() {
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const t = setTimeout(() => scrollToId(id), 120);
    return () => clearTimeout(t);
  }, []);
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  useHashOnLoad();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled || open ? "border-line bg-background/90 backdrop-blur-md" : "border-transparent bg-background",
      )}
    >
      <div className="flex h-[62px] items-center justify-between gap-4 px-5 md:px-6">
        <a href="#top" onClick={(e) => scrollToId("top", e)} aria-label={`${SITE.name} home`}>
          <Logo />
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-[18px] xl:flex">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => scrollToId(item.id, e)}
              aria-current={active === item.id ? "location" : undefined}
              className={cn("relative whitespace-nowrap text-[14px] leading-[21px] transition-colors hover:text-ink", active === item.id ? "text-ink" : "text-soft")}
            >
              {item.label}
              <span
                className={cn(
                  "absolute -bottom-[21px] left-0 h-[2px] w-full origin-left bg-brand transition-transform duration-300",
                  active === item.id ? "scale-x-100" : "scale-x-0",
                )}
              />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={SITE.xUrl} target="_blank" rel="noreferrer" aria-label={`${SITE.name} on X`} title={`${SITE.name} on X`} className="btn btn-light btn-sm w-9 px-0">
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a href={SITE.buyUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm hidden sm:inline-flex">
            Buy {SITE.ticker}
          </a>
          <button className="grid size-9 place-items-center rounded-md xl:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Sections" className="max-h-[calc(100dvh-62px)] overflow-y-auto border-t border-line px-5 pb-5 xl:hidden">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                setOpen(false);
                scrollToId(item.id, e);
              }}
              className={cn("flex items-center justify-between border-b border-line py-3.5 text-[15px]", active === item.id ? "text-brand" : "text-ink")}
            >
              {item.label}
              {active === item.id && <span className="size-1.5 rounded-full bg-brand" />}
            </a>
          ))}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <a href={SITE.docsUrl} className="btn btn-light">
              User guide
            </a>
            <a href={SITE.buyUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              Buy {SITE.ticker}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
