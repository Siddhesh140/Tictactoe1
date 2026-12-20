"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, ClipboardList, Search } from "lucide-react";
import { PRODUCTS, REQUIREMENTS, SECTORS, priceLabel, storeById } from "@/lib/data";
import { EASE_OUT, Segmented, useMedia } from "@/components/ui/kit";

/*
  Hero. Two ways to buy sit side by side, the way B2B marketplaces that
  work do it: search the listings, or tell makers what you need and get
  quotes. The right side shows the marketplace at work: real requirements
  cycle over the sector photos, each linking to its page.
*/

const POPULAR = ["Ratlami sev", "Stand-up pouches", "EN8 shafts", "Kaju katli"];
const quoteHref = (what: string, qty = "") =>
  `/requirements/new?what=${encodeURIComponent(what.trim())}${qty.trim() ? `&qty=${encodeURIComponent(qty.trim())}` : ""}`;

type Mode = "find" | "quote";

export function Hero() {
  const [mode, setMode] = useState<Mode>("find");
  const [seed, setSeed] = useState("");
  const toQuote = (what: string) => { setSeed(what); setMode("quote"); };

  return (
    <section className="wrap pt-2 lg:pt-14">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div className="min-w-0">
          <PopularRail className="lg:hidden" />
          <h1 className="enter t-hero mt-5 lg:mt-0" style={{ ["--d" as string]: "0ms" }}>Buy from the factory that makes it.</h1>
          <p className="enter mt-4 max-w-[34ch] text-[17px] leading-snug text-gray md:text-[20px]" style={{ ["--d" as string]: "60ms" }}>
            Food, packaging and machined parts from 2,400 GST checked makers. You talk to the owner. BnS takes no commission.
          </p>

          {/* Laptop: one search box with two modes */}
          <div className="enter mt-8 hidden lg:block" style={{ ["--d" as string]: "120ms" }}>
            <Segmented label="How do you want to buy" value={mode} onChange={setMode}
              options={[{ key: "find", label: "Find a product" }, { key: "quote", label: "Get quotes" }]} />
            <div id="hero-search" className="relative mt-4 min-h-[68px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={mode} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4, transition: { duration: 0.1 } }} transition={{ duration: 0.2, ease: EASE_OUT }}>
                  {mode === "find" ? <FindBox onAskQuotes={toQuote} /> : <QuoteBox seed={seed} />}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-5 min-h-[36px]">
              {mode === "find" ? (
                <PopularChips />
              ) : (
                <p className="t-small text-gray">Free for buyers. Makers send their prices to your Messages.</p>
              )}
            </div>
            <Link href="/sell" className="tlink t-small mt-8 inline-flex items-center gap-1 font-semibold">
              Make or stock something? List it free<ArrowRight size={15} />
            </Link>
          </div>

          {/* Phone: search lives in the sticky bar, so offer the quote path here */}
          <PhoneQuote />
        </div>

        <div className="relative min-w-0 lg:pb-24">
          <SectorPhotos />
          <div className="enter mt-4 lg:absolute lg:-left-8 lg:bottom-0 lg:mt-0 lg:w-[440px]" style={{ ["--d" as string]: "520ms" }}>
            <LiveRequests />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Search with live suggestions ──────────────────────────────────── */
type Row = { key: string; go: () => void; node: React.ReactNode };

function FindBox({ onAskQuotes }: { onAskQuotes: (what: string) => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const listId = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const term = q.trim().toLowerCase();

  const matches = useMemo(() => {
    if (!term) return [];
    return PRODUCTS.filter((p) => {
      const s = storeById(p.store);
      return `${p.name} ${p.category} ${s?.name ?? ""}`.toLowerCase().includes(term);
    }).slice(0, 5);
  }, [term]);

  const search = (text: string) => { setOpen(false); router.push(`/search?q=${encodeURIComponent(text.trim())}`); };

  const rows: Row[] = !term
    ? [
        ...POPULAR.map((t) => ({ key: t, go: () => search(t), node: <><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-canvas"><Search size={16} /></span><span className="text-[15px] font-medium">{t}</span></> })),
        ...SECTORS.map((s) => ({
          key: s.key, go: () => { setOpen(false); router.push(`/search?s=${s.key}`); },
          node: <><span className="relative size-10 shrink-0 overflow-hidden rounded-xl"><Image src={s.img} alt="" fill sizes="40px" className="object-cover" /></span><span className="min-w-0"><span className="block text-[15px] font-medium">{s.label}</span><span className="t-micro block truncate text-gray">{s.line}</span></span></>,
        })),
      ]
    : matches.length
      ? [
          ...matches.map((p) => ({
            key: p.id, go: () => { setOpen(false); router.push(`/p/${p.id}`); },
            node: (
              <>
                <span className="relative size-11 shrink-0 overflow-hidden rounded-xl bg-canvas"><Image src={p.img} alt="" fill sizes="44px" className="object-cover" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-semibold"><Mark text={p.name} term={term} /></span>
                  <span className="t-micro block truncate text-gray">{storeById(p.store)?.name} · {priceLabel(p)}</span>
                </span>
                <ArrowUpRight size={16} className="shrink-0 text-mute" />
              </>
            ),
          })),
          { key: "all", go: () => search(q), node: <><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink text-white"><Search size={16} /></span><span className="text-[15px] font-semibold">See all results for &quot;{q.trim()}&quot;</span></> },
        ]
      : [{
          key: "ask", go: () => { setOpen(false); onAskQuotes(q); },
          node: (
            <>
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-coral-soft text-coral-deep"><ClipboardList size={18} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-semibold">No listing for &quot;{q.trim()}&quot; yet</span>
                <span className="t-micro block text-gray">Post it as a requirement and makers send you prices.</span>
              </span>
              <span className="btn btn-coral btn-sm shrink-0">Get quotes</span>
            </>
          ),
        }];

  useEffect(() => setActive(-1), [term]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => (a + 1) % rows.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a <= 0 ? rows.length - 1 : a - 1)); }
    else if (e.key === "Escape") { setOpen(false); }
  };

  return (
    <div ref={wrap} className="relative" onBlur={(e) => { if (!wrap.current?.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <form role="search" className={`capsule flex h-[68px] items-center gap-3 pl-6 pr-2 transition-shadow ${open ? "shadow-[var(--shadow-pop)]" : ""}`}
        onSubmit={(e) => { e.preventDefault(); if (active >= 0 && rows[active]) rows[active].go(); else if (term) search(q); }}>
        <Search size={20} strokeWidth={2.4} className="shrink-0" />
        <input value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onKeyDown={onKey}
          role="combobox" aria-expanded={open} aria-controls={listId} aria-autocomplete="list" aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          className="h-full min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-gray" placeholder="Sev, pouches, EN8 shafts, castings" aria-label="Search products" />
        <button type="submit" className="btn btn-coral !h-[52px] !min-h-[52px] shrink-0 !rounded-full !px-6">Search</button>
      </form>
      <AnimatePresence>
        {open && (
          <motion.ul id={listId} role="listbox" aria-label="Suggestions"
            className="absolute inset-x-0 top-[calc(100%+8px)] z-30 origin-top overflow-hidden rounded-[24px] bg-white p-2 shadow-[var(--shadow-pop)]"
            initial={{ opacity: 0, scale: 0.98, y: -4 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.1 } }} transition={{ duration: 0.18, ease: EASE_OUT }}>
            {!term && <li className="t-micro px-3 pb-1 pt-2 font-bold uppercase tracking-wide text-gray" role="presentation">Popular searches</li>}
            {rows.map((r, i) => (
              <li key={r.key} id={`${listId}-${i}`} role="option" aria-selected={i === active}>
                {!term && i === POPULAR.length && <span className="t-micro block px-3 pb-1 pt-3 font-bold uppercase tracking-wide text-gray">Browse a sector</span>}
                <button type="button" tabIndex={-1} onMouseDown={(e) => e.preventDefault()} onClick={r.go} onMouseEnter={() => setActive(i)}
                  className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left transition-colors ${i === active ? "bg-canvas" : ""}`}>
                  {r.node}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

function Mark({ text, term }: { text: string; term: string }) {
  const i = text.toLowerCase().indexOf(term);
  if (i < 0) return <>{text}</>;
  return <>{text.slice(0, i)}<span className="text-coral-deep">{text.slice(i, i + term.length)}</span>{text.slice(i + term.length)}</>;
}

/* ── Quote request: what and how many, then the full form ──────────── */
function QuoteBox({ seed }: { seed: string }) {
  const router = useRouter();
  const [what, setWhat] = useState(seed);
  const [qty, setQty] = useState("");
  const [focus, setFocus] = useState<string | null>(null);
  const whatRef = useRef<HTMLInputElement>(null);
  useEffect(() => { whatRef.current?.focus(); }, []);
  const fields = [
    { k: "what", label: "What you need", ph: "Printed pouches, 150 g", v: what, set: setWhat, w: "flex-[1.6]", ref: whatRef },
    { k: "qty", label: "How many", ph: "20,000 pcs", v: qty, set: setQty, w: "flex-1" },
  ];
  return (
    <form className="capsule flex h-[68px] items-center p-2" onSubmit={(e) => { e.preventDefault(); if (what.trim().length < 3) { whatRef.current?.focus(); return; } router.push(quoteHref(what, qty)); }}>
      {fields.map((f, i) => (
        <label key={f.k} className={`relative flex h-full min-w-0 cursor-text flex-col justify-center rounded-full px-5 transition-colors ${f.w} ${focus === f.k ? "bg-white shadow-[var(--shadow-pop)]" : "hover:bg-canvas"}`}>
          {i > 0 && focus !== f.k && focus !== "what" && <span className="absolute left-0 top-1/2 h-7 w-px -translate-y-1/2 bg-hairline" />}
          <span className="t-micro font-bold">{f.label}</span>
          <input ref={f.ref} value={f.v} onChange={(e) => f.set(e.target.value)} onFocus={() => setFocus(f.k)} onBlur={() => setFocus(null)}
            placeholder={f.ph} className="min-w-0 bg-transparent text-[15px] outline-none placeholder:text-gray" />
        </label>
      ))}
      <button type="submit" className="btn btn-coral ml-1 !h-[52px] !min-h-[52px] shrink-0 !rounded-full !px-6">Get quotes</button>
    </form>
  );
}

function PopularChips() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="t-small mr-1 text-gray">Popular</span>
      {POPULAR.map((t) => <Link key={t} href={`/search?q=${encodeURIComponent(t)}`} className="chip press !min-h-9 !py-1.5">{t}</Link>)}
    </div>
  );
}

function PopularRail({ className = "" }: { className?: string }) {
  return (
    <div className={`noscroll -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] ${className}`}>
      {POPULAR.map((t) => <Link key={t} href={`/search?q=${encodeURIComponent(t)}`} className="chip press shrink-0 !min-h-9 !py-1.5">{t}</Link>)}
    </div>
  );
}

/* ── Phone quote card ──────────────────────────────────────────────── */
function PhoneQuote() {
  const router = useRouter();
  const [what, setWhat] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  return (
    <form className="enter mt-6 rounded-[24px] bg-canvas p-4 lg:hidden" style={{ ["--d" as string]: "120ms" }}
      onSubmit={(e) => { e.preventDefault(); if (what.trim().length < 3) { ref.current?.focus(); return; } router.push(quoteHref(what)); }}>
      <p className="t-h3">Need something made?</p>
      <p className="t-small mt-0.5 text-gray">Post it once. Makers send their prices to your Messages.</p>
      <div className="mt-3 flex gap-2">
        <input ref={ref} value={what} onChange={(e) => setWhat(e.target.value)} className="field min-w-0 flex-1 !bg-white" placeholder="Printed pouches" aria-label="What you need" />
        <button type="submit" className="btn btn-coral shrink-0">Get quotes</button>
      </div>
    </form>
  );
}

/* ── Sector photos: same frames as before ──────────────────────────── */
function SectorPhotos() {
  return (
    <ul className="rail lg:!m-0 lg:grid-flow-row lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:!p-0">
      {SECTORS.map((p, i) => (
        <li key={p.key} className={`w-[56vw] max-w-[240px] lg:w-auto lg:max-w-none ${i === 1 ? "lg:-translate-y-6" : i === 2 ? "lg:translate-y-6" : ""}`}>
          <Link href={`/search?s=${p.key}`}
            className="press enter-img zoom relative block aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-canvas lg:aspect-[3/4]"
            style={{ ["--d" as string]: `${200 + i * 110}ms` }}>
            <Image src={p.img} alt={p.label} fill priority sizes="(min-width: 1024px) 20vw, 72vw" className="object-cover" style={{ objectPosition: p.pos }} />
            <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
            <span className="absolute inset-x-4 bottom-4 text-white lg:bottom-auto lg:top-4">
              <span className="t-small flex w-fit items-center gap-2 whitespace-nowrap rounded-full bg-white/95 px-3 py-1.5 font-semibold text-ink backdrop-blur"><i className="dot" data-s={p.key} />{p.label}</span>
              <span className="t-small mt-2 block font-medium text-white/90 lg:hidden">{p.line}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ── Requirements cycling in a card: the marketplace at work ───────── */
function LiveRequests() {
  const items = REQUIREMENTS.slice(0, 6);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const still = useMedia("(prefers-reduced-motion: reduce)");
  const r = items[i];
  const next = () => setI((n) => (n + 1) % items.length);

  return (
    <div className="rounded-[24px] bg-white p-4 shadow-[var(--shadow-pop)] ring-1 ring-black/5"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="flex items-center justify-between">
        <p className="t-small flex items-center gap-2 font-semibold">
          <span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-ok/60 motion-reduce:hidden" /><span className="relative size-2 rounded-full bg-ok" /></span>
          Buyers asking on BnS
        </p>
        <Link href="/requirements" className="t-micro font-semibold text-gray hover:text-ink">See all</Link>
      </div>
      <div className="relative mt-3 h-[64px] overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={r.id} className="absolute inset-0"
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.32, ease: EASE_OUT }}>
            <Link href={`/requirements/${r.id}`} className="flex h-full items-center gap-3">
              <span className="relative size-[60px] shrink-0 overflow-hidden rounded-[14px] bg-canvas"><Image src={r.img} alt="" fill sizes="60px" className="object-cover" /></span>
              <span className="min-w-0 flex-1">
                <span className="line-clamp-2 text-[15px] font-semibold leading-tight">{r.title}</span>
                <span className="t-micro mt-1 block truncate text-gray"><b className="font-semibold text-coral-deep">{r.quotes} quotes</b> · {r.buyerType}, {r.city} · {r.qty}</span>
              </span>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-2 flex gap-1">
        {items.map((it, n) => (
          <button key={it.id} type="button" tabIndex={-1} onClick={() => setI(n)} className="group flex h-3 flex-1 items-center" aria-label={`Show ${it.title}`}>
          <span className="block h-[3px] w-full overflow-hidden rounded-full bg-wash transition-colors group-hover:bg-hairline">
            {n < i && <span className="block h-full w-full bg-ink" />}
            {n === i && !still && (
              <span key={`${it.id}-${i}`} className="block h-full w-full origin-left bg-ink"
                style={{ animation: "fill-x 4s linear forwards", animationPlayState: paused ? "paused" : "running" }}
                onAnimationEnd={next} />
            )}
            {n === i && still && <span className="block h-full w-full bg-ink" />}
          </span>
          </button>
        ))}
      </div>
    </div>
  );
}
