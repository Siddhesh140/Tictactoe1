"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { BadgeCheck, Check, Clock, MapPin, Plus, Star } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/lib/store";
import { inr, SECTOR_LABEL, storeById, type Product, type Requirement, type Store } from "@/lib/data";
import { Avatar, EASE_OUT, HeartButton, SectorTag } from "@/components/ui/kit";

/* ── Product card ───────────────────────────────────────────────────── */
// Compact and quiet: photo, name, maker, minimum order, price and one small action.
export function ProductCard({ p, priority = false, className = "w-[164px] md:w-[200px]" }: { p: Product; priority?: boolean; className?: string }) {
  const { saved, toggleSave, openEnquiry, threads, user } = useApp();
  const st = storeById(p.store);
  const asked = !!user && threads.some((t) => t.product === p.id);
  const isSaved = saved.includes(p.id);
  return (
    <article role="listitem" className={`press group relative flex flex-col ${className}`}>
      <Link href={`/p/${p.id}`} className="absolute inset-0 z-0 rounded-[20px]" aria-label={`${p.name} by ${st.name}`} />
      {/* Image frame kept from the first build: square, 20px corners, zoom on hover */}
      <div className="zoom pointer-events-none relative aspect-square overflow-hidden rounded-[20px] bg-canvas">
        <Image src={p.img} alt="" fill sizes="(min-width: 768px) 200px, 164px" className="object-cover" priority={priority} />
      </div>
      <HeartButton className="absolute right-1.5 top-1.5 z-10" size={20} on={isSaved} label={isSaved ? `Remove ${p.name} from saved` : `Save ${p.name}`}
        onToggle={() => { const on = toggleSave(p.id); toast(on ? "Saved" : "Removed from saved", { description: on ? p.name : undefined, action: on ? { label: "View", onClick: () => (location.href = "/saved") } : undefined }); }} />
      <div className="pointer-events-none relative mt-2.5 flex flex-1 flex-col">
        <h3 className="line-clamp-1 text-[15px] font-semibold leading-snug">{p.name}</h3>
        <p className="mt-0.5 flex items-center gap-1 text-[13px] text-gray">
          <span className="truncate">{st.kind === "wholesaler" ? `${st.name}, wholesaler` : st.name}</span>
          {st.kind !== "wholesaler" && <BadgeCheck size={13} strokeWidth={2.25} className="shrink-0 text-ok" aria-label={`${st.checks[0]} checked`} />}
        </p>
        <p className="text-[13px] text-gray">Min {p.moq.toLocaleString("en-IN")} {p.moqUnit}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <p className="min-w-0 truncate text-[14px]">
            {p.price === null ? <span className="font-semibold">On quote</span> : <><span className="font-semibold">{inr(p.price)}</span><span className="text-gray"> / {p.unit}</span></>}
          </p>
          <QuoteButton asked={asked} onClick={() => openEnquiry(p.id)} size="xs" />
        </div>
      </div>
    </article>
  );
}

export function QuoteButton({ asked, onClick, size = "sm" }: { asked: boolean; onClick: () => void; size?: "xs" | "sm" | "lg" }) {
  const look = size === "xs"
    ? `pointer-events-auto h-8 !min-h-8 shrink-0 !rounded-full !px-3 !text-[13px] ${asked ? "btn-soft" : "btn-line !border-hairline hover:!border-ink"}`
    : `mt-3 ${size === "sm" ? "btn-sm" : "btn-lg btn-block"} ${asked ? "btn-soft" : size === "sm" ? "btn-line" : "btn-coral"}`;
  return (
    <button type="button" onClick={(e) => { e.preventDefault(); onClick(); }} className={`btn relative z-10 overflow-hidden ${look}`} aria-label={asked ? "Quote asked, ask again" : "Get quote"}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={asked ? "a" : "b"} className="flex items-center gap-1"
          initial={{ y: 14, opacity: 0, filter: "blur(2px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} exit={{ y: -14, opacity: 0, filter: "blur(2px)" }} transition={{ duration: 0.22, ease: EASE_OUT }}>
          {asked ? <><Check size={14} strokeWidth={2.75} className="text-ok" />{size === "xs" ? "Asked" : "Quote asked"}</> : size === "xs" ? "Quote" : "Get quote"}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/* ── Store card ─────────────────────────────────────────────────────── */
export function StoreCard({ s, className = "" }: { s: Store; className?: string }) {
  const { following, toggleFollow } = useApp();
  const on = following.includes(s.id);
  return (
    <article role="listitem" className={`press group relative flex flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-black/[0.06] ${className}`}>
      <Link href={`/store/${s.id}`} className="absolute inset-0 z-0" aria-label={`Open ${s.name}`} />
      {/* Cover frame kept from the first build: 16:10, overlapping initial */}
      <div className="zoom pointer-events-none relative aspect-[16/10] overflow-hidden bg-canvas">
        <Image src={s.cover} alt="" fill sizes="(min-width: 1024px) 400px, 80vw" className="object-cover" />
        {s.kind === "wholesaler" && <span className="badge absolute left-4 top-4">Wholesaler</span>}
      </div>
      <div className="pointer-events-none relative flex flex-1 flex-col p-5 pt-0">
        <span className="-mt-7 mb-3 grid size-14 place-items-center rounded-full border-4 border-white bg-canvas font-mark text-[22px]" aria-hidden="true">{s.name.charAt(0)}</span>
        <h3 className="t-h3 flex items-center gap-1.5"><span className="truncate">{s.name}</span><BadgeCheck size={17} className="shrink-0 text-ok" aria-label="Checked" /></h3>
        <p className="t-small mt-1 flex items-center gap-1.5 text-gray"><i className="dot" data-s={s.kind} />{SECTOR_LABEL[s.kind]} · {s.city}</p>
        <div className="t-small mt-3 flex flex-wrap gap-x-4 gap-y-1 text-deep">
          <span className="flex items-center gap-1"><Star size={13} fill="currentColor" />{s.rating} ({s.reviews})</span>
          <span className="flex items-center gap-1"><Clock size={13} />Replies in {s.reply}</span>
        </div>
        <div className="mt-auto flex gap-2 pt-5">
          <button type="button" aria-pressed={on} onClick={() => { const v = toggleFollow(s.id); toast(v ? `Following ${s.name}` : `Unfollowed ${s.name}`, { description: v ? "Their posts show up in Socials." : undefined }); }}
            className={`btn btn-sm pointer-events-auto relative z-10 flex-1 ${on ? "btn-soft" : "btn-dark"}`}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={on ? "on" : "off"} className="flex items-center gap-1.5" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ type: "spring", stiffness: 500, damping: 28 }}>
                {on ? <><Check size={15} strokeWidth={2.75} />Following</> : <><Plus size={15} strokeWidth={2.75} />Follow</>}
              </motion.span>
            </AnimatePresence>
          </button>
          <Link href={`/store/${s.id}`} className="btn btn-sm btn-line pointer-events-auto relative z-10 flex-1">Visit store</Link>
        </div>
      </div>
    </article>
  );
}

/* ── Requirement card ───────────────────────────────────────────────── */
export function RequirementCard({ r, className = "", mine = false }: { r: Requirement; className?: string; mine?: boolean }) {
  const { openQuote, quoted } = useApp();
  const done = quoted.includes(r.id);
  const hot = r.daysLeft <= 5;
  return (
    <article role="listitem" className={`press group relative flex flex-col rounded-[20px] bg-white p-4 ring-1 ring-black/[0.08] md:p-5 ${className}`}>
      <Link href={mine ? "/requirements" : `/requirements/${r.id}`} className="absolute inset-0 z-0 rounded-[20px]" aria-label={r.title} />
      <div className="pointer-events-none relative flex gap-4">
        <div className="zoom relative size-[72px] shrink-0 overflow-hidden rounded-[14px] bg-canvas">
          <Image src={r.img} alt="" fill sizes="72px" className="object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <SectorTag s={r.sector} />
            <span className={`pill-soft ${hot ? "pill-coral" : ""}`}>{r.daysLeft} days left</span>
          </div>
          <h3 className="t-h3 mt-1 line-clamp-2">{r.title}</h3>
        </div>
      </div>
      <dl className="pointer-events-none relative mt-4 grid grid-cols-3 gap-2 rounded-xl bg-canvas p-3">
        <div><dt className="t-micro text-gray">Quantity</dt><dd className="t-small font-semibold">{r.qty}</dd></div>
        <div><dt className="t-micro text-gray">Budget</dt><dd className="t-small font-semibold">{r.budget}</dd></div>
        <div><dt className="t-micro text-gray">Deliver to</dt><dd className="t-small truncate font-semibold">{r.deliverTo}</dd></div>
      </dl>
      <div className="pointer-events-none relative mt-4 flex items-center justify-between gap-3">
        <p className="t-small min-w-0 flex-1 truncate text-gray">{r.buyerType} in {r.city} · {r.quotes} quotes</p>
        {mine ? <span className="pill-soft pill-ok">Live</span> : (
          <button type="button" onClick={() => openQuote(r.id)} disabled={done}
            className={`btn btn-sm pointer-events-auto relative z-10 shrink-0 ${done ? "btn-soft" : "btn-coral"}`}>
            {done ? <><Check size={15} strokeWidth={2.75} className="text-ok" />Quoted</> : "Send quote"}
          </button>
        )}
      </div>
    </article>
  );
}

/* ── Small person row (follow) ──────────────────────────────────────── */
export function PersonRow({ name, sub, tone, storeId }: { name: string; sub: string; tone: Store["kind"]; storeId?: string }) {
  const { following, toggleFollow } = useApp();
  const on = !!storeId && following.includes(storeId);
  return (
    <div className="flex items-center gap-3">
      <Link href={storeId ? `/store/${storeId}` : "#"} className="flex min-w-0 flex-1 items-center gap-3">
        <Avatar name={name} tone={tone} size={44} />
        <span className="min-w-0">
          <span className="t-small block truncate font-semibold">{name}</span>
          <span className="t-micro block truncate text-gray">{sub}</span>
        </span>
      </Link>
      {storeId && (
        <button type="button" aria-pressed={on} onClick={() => toggleFollow(storeId)} className={`btn btn-sm min-w-[92px] ${on ? "btn-soft" : "btn-dark"}`}>
          {on ? "Following" : "Follow"}
        </button>
      )}
    </div>
  );
}

export function CityLine({ city }: { city: string }) {
  return <span className="inline-flex items-center gap-1"><MapPin size={13} />{city}</span>;
}
