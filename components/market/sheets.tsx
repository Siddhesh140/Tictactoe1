"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { BadgeCheck, Check, Lock } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/lib/store";
import { inr, PLANS, productById, reqById, storeById } from "@/lib/data";
import { Confetti, EASE_OUT, Sheet, Stepper, Tick } from "@/components/ui/kit";

const stepFor = (moq: number) => (moq >= 1000 ? 500 : moq >= 100 ? 50 : moq >= 20 ? 5 : 1);
const EXTRAS = ["Send samples first", "Private label", "Monthly repeat order", "Need GST invoice"];

/* ── Enquiry: quantity and a note, nothing else ─────────────────────── */
export function EnquirySheet() {
  const { sheet, closeSheet, user, requireAuth, sendEnquiry, fly } = useApp();
  const router = useRouter();
  const p = sheet?.kind === "enquiry" ? productById(sheet.productId) : undefined;
  const [qty, setQty] = useState(0);
  const [extras, setExtras] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);
  const thumb = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!p) return;
    setQty(p.moq); setExtras([]); setNote(""); setSent(false);
  }, [p]);

  if (!p) return <Sheet open={false} onClose={closeSheet} label="Get quote">{null}</Sheet>;
  const st = storeById(p.store);
  const text = [`Hi, I need ${qty.toLocaleString("en-IN")} ${p.moqUnit} of ${p.name}. Please share your best price and delivery date.`, ...extras, note.trim()].filter(Boolean).join("\n");

  const deliver = (rect?: DOMRect) => {
    const id = sendEnquiry({ store: p.store, product: p.id, text });
    fly(p.img, rect ?? new DOMRect(innerWidth / 2 - 28, innerHeight / 2 - 28, 56, 56));
    toast(`Enquiry sent to ${st.name}`, { description: `They reply in about ${st.reply}.`, action: { label: "Open chat", onClick: () => router.push(`/messages/${id}`) } });
  };

  const send = () => {
    if (!user) {
      requireAuth("Join free to send your enquiry. It takes a minute and we keep what you typed.", () => deliver());
      return;
    }
    setSent(true);
    const rect = thumb.current?.getBoundingClientRect();
    setTimeout(() => { closeSheet(); deliver(rect); }, 520);
  };

  return (
    <Sheet open={!!p} onClose={closeSheet} label={`Get a quote for ${p.name}`}>
      <h2 className="t-h2 pr-10">Get a quote</h2>
      <div className="mt-5 flex items-center gap-4">
        <div ref={thumb} className="relative size-16 shrink-0 overflow-hidden rounded-[14px] bg-canvas">
          <Image src={p.img} alt="" fill sizes="64px" className="object-cover" />
        </div>
        <div className="min-w-0">
          <p className="t-h3 truncate">{p.name}</p>
          <p className="t-small flex items-center gap-1 truncate text-gray"><BadgeCheck size={14} className="shrink-0 text-ok" />{st.name} · replies in {st.reply}</p>
          <p className="t-small font-semibold">{p.price === null ? "Price on quote" : `${inr(p.price)} / ${p.unit}`}</p>
        </div>
      </div>
      <div className="mt-6"><Stepper value={qty} onChange={setQty} min={p.moq} step={stepFor(p.moq)} unit={p.moqUnit} /></div>
      <p className="t-small mt-2 text-gray">Minimum order {p.moq.toLocaleString("en-IN")} {p.moqUnit}.{p.price !== null && <> About <span className="num font-semibold text-ink">{inr(Math.round(p.price * qty))}</span> before tax.</>}</p>
      <fieldset className="mt-6">
        <legend className="label">Add to your message</legend>
        <div className="flex flex-wrap gap-2">
          {EXTRAS.map((e) => {
            const on = extras.includes(e);
            return (
              <button key={e} type="button" className="chip" aria-pressed={on} onClick={() => setExtras((x) => (on ? x.filter((y) => y !== e) : [...x, e]))}>
                {on && <Check size={14} strokeWidth={3} />}{e}
              </button>
            );
          })}
        </div>
      </fieldset>
      <label className="label mt-6" htmlFor="enq-note">Anything else? <span className="font-normal text-gray">Optional</span></label>
      <textarea id="enq-note" className="field" rows={2} placeholder="Size, pack, delivery city…" value={note} onChange={(e) => setNote(e.target.value)} />
      <button type="button" onClick={send} disabled={sent} className={`btn btn-lg btn-block mt-6 ${sent ? "!bg-ok text-white !opacity-100" : "btn-coral"}`}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={sent ? "s" : "n"} className="flex items-center gap-2" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }}>
            {sent ? <><Check size={20} strokeWidth={3} />Sent</> : `Send enquiry to ${st.name.split(" ")[0]}`}
          </motion.span>
        </AnimatePresence>
      </button>
      <p className="t-micro mt-3 text-center text-gray">Free. BnS takes no commission on the order.</p>
    </Sheet>
  );
}

/* ── Quote on a requirement, with a soft membership gate ────────────── */
export function QuoteSheet() {
  const { sheet, closeSheet, user, member, requireAuth, becomeMember, markQuoted, openQuote } = useApp();
  const r = sheet?.kind === "quote" ? reqById(sheet.reqId) : undefined;
  const [plan, setPlan] = useState("one");
  const [paying, setPaying] = useState(false);
  const [stage, setStage] = useState<"form" | "done">("form");
  const [price, setPrice] = useState("");
  const [lead, setLead] = useState("10");
  const [note, setNote] = useState("");

  const reopen = useRef(openQuote);
  reopen.current = openQuote;
  const signedIn = !!user;
  useEffect(() => {
    if (!r) return;
    if (!signedIn) { const id = r.id; requireAuth("Join free to quote on requirements.", () => reopen.current(id)); return; }
    setStage("form"); setPrice(""); setNote(""); setPaying(false);
  }, [r, signedIn, requireAuth]);

  const open = !!r && !!user;
  const body = () => {
    if (!r) return null;
    if (!member) {
      const chosen = PLANS.find((p) => p.id === plan)!;
      return (
        <div>
          <span className="grid size-12 place-items-center rounded-full bg-coral-soft text-coral"><Lock size={20} /></span>
          <h2 className="t-h2 mt-4">Quoting needs membership</h2>
          <p className="t-body mt-2 text-gray">{r.quotes} sellers have quoted on this one. Members can quote on every requirement and see who posted it.</p>
          <div className="mt-6 space-y-3" role="radiogroup" aria-label="Plan">
            {PLANS.map((p) => (
              <button key={p.id} type="button" role="radio" aria-checked={plan === p.id} onClick={() => setPlan(p.id)}
                className="press relative block w-full rounded-2xl p-4 text-left">
                {plan === p.id && <motion.span layoutId="plan-ring" className="absolute inset-0 rounded-2xl border-2 border-ink" transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
                <span className={`absolute inset-0 rounded-2xl border ${plan === p.id ? "border-transparent" : "border-hairline"}`} />
                <span className="relative flex items-start justify-between gap-3">
                  <span>
                    <span className="t-h3 flex items-center gap-2">{p.name}{p.best && <span className="pill-soft pill-coral">Best value</span>}</span>
                    <span className="t-small block text-gray">{p.term} · {p.per}</span>
                  </span>
                  <span className="num text-[19px] font-bold">{inr(p.price)}</span>
                </span>
              </button>
            ))}
          </div>
          <button type="button" className="btn btn-coral btn-lg btn-block mt-6" disabled={paying}
            onClick={() => { setPaying(true); setTimeout(() => { becomeMember(); setPaying(false); toast(`Welcome to ${chosen.name}`, { description: "You can quote on every requirement now." }); }, 1100); }}>
            {paying ? <motion.span className="size-5 rounded-full border-2 border-white/40 border-t-white" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.7, ease: "linear" }} /> : `Get ${chosen.name} for ${inr(chosen.price)}`}
          </button>
          <p className="t-micro mt-3 text-center text-gray">Preview only. No payment is taken.</p>
        </div>
      );
    }
    if (stage === "done") {
      return (
        <div className="relative flex flex-col items-center py-6 text-center">
          <Confetti />
          <Tick />
          <h2 className="t-h2 mt-5">Quote sent</h2>
          <p className="t-body mt-2 max-w-[22em] text-gray">The buyer sees your price next to {r.quotes} others. You get a message when they reply.</p>
          <button type="button" className="btn btn-dark btn-lg btn-block mt-7" onClick={closeSheet}>Done</button>
        </div>
      );
    }
    const n = Number(price);
    return (
      <form onSubmit={(e) => { e.preventDefault(); if (n > 0) { markQuoted(r.id); setStage("done"); } }}>
        <h2 className="t-h2 pr-10">Send a quote</h2>
        <p className="t-small mt-1 text-gray">{r.title} · {r.qty}</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div>
            <label className="label" htmlFor="q-price">Price per unit</label>
            <div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold">₹</span>
              <input id="q-price" inputMode="decimal" className="field num !pl-8" placeholder="0" value={price} onChange={(e) => setPrice(e.target.value.replace(/[^\d.]/g, ""))} autoFocus /></div>
          </div>
          <div>
            <label className="label" htmlFor="q-lead">Delivery in</label>
            <div className="relative"><input id="q-lead" inputMode="numeric" className="field num !pr-14" value={lead} onChange={(e) => setLead(e.target.value.replace(/\D/g, ""))} />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray">days</span></div>
          </div>
        </div>
        <label className="label mt-5" htmlFor="q-note">Note to the buyer</label>
        <textarea id="q-note" className="field" rows={3} placeholder="Packing, payment terms, samples…" value={note} onChange={(e) => setNote(e.target.value)} />
        <div className="mt-5 rounded-2xl bg-canvas p-4">
          <p className="t-micro font-semibold uppercase tracking-wide text-gray">The buyer sees</p>
          <p className="mt-1 text-[17px]"><span className="num font-bold">{n > 0 ? inr(n) : "₹–"}</span> per unit · {lead || "–"} days</p>
          {note && <p className="t-small mt-1 line-clamp-2 text-deep">{note}</p>}
        </div>
        <button type="submit" className="btn btn-coral btn-lg btn-block mt-5" disabled={!(n > 0)}>Send quote</button>
      </form>
    );
  };

  return (
    <Sheet open={open} onClose={closeSheet} label="Send a quote">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div key={`${member}-${stage}`} initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -32 }} transition={{ duration: 0.26, ease: EASE_OUT }}>
          {body()}
        </motion.div>
      </AnimatePresence>
    </Sheet>
  );
}
