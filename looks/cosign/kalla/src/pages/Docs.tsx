import { Fragment, useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../lib/cn";
import { SITE } from "../data/site";
import { DOCS, DOC_GROUPS, type DocPage } from "../data/docs";
import { Frame, Logo } from "../components/primitives";
import "../styles/docs.css";

/* ---------------- tiny markdown renderer ---------------- */
const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[*`]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function DocLink({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith("/docs/") || href === "/")
    return <Link to={href}>{children}</Link>;
  const ext = /^https?:/.test(href);
  return (
    <a href={href} {...(ext ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  );
}

function inline(text: string, key = 0): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*(.+?)\*\*|\*(.+?)\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${i++}`;
    if (m[2] !== undefined) out.push(<strong key={k}>{inline(m[2], i)}</strong>);
    else if (m[3] !== undefined) out.push(<em key={k}>{inline(m[3], i)}</em>);
    else if (m[4] !== undefined) out.push(<code key={k}>{m[4]}</code>);
    else
      out.push(
        <DocLink key={k} href={m[6]}>
          {inline(m[5], i)}
        </DocLink>,
      );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const cells = (row: string) =>
  row
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim());

function Markdown({ src }: { src: string }) {
  const blocks = src.split(/\n{2,}/);
  const nodes: ReactNode[] = [];
  blocks.forEach((raw, bi) => {
    const b = raw.trim();
    if (!b) return;
    const lines = b.split("\n");
    if (b.startsWith("### ")) nodes.push(<h3 key={bi} id={slugify(b.slice(4))}>{inline(b.slice(4))}</h3>);
    else if (b.startsWith("## ")) nodes.push(<h2 key={bi} id={slugify(b.slice(3))}>{inline(b.slice(3))}</h2>);
    else if (b.startsWith("> [")) {
      const m = b.match(/^> \[(hint-\w+)\] ([\s\S]*)$/);
      nodes.push(
        <div key={bi} className={cn("hint", m?.[1])}>
          <p>{inline(m?.[2] ?? b)}</p>
        </div>,
      );
    } else if (b.startsWith("```")) nodes.push(<pre key={bi}><code>{b.replace(/^```\w*\n?|```$/g, "")}</code></pre>);
    else if (lines.every((l) => l.startsWith("|"))) {
      const [head, ...rows] = lines.map(cells);
      nodes.push(
        <table key={bi}>
          <thead>
            <tr>{head.map((c, i) => <th key={i}>{inline(c)}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri}>{r.map((c, i) => <td key={i}>{inline(c)}</td>)}</tr>
            ))}
          </tbody>
        </table>,
      );
    } else if (lines.every((l) => l.startsWith("- "))) nodes.push(<ul key={bi}>{lines.map((l, i) => <li key={i}>{inline(l.slice(2))}</li>)}</ul>);
    else if (lines.every((l) => /^\d+\. /.test(l))) nodes.push(<ol key={bi}>{lines.map((l, i) => <li key={i}>{inline(l.replace(/^\d+\. /, ""))}</li>)}</ol>);
    else nodes.push(<p key={bi}>{inline(lines.join(" "))}</p>);
  });
  return <>{nodes}</>;
}

/* ---------------- layout ---------------- */
const href = (d: DocPage) => (d.slug ? `/docs/${d.slug}/` : "/docs/");

function DocsNav({ current }: { current: DocPage }) {
  return (
    <nav aria-label="Documentation" className="flex flex-col gap-6 text-[14px]">
      {DOC_GROUPS.map((g) => (
        <div key={g || "root"}>
          {g && <p className="eyebrow mb-2 text-muted-foreground">{g}</p>}
          <ul className="flex flex-col">
            {DOCS.filter((d) => d.group === g).map((d) => {
              const active = d.slug === current.slug;
              return (
                <li key={d.slug}>
                  <Link
                    to={href(d)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "-ml-px block border-l py-1.5 pl-3 leading-5 transition-colors",
                      active ? "border-brand font-medium text-brand" : "border-line text-soft hover:border-ink/40 hover:text-ink",
                    )}
                  >
                    {d.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function Docs() {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/docs\/?/, "").replace(/\/$/, "");
  const idx = Math.max(
    0,
    DOCS.findIndex((d) => d.slug === slug),
  );
  const page = DOCS[idx];
  const prev = DOCS[idx - 1];
  const next = DOCS[idx + 1];
  const toc = [...page.body.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    document.title = `${page.title} · ${SITE.name} docs`;
    setMenu(false);
    if (!location.hash) window.scrollTo(0, 0);
  }, [page]);

  return (
    <Frame>
      <header className="sticky top-0 z-50 border-b border-line bg-background/90 backdrop-blur-md">
        <div className="flex h-[62px] items-center justify-between gap-4 px-5 md:px-6">
          <div className="flex items-center gap-3">
            <Link to="/" aria-label={`${SITE.name} home`}>
              <Logo />
            </Link>
            <span className="h-4 w-px bg-line" aria-hidden />
            <Link to="/docs/" className="text-[14px] font-medium text-ink">
              Docs
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="hidden text-[14px] text-soft hover:text-ink sm:inline">
              Home
            </Link>
            <a href={SITE.xUrl} target="_blank" rel="noreferrer" aria-label={`${SITE.name} on X`} title={`${SITE.name} on X`} className="btn btn-light btn-sm w-9 px-0">
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href={SITE.buyUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm hidden sm:inline-flex">
              Buy {SITE.ticker}
            </a>
            <button className="grid size-9 place-items-center rounded-md lg:hidden" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
        {menu && (
          <div className="max-h-[calc(100dvh-62px)] overflow-y-auto border-t border-line px-5 py-5 lg:hidden">
            <DocsNav current={page} />
            <a href={SITE.buyUrl} target="_blank" rel="noreferrer" className="btn btn-primary mt-5 w-full">
              Buy {SITE.ticker}
            </a>
          </div>
        )}
      </header>

      <div className="grid lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)_200px]">
        <aside className="hidden border-r border-line lg:block">
          <div className="sticky top-[62px] max-h-[calc(100vh-62px)] overflow-y-auto px-6 py-8">
            <DocsNav current={page} />
          </div>
        </aside>
        <main className="min-w-0 px-5 py-10 md:px-12 md:py-14">
          <article key={page.slug} className="doc mt-3">
            <h1 id={slugify(page.title)}>{page.title}</h1>
            <Markdown src={page.body} />
          </article>
          <div className="mt-14 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
            {prev ? (
              <Link to={href(prev)} className="group rounded-md border border-line p-4 transition-colors hover:border-brand">
                <span className="text-[12px] text-muted-foreground">← Previous</span>
                <span className="mt-1 block text-[15px] text-ink group-hover:text-brand">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link to={href(next)} className="group rounded-md border border-line p-4 text-right transition-colors hover:border-brand">
                <span className="text-[12px] text-muted-foreground">Next →</span>
                <span className="mt-1 block text-[15px] text-ink group-hover:text-brand">{next.title}</span>
              </Link>
            ) : (
              <span />
            )}
          </div>
          <p className="mt-8 text-[13px] text-muted-foreground">
            Something unclear?{" "}
            <a className="underline underline-offset-2 hover:text-ink" href={SITE.xUrl} target="_blank" rel="noreferrer">
              Ask on X
            </a>
          </p>
        </main>
        <aside className="hidden border-l border-line xl:block">
          {toc.length > 0 && (
            <div className="sticky top-[62px] px-5 py-14">
              <p className="eyebrow mb-3 text-muted-foreground">On this page</p>
              <ul className="flex flex-col gap-2 text-[13px]">
                {toc.map((t) => (
                  <li key={t}>
                    <a href={`#${slugify(t)}`} className="text-soft hover:text-ink">
                      {t}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      <DocsFooter />
    </Frame>
  );
}

function DocsFooter() {
  const link = "text-[14px] text-soft transition-colors hover:text-ink";
  const cols: [string, [string, string, boolean?][]][] = [
    [
      "Product",
      [
        ["The vault", "/#features"],
        ["How it works", "/#how"],
        ["Holders", "/#tiers"],
        ["FAQ", "/#faq"],
      ],
    ],
    [
      "Resources",
      [
        [`Buy ${SITE.ticker}`, SITE.buyUrl, true],
        ["Docs", "/docs/"],
        ["Vault on Explorer", SITE.explorerUrl, true],
        ["Source code", SITE.githubUrl, true],
      ],
    ],
    [
      "Community",
      [
        ["X (Twitter)", SITE.xUrl, true],
        ["Program and addresses", "/docs/reference/program/"],
      ],
    ],
  ];
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="relative grid gap-10 px-6 pb-12 pt-10 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" aria-label={`${SITE.name} home`}>
            <Logo />
          </Link>
          <p className="mt-4 text-[14px] text-soft">© 2026 {SITE.name}</p>
          <p className="mt-2 max-w-[320px] text-[13px] leading-5 text-muted-foreground">Not financial advice. Memecoins and smart contracts carry risk.</p>
        </div>
        {cols.map(([title, items]) => (
          <div key={title}>
            <p className="eyebrow">{title}</p>
            <ul className="mt-4 space-y-2.5">
              {items.map(([label, to, ext]) => (
                <Fragment key={label}>
                  <li>
                    {to.startsWith("/") ? (
                      <Link to={to} className={link}>
                        {label}
                      </Link>
                    ) : (
                      <a href={to} {...(ext ? { target: "_blank", rel: "noreferrer" } : {})} className={link}>
                        {label}
                      </a>
                    )}
                  </li>
                </Fragment>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
