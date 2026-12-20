"use client";

import { useMemo, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Building2, Clock, Eye, Lock, MapPin, Package, Plus, Sparkles, Wallet } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/lib/store";
import { REQUIREMENTS, SECTOR_LABEL, type Requirement, type Sector } from "@/lib/data";
import { Confetti, EASE_OUT, Head, Rail, SectorTag, Tick, Wordmark } from "@/components/ui/kit";
import { RequirementCard } from "@/components/cards/cards";
import { MeButton, PhoneTop } from "@/components/shell/shell";

const SECTOR_IMG: Record<Sector, string> = { food: "/img/p-snacks.webp", packaging: "/img/packaging-pouch.webp", machining: "/img/p-cnc-shaft.webp" };

/* ── Board ──────────────────────────────────────────────────────────── */
export function RequirementsBoard() {
  const { myReqs, member } = useApp();
  const [sector, setSector] = useState<Sector | "all">("all");
  const [soon, setSoon] = useState(false);
  const list = useMemo(() => {
    const l = REQUIREMENTS.filter((r) => sector === "all" || r.sector === sector);
    return soon ? [...l].sort((a, b) => a.daysLeft - b.daysLeft) : l;
  }, [sector, soon]);

  return (
    <main className="page">
      <div className="sticky top-0 z-40 flex h-14 items-center justify-between bg-white/95 px-4 backdrop-blur-md lg:hidden">
        <h1 className="flex items-baseline gap-2"><Wordmark className="text-[22px]" /><span className="text-[20px] font-bold tracking-tight">Requirements</span></h1>
        <span className="flex items-center gap-2"><Link href="/requirements/new" className="icon-btn bg-coral text-white hover:!bg-coral-deep" aria-label="Post a requirement"><Plus size={20} /></Link><MeButton /></span>
      </div>
      <div className="wrap pt-2 lg:pt-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="t-h1 hidden lg:block">What buyers need right now</h1>
            <p className="t-body text-gray lg:mt-1"><span className="font-semibold text-ink">{REQUIREMENTS.length + myReqs.length} open</span> · ₹15 lakh in orders this week</p>
          </div>
          <Link href="/requirements/new" className="btn btn-coral hidden md:inline-flex"><Plus size={18} />Post a requirement</Link>
        </div>

        <Link href="/requirements/new" className="press mt-5 flex items-center gap-4 rounded-[20px] bg-canvas p-4 md:hidden">
          <span className="grid size-12 place-items-center rounded-full bg-white"><Sparkles size={22} className="text-coral" /></span>
          <span className="flex-1"><span className="t-h3 block">Need something made?</span><span className="t-small text-gray">Post it free. Makers quote within hours.</span></span>
        </Link>

        <div className="noscroll -mx-[var(--gutter)] mt-6 flex gap-2 overflow-x-auto px-[var(--gutter)]">
          {(["all", "food", "packaging", "machining"] as const).map((s) => (
            <button key={s} type="button" className="chip shrink-0" aria-pressed={sector === s} onClick={() => setSector(s)}>{s !== "all" && <i className="dot" data-s={s} />}{s === "all" ? "All" : SECTOR_LABEL[s]}</button>
          ))}
          <span className="mx-1 h-6 w-px shrink-0 self-center bg-hairline" />
          <button type="button" className="chip shrink-0" aria-pressed={soon} onClick={() => setSoon((v) => !v)}><Clock size={15} />Closing soon</button>
        </div>

        {!member && (
          <div className="mt-5 flex items-center gap-3 rounded-2xl border border-hairline p-4">
            <Eye size={20} className="shrink-0" />
            <p className="t-small flex-1">Reading is free. Members quote and see who posted. <Link href="/pricing" className="tlink">See plans</Link></p>
          </div>
        )}

        {myReqs.length > 0 && (
          <section className="mt-8">
            <h2 className="t-h3 mb-3">Your requirements</h2>
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">{myReqs.map((r) => <RequirementCard key={r.id} r={r} mine />)}</ul>
          </section>
        )}

        <motion.ul layout className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false}>
            {list.map((r) => (
              <motion.li key={r.id} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.12 } }} transition={{ duration: 0.24, ease: EASE_OUT }} className="flex min-w-0">
                <RequirementCard r={r} className="w-full" />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </main>
  );
}

/* ── Detail ─────────────────────────────────────────────────────────── */
export function RequirementDetail({ r }: { r: Requirement }) {
  const { openQuote, quoted, member } = useApp();
  const done = quoted.includes(r.id);
  const similar = REQUIREMENTS.filter((x) => x.id !== r.id && x.sector === r.sector);
  const facts: [typeof Package, string, string][] = [[Package, "Quantity", r.qty], [Wallet, "Budget", r.budget], [MapPin, "Deliver to", r.deliverTo], [Clock, "Closes in", `${r.daysLeft} days`]];
  return (
    <main className="page">
      <PhoneTop back title="Requirement" />
      <div className="wrap pt-4 lg:pt-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-16">
          <div className="min-w-0">
            <div className="zoom relative aspect-[16/10] overflow-hidden rounded-[28px] bg-canvas md:aspect-[16/7]">
              <Image src={r.img} alt="" fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
              <span className="badge absolute left-4 top-4">{r.daysLeft <= 5 ? "Closing soon" : "Open"}</span>
            </div>
            <div className="mt-6 flex items-center gap-2"><SectorTag s={r.sector} /><span className="t-micro text-gray">· Posted {r.posted}</span></div>
            <h1 className="t-h1 mt-2">{r.title}</h1>
            <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {facts.map(([I, l, v]) => (
                <li key={l} className="rounded-2xl bg-canvas p-4"><I size={20} /><p className="t-micro mt-3 text-gray">{l}</p><p className="t-small font-semibold">{v}</p></li>
              ))}
            </ul>
            <h2 className="t-h2 mt-8">What they need</h2>
            <p className="mt-2 text-[17px] leading-relaxed text-deep">{r.detail}</p>
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-hairline p-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-canvas"><Building2 size={22} /></span>
              <div className="min-w-0 flex-1">
                <p className="t-h3">{member ? `${r.buyerType === "Wholesaler" ? "Shree Ganesh Traders" : "Verified buyer"}` : `${r.buyerType} in ${r.city}`}</p>
                <p className="t-small flex items-center gap-1 text-gray">{member ? `${r.buyerType} · ${r.city} · GST checked` : <><Lock size={13} />Members see the company name</>}</p>
              </div>
            </div>
            <div className="mt-6">
              <p className="t-small flex justify-between font-semibold"><span>{r.quotes + (done ? 1 : 0)} quotes so far</span><span className="text-gray">Buyer picks from up to 15</span></p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-wash">
                <motion.div className="h-full rounded-full bg-coral" initial={{ width: 0 }} animate={{ width: `${((r.quotes + (done ? 1 : 0)) / 15) * 100}%` }} transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 }} />
              </div>
            </div>
          </div>
          <aside className="hidden lg:block">
            <div className="sticky top-[152px] rounded-[24px] border border-hairline p-6 shadow-[0_6px_16px_rgb(0_0_0/0.12)]">
              <p className="t-small text-gray">Order worth about</p>
              <p className="num text-[30px] font-bold tracking-tight">{r.budget}</p>
              <button type="button" className={`btn btn-lg btn-block mt-5 ${done ? "btn-soft" : "btn-coral"}`} disabled={done} onClick={() => openQuote(r.id)}>{done ? "Quote sent" : "Send quote"}</button>
              <p className="t-small mt-3 text-center text-gray">{member ? "Included in your membership" : "Needs BnS membership"}</p>
            </div>
          </aside>
        </div>
        {similar.length > 0 && (
          <section className="mt-14 border-t border-hairline pt-10">
            <Head title="Similar requirements" />
            <Rail label="similar requirements">{similar.map((x) => <RequirementCard key={x.id} r={x} className="w-[300px] md:w-[360px]" />)}</Rail>
          </section>
        )}
      </div>
      <div className="fixed inset-x-0 bottom-[var(--tab-h)] z-40 flex items-center gap-4 border-t border-hairline bg-white px-5 py-3 lg:hidden">
        <div className="flex-1"><p className="num text-[17px] font-bold">{r.budget}</p><p className="t-micro text-gray">{r.qty} · {r.daysLeft} days left</p></div>
        <button type="button" className={`btn ${done ? "btn-soft" : "btn-coral"}`} disabled={done} onClick={() => openQuote(r.id)}>{done ? "Quote sent" : "Send quote"}</button>
      </div>
    </main>
  );
}

/* ── Post a requirement, with a live preview ────────────────────────── */
const WHEN = [["7", "1 week"], ["14", "2 weeks"], ["30", "1 month"]] as const;

export function PostRequirement() {
  const router = useRouter();
  const { requireAuth, addRequirement, user, addPost } = useApp();
  const [title, setTitle] = useState("");
  const [sector, setSector] = useState<Sector>("food");
  const [qty, setQty] = useState("");
  const [unit, setUnit] = useState("kg");
  const [to, setTo] = useState("");
  const [days, setDays] = useState("14");
  const [budget, setBudget] = useState("");
  const [detail, setDetail] = useState("");
  const [done, setDone] = useState<Requirement | null>(null);

  /* Prefill from the home page quote box: ?what=...&qty=... */
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const what = q.get("what")?.trim();
    const amount = q.get("qty")?.trim();
    if (what) {
      setTitle(what);
      const w = what.toLowerCase();
      if (/pouch|carton|box|label|laminate|tray|packing|bottle/.test(w)) setSector("packaging");
      else if (/shaft|cast|cnc|bush|flange|turn|en\d|gear|machin|sheet|weld/.test(w)) setSector("machining");
    }
    if (amount) {
      const n = amount.replace(/[^\d.]/g, "");
      if (n) setQty(n);
      const u = amount.replace(/[\d.,\s]/g, "").toLowerCase();
      if (/pc|piece|nos/.test(u)) setUnit("pcs"); else if (/carton/.test(u)) setUnit("cartons"); else if (/box/.test(u)) setUnit("boxes");
    }
  }, []);

  const draft: Requirement = {
    id: `my-${Date.now()}`, sector, title: title.trim() || "What you need", buyerType: "Buyer", city: user?.city.split(",")[0] ?? "Your city",
    qty: qty ? `${Number(qty).toLocaleString("en-IN")} ${unit}` : "Quantity", detail: detail.trim(), deliverTo: to.trim() || "City", daysLeft: Number(days),
    budget: budget ? `₹${Number(budget).toLocaleString("en-IN")}` : "Open", quotes: 0, posted: "Just now", img: SECTOR_IMG[sector],
  };
  const ok = title.trim().length > 3 && Number(qty) > 0 && to.trim().length > 1;

  const submit = () => requireAuth("Join free to post your requirement. We keep what you typed.", () => {
    addRequirement(draft);
    setDone(draft);
  });

  if (done) {
    return (
      <main className="page grid place-items-center px-6">
        <div className="relative w-full max-w-md py-16 text-center">
          <Confetti n={34} />
          <div className="flex justify-center"><Tick size={84} /></div>
          <h1 className="t-h1 mt-6">Your requirement is live</h1>
          <p className="t-body mt-2 text-gray">We sent it to <span className="font-semibold text-ink">14 {SECTOR_LABEL[done.sector].toLowerCase()} makers</span> who fit. Quotes land in Messages.</p>
          <div className="mt-8 text-left"><RequirementCard r={done} mine /></div>
          <div className="mt-8 flex flex-col gap-3">
            <button type="button" className="btn btn-coral btn-lg" onClick={() => router.push("/requirements")}>See it on the board</button>
            <button type="button" className="btn btn-line btn-lg" onClick={() => { addPost({ id: `me-${Date.now()}`, kind: "text", person: "me", time: "now", text: `Looking for: ${done.title}. ${done.qty}, deliver to ${done.deliverTo}. DM me with your best price.`, likes: 0, comments: 0, community: done.sector === "machining" ? "cnc" : done.sector }); toast("Shared in Socials"); router.push("/socials"); }}>Share in Socials</button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-dvh pb-28 lg:pb-16">
      <div className="sticky top-0 z-40 flex h-14 items-center gap-2 border-b border-hairline bg-white/95 px-2 backdrop-blur-md lg:hidden">
        <button type="button" className="icon-btn" onClick={() => router.back()} aria-label="Back"><ArrowLeft size={20} /></button>
        <h1 className="t-h3">Post a requirement</h1>
      </div>
      <div className="wrap grid gap-10 pt-6 lg:grid-cols-[1fr_400px] lg:gap-16 lg:pt-10">
        <form className="min-w-0 max-w-[640px]" onSubmit={(e) => { e.preventDefault(); if (ok) submit(); }}>
          <h1 className="t-h1 hidden lg:block">Post a requirement</h1>
          <p className="t-body text-gray lg:mt-2">Free. Makers who fit get it straight away and quote within hours.</p>

          <label className="label mt-8" htmlFor="rq-t">What do you need?</label>
          <input id="rq-t" className="field" placeholder="Printed pouches for roasted makhana" value={title} onChange={(e) => setTitle(e.target.value)} autoFocus />

          <p className="label mt-6">Sector</p>
          <div className="flex flex-wrap gap-2">
            {(["food", "packaging", "machining"] as const).map((s) => (
              <button key={s} type="button" className="chip" aria-pressed={sector === s} onClick={() => setSector(s)}><i className="dot" data-s={s} />{SECTOR_LABEL[s]}</button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-[1fr_120px] gap-3">
            <div><label className="label" htmlFor="rq-q">Quantity</label><input id="rq-q" inputMode="numeric" className="field num" placeholder="500" value={qty} onChange={(e) => setQty(e.target.value.replace(/\D/g, ""))} /></div>
            <div><label className="label" htmlFor="rq-u">Unit</label>
              <select id="rq-u" className="field" value={unit} onChange={(e) => setUnit(e.target.value)}>{["kg", "pcs", "cartons", "boxes", "tonnes"].map((u) => <option key={u}>{u}</option>)}</select></div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div><label className="label" htmlFor="rq-to">Deliver to</label><input id="rq-to" className="field" placeholder="Indore" value={to} onChange={(e) => setTo(e.target.value)} /></div>
            <div><label className="label" htmlFor="rq-b">Budget <span className="font-normal text-gray">Optional</span></label>
              <div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold">₹</span><input id="rq-b" inputMode="numeric" className="field num !pl-8" placeholder="80,000" value={budget} onChange={(e) => setBudget(e.target.value.replace(/\D/g, ""))} /></div></div>
          </div>

          <p className="label mt-6">Need quotes within</p>
          <div className="flex gap-2">{WHEN.map(([v, l]) => <button key={v} type="button" className="chip" aria-pressed={days === v} onClick={() => setDays(v)}>{l}</button>)}</div>

          <label className="label mt-6" htmlFor="rq-d">Details <span className="font-normal text-gray">Optional</span></label>
          <textarea id="rq-d" className="field" placeholder="Pack sizes, material, drawing, quality checks…" value={detail} onChange={(e) => setDetail(e.target.value)} />

          <div className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-white px-5 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 lg:static lg:mt-8 lg:border-0 lg:p-0">
            <button type="submit" className="btn btn-coral btn-lg btn-block lg:w-auto" disabled={!ok}>Post requirement</button>
          </div>
        </form>

        <aside className="order-first lg:order-none">
          <div className="lg:sticky lg:top-[152px]">
            <p className="t-micro mb-2 font-bold uppercase tracking-wide text-gray">Makers will see</p>
            <motion.div layout transition={{ duration: 0.25, ease: EASE_OUT }}>
              <RequirementCard r={draft} mine />
            </motion.div>
          </div>
        </aside>
      </div>
    </main>
  );
}
