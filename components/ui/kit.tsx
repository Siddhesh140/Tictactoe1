"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { BadgeCheck, ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { usePreview } from "./preview";
import { formatPrice, type Product, type Sector, type Store, SECTOR_LABEL } from "@/lib/data";

/** Sets data-in="true" once the element scrolls into view. */
export function useReveal<T extends HTMLElement>(margin = "0px 0px -12% 0px", watchParent = false) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // A clip-path that hides the element also hides it from the observer, so
    // clipped elements (image wipes) are revealed when their parent shows.
    const target = watchParent && el.parentElement ? el.parentElement : el;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.dataset.in = "true"; io.disconnect(); } },
      { rootMargin: margin },
    );
    io.observe(target);
    return () => io.disconnect();
  }, [margin, watchParent]);
  return ref;
}

export function Reveal({ as: Tag = "div", className = "", delay = 0, wipe = false, children, ...rest }: {
  as?: "div" | "h2" | "p" | "figure" | "header" | "li";
  className?: string;
  delay?: number;
  wipe?: boolean;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useReveal<HTMLElement>(undefined, wipe);
  const C = Tag as "div";
  return (
    <C ref={ref as React.RefObject<HTMLDivElement>} className={`${wipe ? "wipe" : "reveal"} ${className}`} style={{ ["--d" as string]: `${delay}ms` }} {...rest}>
      {children}
    </C>
  );
}

export function Chevron() {
  return <ChevronRight size={15} strokeWidth={2.25} aria-hidden="true" className="mt-px" />;
}

/** Section title on the left, a link on the right (stacks on phones). */
export function SectionHead({ title, sub, link, onLink, center = false }: {
  title: string; sub?: string; link?: string; onLink?: () => void; center?: boolean;
}) {
  return (
    <Reveal as="header" className={`mb-8 flex flex-col gap-3 md:mb-12 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div>
        <h2 className="t-heading">{title}</h2>
        {sub && <p className="t-body-lg mt-3 text-gray">{sub}</p>}
      </div>
      {link && (
        <button type="button" className="link t-body-lg shrink-0" onClick={onLink}>
          {link}<Chevron />
        </button>
      )}
    </Reveal>
  );
}

/** A sideways row that snaps, with arrow buttons on laptops. */
export function Rail({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);
  useEffect(() => {
    update();
    const el = ref.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { el.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [update]);
  const by = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <div>
      <div ref={ref} className="rail" role="list" aria-label={label}>{children}</div>
      <div className="mt-6 hidden justify-end gap-3 md:flex">
        <button type="button" className="icon-btn" disabled={edge.start} onClick={() => by(-1)} aria-label={`Previous ${label}`}><ChevronLeft size={18} strokeWidth={2.25} /></button>
        <button type="button" className="icon-btn" disabled={edge.end} onClick={() => by(1)} aria-label={`Next ${label}`}><ChevronRight size={18} strokeWidth={2.25} /></button>
      </div>
    </div>
  );
}

/** Segmented control: a clipped dark copy slides over the active option. */
export function Segmented<K extends string>({ options, value, onChange, label }: {
  options: { key: K; label: string }[]; value: K; onChange: (k: K) => void; label: string;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const [clip, setClip] = useState("inset(0 100% 0 0 round 999px)");
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const btn = list.querySelector<HTMLButtonElement>(`[data-k="${value}"]`);
      if (!btn) return;
      const w = list.offsetWidth;
      const l = btn.offsetLeft;
      const r = w - (l + btn.offsetWidth);
      setClip(`inset(0 ${r}px 0 ${l}px round 999px)`);
    };
    measure();
    const active = list.querySelector<HTMLButtonElement>(`[data-k="${value}"]`);
    const box = list.closest(".seg");
    if (active && box && box.scrollWidth > box.clientWidth) {
      box.scrollTo({ left: active.offsetLeft - box.clientWidth / 2 + active.offsetWidth / 2, behavior: "smooth" });
    }
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [value]);
  return (
    <div className="seg" role="tablist" aria-label={label}>
      <div className="relative">
      <div ref={listRef} className="seg-list">
        {options.map((o) => (
          <button key={o.key} type="button" role="tab" aria-selected={o.key === value} data-k={o.key} className="seg-btn" onClick={() => onChange(o.key)}>
            {o.label}
          </button>
        ))}
      </div>
      <div className="seg-active" style={{ clipPath: clip }} aria-hidden="true">
        <div className="seg-list">
          {options.map((o) => <span key={o.key} className="seg-btn">{o.label}</span>)}
        </div>
      </div>
      </div>
    </div>
  );
}

export function SectorTag({ s, children }: { s: Sector | "wholesaler"; children: React.ReactNode }) {
  return (
    <span className="t-micro flex items-center gap-1.5 font-medium uppercase tracking-[0.04em] text-gray">
      <i className="dot" data-s={s} aria-hidden="true" />
      <span className="truncate">{children}</span>
    </span>
  );
}

export function ProductCard({ p, priority = false, tone = "paper" }: { p: Product; priority?: boolean; tone?: "paper" | "canvas" }) {
  const { go } = usePreview();
  const [saved, setSaved] = useState(false);
  const price = formatPrice(p.price);
  return (
    <article role="listitem" className={`press relative flex w-[248px] flex-col rounded-[28px] p-3 md:w-[272px] ${tone === "canvas" ? "bg-canvas" : "bg-paper"}`}>
      <button type="button" className="absolute inset-0 z-0 rounded-[28px]" aria-label={`${p.name} by ${p.seller}`} onClick={() => go(p.name, `The product page: photos, pack sizes, ${p.min.toLowerCase()}, and a button to message ${p.seller}.`)} />
      <div className={`zoom pointer-events-none relative aspect-square overflow-hidden rounded-[20px] ${tone === "canvas" ? "bg-paper" : "bg-canvas"}`}>
        <Image src={p.img} alt="" fill sizes="272px" className="object-cover" priority={priority} />
      </div>
      <button
        type="button"
        className="icon-btn heart absolute right-5 top-5 z-10"
        aria-pressed={saved}
        aria-label={saved ? `Remove ${p.name} from saved` : `Save ${p.name}`}
        onClick={() => {
          setSaved((v) => !v);
          if (!saved) go("your saved list", "Saved here for now. Join free to keep a saved list across devices.");
        }}
      >
        <Heart size={17} strokeWidth={2} />
      </button>
      <div className="pointer-events-none relative flex flex-1 flex-col px-2 pb-2 pt-4">
        <SectorTag s={p.sector}>{p.category}</SectorTag>
        <h3 className="mt-2 line-clamp-2 min-h-[2.6em] text-[17px] font-semibold leading-[1.3]">{p.name}</h3>
        <p className="t-caption mt-1.5 flex items-center gap-1 text-gray">
          <BadgeCheck size={15} strokeWidth={2} className="shrink-0 text-ink" aria-label="Checked seller" />
          <span className="truncate">{p.seller}</span>
        </p>
        <div className={`mt-4 border-t pt-3 ${tone === "canvas" ? "border-hairline/70" : "border-wash"}`}>
          <p className="num text-[21px] font-semibold leading-tight tracking-[-0.01em]">
            {price ? <>{price}<span className="text-[15px] font-normal text-gray"> / {p.unit}</span></> : "On request"}
          </p>
          <p className="t-caption mt-0.5 text-gray">{p.min}</p>
        </div>
      </div>
    </article>
  );
}

const KIND_LABEL: Record<Store["kind"], string> = { ...SECTOR_LABEL, wholesaler: "Wholesaler" };

export function StoreCard({ s }: { s: Store }) {
  const { go } = usePreview();
  return (
    <article className="press group relative flex flex-col overflow-hidden rounded-[28px] bg-paper">
      <button type="button" className="absolute inset-0 z-0" aria-label={`Open ${s.name}'s storefront`} onClick={() => go(`${s.name}'s storefront`, "Their products, checks and a button to send an enquiry.")} tabIndex={-1} />
      <div className="zoom pointer-events-none relative aspect-[16/10] overflow-hidden bg-canvas">
        <Image src={s.cover} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 734px) 50vw, 100vw" className="object-cover" />
        {s.kind === "wholesaler" && (
          <span className="t-micro absolute left-4 top-4 rounded-[36px] bg-paper/95 px-2.5 py-1 font-medium">Wholesaler</span>
        )}
      </div>
      <div className="pointer-events-none relative flex flex-1 flex-col p-6 pt-0">
        <span className="-mt-7 mb-3 grid size-14 place-items-center rounded-full border-4 border-paper bg-canvas font-display text-[22px] font-semibold" aria-hidden="true">
          {s.name.charAt(0)}
        </span>
        <h3 className="flex items-center gap-1.5 text-[19px] font-semibold leading-tight tracking-[-0.01em]">
          <span className="truncate">{s.name}</span>
          <BadgeCheck size={17} strokeWidth={2} className="shrink-0" aria-label={s.kind === "wholesaler" ? "Verified wholesaler" : "Verified maker"} />
        </h3>
        <p className="t-caption mt-1.5 flex items-center gap-1.5 text-gray">
          <i className="dot" data-s={s.kind} aria-hidden="true" />
          <span className="truncate">{KIND_LABEL[s.kind]} · {s.what} · {s.city}</span>
        </p>
        <p className="mt-4 flex flex-wrap gap-1.5">
          {s.checks.map((c) => <span key={c} className="t-micro rounded-[36px] bg-canvas px-2.5 py-1 font-medium text-deep">{c}</span>)}
        </p>
        <div className="mt-auto flex items-center justify-between pt-6">
          <span className="t-caption text-gray">{s.products ? `${s.products} products` : `Buys in ${s.city}`}</span>
          <button
            type="button"
            className="link t-caption pointer-events-auto relative z-10"
            onClick={() => go(`${s.name}'s storefront`, s.kind === "wholesaler" ? "Who they supply, what they stock and their open requirements." : "Their products, photos of the unit, checks and a button to send an enquiry.")}
          >
            View storefront<Chevron />
          </button>
        </div>
      </div>
    </article>
  );
}
