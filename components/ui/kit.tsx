"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useDragControls } from "motion/react";
import { ChevronLeft, ChevronRight, Heart, Minus, Plus, X } from "lucide-react";
import { initials, SECTOR_LABEL, type Kind } from "@/lib/data";

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

/* ── Media query ────────────────────────────────────────────────────── */
export function useMedia(q: string) {
  return useSyncExternalStore(
    (cb) => { const m = matchMedia(q); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => matchMedia(q).matches,
    () => false,
  );
}

/* ── Reveal on scroll (kept from the first build) ───────────────────── */
export function useReveal<T extends HTMLElement>(margin = "0px 0px -10% 0px", watchParent = false) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // A clip-path that hides the element also hides it from the observer.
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

export function Reveal({ className = "", delay = 0, wipe = false, children, style, ...rest }: {
  className?: string; delay?: number; wipe?: boolean; children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) {
  const ref = useReveal<HTMLDivElement>(undefined, wipe);
  return (
    <div ref={ref} className={`${wipe ? "wipe" : "reveal"} ${className}`} style={{ ["--d" as string]: `${delay}ms`, ...style }} {...rest}>
      {children}
    </div>
  );
}

/* ── Section head ───────────────────────────────────────────────────── */
export function Head({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4 md:mb-6">
      <div className="min-w-0">
        <h2 className="t-h2">{title}</h2>
        {sub && <p className="t-small mt-1 text-gray">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

/* ── Rail with arrows (kept) ────────────────────────────────────────── */
export function Rail({ children, label, className = "" }: { children: React.ReactNode; label: string; className?: string }) {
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
  const by = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <div className="group/rail relative">
      <div ref={ref} className={`rail ${className}`} role="list" aria-label={label}>{children}</div>
      <button type="button" className="icon-btn icon-btn-line absolute -left-4 top-[38%] z-10 hidden -translate-y-1/2 lg:grid" style={{ opacity: edge.start ? 0 : 1, pointerEvents: edge.start ? "none" : "auto" }} onClick={() => by(-1)} aria-label={`Previous ${label}`}><ChevronLeft size={16} strokeWidth={2.5} /></button>
      <button type="button" className="icon-btn icon-btn-line absolute -right-4 top-[38%] z-10 hidden -translate-y-1/2 lg:grid" style={{ opacity: edge.end ? 0 : 1, pointerEvents: edge.end ? "none" : "auto" }} onClick={() => by(1)} aria-label={`Next ${label}`}><ChevronRight size={16} strokeWidth={2.5} /></button>
    </div>
  );
}

/* ── Segmented control: clip-path highlight (kept) ──────────────────── */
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
      const l = btn.offsetLeft;
      const r = list.offsetWidth - (l + btn.offsetWidth);
      setClip(`inset(0 ${r}px 0 ${l}px round 999px)`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [value]);
  return (
    <div className="seg" role="tablist" aria-label={label}>
      <div className="relative">
        <div ref={listRef} className="seg-list">
          {options.map((o) => (
            <button key={o.key} type="button" role="tab" aria-selected={o.key === value} data-k={o.key} className="seg-btn" onClick={() => onChange(o.key)}>{o.label}</button>
          ))}
        </div>
        <div className="seg-active" style={{ clipPath: clip }} aria-hidden="true">
          <div className="seg-list">{options.map((o) => <span key={o.key} className="seg-btn">{o.label}</span>)}</div>
        </div>
      </div>
    </div>
  );
}

/* ── Underline tabs with a shared sliding bar ───────────────────────── */
export function Tabs<K extends string>({ options, value, onChange, id, className = "" }: {
  options: { key: K; label: string; count?: number }[]; value: K; onChange: (k: K) => void; id: string; className?: string;
}) {
  return (
    <div className={`noscroll flex gap-6 overflow-x-auto border-b border-hairline ${className}`} role="tablist">
      {options.map((o) => (
        <button key={o.key} type="button" role="tab" aria-selected={o.key === value} onClick={() => onChange(o.key)}
          className={`relative shrink-0 pb-3 pt-1 text-[15px] font-semibold transition-colors ${o.key === value ? "text-ink" : "text-gray hover:text-ink"}`}>
          {o.label}{o.count !== undefined && <span className="ml-1.5 text-gray">{o.count}</span>}
          {o.key === value && <motion.span layoutId={`tab-${id}`} className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-ink" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
        </button>
      ))}
    </div>
  );
}

/* ── Avatar: initials on a sector tint (no portrait photos) ─────────── */
const TINT: Record<Kind | "me", string> = {
  food: "bg-[#fdf1c7] text-[#7a5a00]",
  packaging: "bg-[#dcefe3] text-[#1f6b45]",
  machining: "bg-[#fde3d3] text-[#a3420c]",
  wholesaler: "bg-[#ebebeb] text-[#3f3f3f]",
  me: "bg-ink text-white",
};
export function Avatar({ name, tone = "wholesaler", size = 40, className = "" }: { name: string; tone?: Kind | "me"; size?: number; className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full font-bold ${TINT[tone]} ${className}`} style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }} aria-hidden="true">
      {initials(name)}
    </span>
  );
}

export function SectorTag({ s, label }: { s: Kind; label?: string }) {
  return (
    <span className="t-micro inline-flex items-center gap-1.5 font-semibold text-gray">
      <i className="dot" data-s={s} aria-hidden="true" />{label ?? SECTOR_LABEL[s]}
    </span>
  );
}

/* ── Quantity stepper ───────────────────────────────────────────────── */
export function Stepper({ value, onChange, min = 1, step = 1, unit }: { value: number; onChange: (n: number) => void; min?: number; step?: number; unit: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#b0b0b0] p-2 pl-4">
      <div>
        <p className="t-micro font-semibold uppercase tracking-wide text-gray">Quantity</p>
        <p className="num text-[17px] font-semibold">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={value} className="inline-block" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} transition={{ duration: 0.16, ease: EASE_OUT }}>
              {value.toLocaleString("en-IN")}
            </motion.span>
          </AnimatePresence> {unit}
        </p>
      </div>
      <div className="flex gap-2">
        <button type="button" className="icon-btn icon-btn-line" onClick={() => onChange(Math.max(min, value - step))} disabled={value <= min} aria-label="Less"><Minus size={16} /></button>
        <button type="button" className="icon-btn icon-btn-line" onClick={() => onChange(value + step)} aria-label="More"><Plus size={16} /></button>
      </div>
    </div>
  );
}

/* ── Heart with a spring and a burst of dots ────────────────────────── */
const BURST = [0, 60, 120, 180, 240, 300];
export function HeartButton({ on, onToggle, label, size = 24, onPhoto = true, className = "" }: {
  on: boolean; onToggle: () => void; label: string; size?: number; onPhoto?: boolean; className?: string;
}) {
  const [burst, setBurst] = useState(0);
  return (
    <button type="button" aria-pressed={on} aria-label={label}
      className={`grid size-10 place-items-center rounded-full ${className.includes("absolute") ? "" : "relative"} ${onPhoto ? "text-white" : "text-ink"} ${className}`}
      onClick={(e) => { e.stopPropagation(); e.preventDefault(); if (!on) setBurst((b) => b + 1); onToggle(); }}>
      <motion.span key={on ? "on" : "off"} initial={{ scale: on ? 0.6 : 1 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 520, damping: 14 }} className="grid">
        <Heart size={size} strokeWidth={2} className={onPhoto ? "drop-shadow-[0_1px_2px_rgb(0_0_0/0.4)]" : ""}
          fill={on ? "var(--color-coral)" : onPhoto ? "rgb(0 0 0 / 0.45)" : "transparent"} color={on ? "var(--color-coral)" : "currentColor"} />
      </motion.span>
      <AnimatePresence>
        {burst > 0 && on && BURST.map((deg) => (
          <motion.i key={`${burst}-${deg}`} className="pointer-events-none absolute left-1/2 top-1/2 size-[5px] rounded-full bg-coral"
            initial={{ x: "-50%", y: "-50%", opacity: 1, scale: 1 }}
            animate={{ x: `calc(-50% + ${Math.cos((deg * Math.PI) / 180) * 22}px)`, y: `calc(-50% + ${Math.sin((deg * Math.PI) / 180) * 22}px)`, opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.5, ease: EASE_OUT }} />
        ))}
      </AnimatePresence>
    </button>
  );
}

/* ── Sheet: bottom drawer on phones, centred dialog on laptops ──────── */
export function Sheet({ open, onClose, children, label, size = "md" }: {
  open: boolean; onClose: () => void; children: React.ReactNode; label: string; size?: "md" | "lg";
}) {
  const desk = useMedia("(min-width: 744px)");
  const controls = useDragControls();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, onClose]);
  const w = size === "lg" ? "w-[min(720px,calc(100vw-48px))]" : "w-[min(520px,calc(100vw-48px))]";
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div key="scrim" className="fixed inset-0 z-[70] bg-black/45" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.2 } }} transition={{ duration: 0.3 }} onClick={onClose} />
          {desk ? (
            <motion.div key="dlg" role="dialog" aria-modal="true" aria-label={label}
              className={`fixed left-1/2 top-1/2 z-[71] max-h-[88dvh] overflow-y-auto rounded-3xl bg-white shadow-[var(--shadow-modal)] ${w}`}
              style={{ x: "-50%", y: "-50%" }}
              initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }} transition={{ duration: 0.26, ease: EASE_OUT }}>
              <button type="button" className="icon-btn absolute right-4 top-4 z-10" onClick={onClose} aria-label="Close"><X size={18} /></button>
              <div className="p-8">{children}</div>
            </motion.div>
          ) : (
            <motion.div key="drw" role="dialog" aria-modal="true" aria-label={label}
              className="fixed inset-x-0 bottom-0 z-[71] flex max-h-[94dvh] flex-col rounded-t-[24px] bg-white shadow-[var(--shadow-modal)]"
              drag="y" dragListener={false} dragControls={controls} dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.7 }}
              onDragEnd={(_, i) => { if (i.offset.y > 110 || i.velocity.y > 450) onClose(); }}
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%", transition: { duration: 0.26, ease: EASE_DRAWER } }} transition={{ duration: 0.44, ease: EASE_DRAWER }}>
              <div className="flex shrink-0 cursor-grab touch-none justify-center pb-2 pt-3 active:cursor-grabbing" onPointerDown={(e) => controls.start(e)}>
                <span className="h-[5px] w-10 rounded-full bg-hairline" />
              </div>
              <div className="overflow-y-auto overscroll-contain px-5 pb-[calc(24px+env(safe-area-inset-bottom))]">{children}</div>
            </motion.div>
          )}
        </>
      )}
    </AnimatePresence>
  );
}

/* ── Animated tick (draws itself) ───────────────────────────────────── */
export function Tick({ size = 72, color = "var(--color-ok)" }: { size?: number; color?: string }) {
  return (
    <motion.svg width={size} height={size} viewBox="0 0 72 72" initial="a" animate="b">
      <motion.circle cx="36" cy="36" r="34" fill={color} variants={{ a: { scale: 0.8, opacity: 0 }, b: { scale: 1, opacity: 1 } }} transition={{ type: "spring", stiffness: 300, damping: 18 }} style={{ originX: "50%", originY: "50%" }} />
      <motion.path d="M22 37 L32 47 L51 27" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
        variants={{ a: { pathLength: 0 }, b: { pathLength: 1 } }} transition={{ delay: 0.18, duration: 0.36, ease: EASE_OUT }} />
    </motion.svg>
  );
}

/* ── Falling sector-coloured dots for big moments ───────────────────── */
const CONF = ["#f2b705", "#1f6b45", "#e8661c", "#ff385c"];
export function Confetti({ n = 26 }: { n?: number }) {
  const [bits] = useState(() => Array.from({ length: n }, (_, i) => ({
    x: Math.random() * 100, d: Math.random() * 0.25, r: (Math.random() - 0.5) * 240, s: 6 + Math.random() * 6, c: CONF[i % CONF.length], fall: 260 + Math.random() * 180, sq: Math.random() > 0.5,
  })));
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-0 overflow-visible" aria-hidden="true">
      {bits.map((b, i) => (
        <motion.i key={i} className="absolute top-0" style={{ left: `${b.x}%`, width: b.s, height: b.sq ? b.s : b.s * 0.5, background: b.c, borderRadius: b.sq ? 2 : 99 }}
          initial={{ y: -20, opacity: 1, rotate: 0 }} animate={{ y: b.fall, opacity: 0, rotate: b.r }} transition={{ duration: 1.3, delay: b.d, ease: [0.2, 0.6, 0.4, 1] }} />
      ))}
    </div>
  );
}

export function Wordmark({ className = "text-[26px]" }: { className?: string }) {
  return <span className={`mark ${className}`}>BnS<i>.</i></span>;
}
