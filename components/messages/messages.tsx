"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, BadgeCheck, CalendarDays, Check, FileText, MessageCircle, Plus, Send, Store as StoreIcon } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/lib/store";
import { inr, personForStore, productById, storeById, type Msg, type Thread } from "@/lib/data";
import { Avatar, EASE_OUT, useMedia } from "@/components/ui/kit";

export function Inbox({ activeId }: { activeId?: string }) {
  const { threads, user, requireAuth, ready } = useApp();
  const desk = useMedia("(min-width: 1024px)");
  const active = threads.find((t) => t.id === activeId);
  const showList = desk || !activeId;

  if (ready && !user) {
    return (
      <main className="page grid place-items-center px-6 text-center">
        <div className="max-w-sm py-24">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-canvas"><MessageCircle size={28} /></span>
          <h1 className="t-h1 mt-5">Your deals live here</h1>
          <p className="t-body mt-2 text-gray">Every enquiry becomes a chat with the maker, with quotes and meetings inside it.</p>
          <button type="button" className="btn btn-coral btn-lg mt-6" onClick={() => requireAuth("Join free to see your messages.")}>Join free</button>
          <Link href="/search" className="tlink t-small mt-4 block">Browse products first</Link>
        </div>
      </main>
    );
  }

  return (
    <main className={`lg:mx-auto lg:max-w-[1360px] lg:px-10 lg:grid lg:h-[calc(100dvh-128px)] lg:grid-cols-[380px_1fr] lg:gap-0 lg:pb-0 ${activeId ? "" : "pb-[calc(var(--tab-h)+32px)]"}`}>
      {showList && (
        <section className="min-w-0 lg:overflow-y-auto lg:border-r lg:border-hairline lg:pr-4">
          <div className="sticky top-0 z-30 flex h-14 items-center justify-between bg-white/95 px-4 backdrop-blur-md lg:static lg:h-auto lg:px-0 lg:pb-4 lg:pt-8">
            <h1 className="t-h1 !text-[24px] lg:!text-[28px]">Messages</h1>
          </div>
          <ul className="px-2 lg:px-0">
            {threads.map((t) => <ThreadRow key={t.id} t={t} active={t.id === activeId} />)}
          </ul>
          {threads.length === 0 && <p className="t-body px-4 py-10 text-gray">No messages yet. Ask a maker for a quote to start one.</p>}
        </section>
      )}
      {active ? <ThreadView t={active} /> : desk && (
        <div className="grid place-items-center text-center">
          <div><MessageCircle size={36} className="mx-auto text-hairline" /><p className="t-body mt-3 text-gray">Pick a chat</p></div>
        </div>
      )}
      {activeId && !active && ready && <div className="p-10 text-center text-gray">This chat is gone. <Link href="/messages" className="tlink">Back to messages</Link></div>}
    </main>
  );
}

function preview(m: Msg) {
  if (m.type === "text") return m.text;
  if (m.type === "quote") return `Quote: ${inr(m.price)} × ${m.qty}`;
  return m.picked ? `Meeting on ${m.picked}` : "Proposed a meeting";
}

function ThreadRow({ t, active }: { t: Thread; active: boolean }) {
  const st = storeById(t.store);
  const p = t.product ? productById(t.product) : undefined;
  const last = t.msgs[t.msgs.length - 1];
  return (
    <li>
      <Link href={`/messages/${t.id}`} className={`press relative flex items-center gap-3 rounded-2xl p-3 transition-colors ${active ? "bg-canvas" : "hover:bg-canvas"}`}>
        <span className="relative shrink-0">
          {p ? <span className="relative block size-14 overflow-hidden rounded-[14px] bg-canvas"><Image src={p.img} alt="" fill sizes="56px" className="object-cover" /></span> : <Avatar name={st.name} tone={st.kind} size={56} />}
          <Avatar name={personForStore(st.id)?.name ?? st.name} tone={st.kind} size={24} className="absolute -bottom-1 -right-1 ring-2 ring-white" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center justify-between gap-2"><span className={`t-small truncate ${t.unread ? "font-bold" : "font-semibold"}`}>{st.name}</span><span className="t-micro shrink-0 text-gray">{last?.time}</span></span>
          {p && <span className="t-micro block truncate text-gray">{p.name}</span>}
          <span className={`t-small block truncate ${t.unread ? "font-semibold text-ink" : "text-gray"}`}>{last?.from === "me" ? "You: " : ""}{last ? preview(last) : ""}</span>
        </span>
        {t.unread > 0 && <span className="grid size-5 shrink-0 place-items-center rounded-full bg-coral text-[11px] font-bold text-white">{t.unread}</span>}
      </Link>
    </li>
  );
}

const DEMO_REPLIES = ["Noted. I will check with the floor and confirm today.", "Yes, we can do that. Sharing photos of the last batch.", "Can we do a quick call tomorrow?"];

function ThreadView({ t }: { t: Thread }) {
  const router = useRouter();
  const { sendMessage, updateMessage, markRead } = useApp();
  const st = storeById(t.store);
  const owner = personForStore(st.id);
  const p = t.product ? productById(t.product) : undefined;
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const [tools, setTools] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const replyN = useRef(0);

  useEffect(() => { markRead(t.id); }, [t.id, t.msgs.length, markRead]);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [t.msgs.length, typing]);

  const send = (text: string) => {
    sendMessage(t.id, { from: "me", type: "text", text });
    setDraft("");
    setTimeout(() => setTyping(true), 500);
    setTimeout(() => { setTyping(false); sendMessage(t.id, { from: "them", type: "text", text: DEMO_REPLIES[replyN.current++ % DEMO_REPLIES.length] }); }, 2200);
  };

  return (
    <section className="fixed inset-0 z-[55] flex flex-col bg-white lg:static lg:z-auto lg:min-h-0">
      <header className="flex h-16 shrink-0 items-center gap-3 border-b border-hairline px-2 lg:px-6">
        <button type="button" className="icon-btn lg:hidden" onClick={() => router.push("/messages")} aria-label="Back"><ArrowLeft size={20} /></button>
        <Avatar name={owner?.name ?? st.name} tone={st.kind} size={40} />
        <div className="min-w-0 flex-1">
          <p className="t-small flex items-center gap-1 font-semibold"><span className="truncate">{st.name}</span><BadgeCheck size={15} className="shrink-0 text-ok" /></p>
          <p className="t-micro text-gray">{owner?.name} · replies in {st.reply}</p>
        </div>
        <Link href={`/store/${st.id}`} className="btn btn-sm btn-line"><StoreIcon size={15} /><span className="hidden sm:inline">Store</span></Link>
      </header>

      {p && (
        <Link href={`/p/${p.id}`} className="mx-3 mt-3 flex shrink-0 items-center gap-3 rounded-2xl bg-canvas p-2.5 lg:mx-6">
          <span className="relative size-11 shrink-0 overflow-hidden rounded-xl"><Image src={p.img} alt="" fill sizes="44px" className="object-cover" /></span>
          <span className="min-w-0 flex-1"><span className="t-small block truncate font-semibold">{p.name}</span><span className="t-micro text-gray">{p.price !== null ? `${inr(p.price)} / ${p.unit}` : "Price on quote"} · Min {p.moq.toLocaleString("en-IN")}</span></span>
          <span className="t-micro shrink-0 font-semibold underline">View</span>
        </Link>
      )}

      <div className="flex-1 overflow-y-auto px-3 py-4 lg:px-6">
        <p className="t-micro mb-4 text-center text-gray">Chats on BnS are between you and the maker. BnS takes no commission.</p>
        <ul className="space-y-2">
          <AnimatePresence initial={false}>
            {t.msgs.map((m) => (
              <motion.li key={m.id} layout="position" className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}
                initial={{ opacity: 0, y: 12, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 420, damping: 30 }}
                style={{ originX: m.from === "me" ? 1 : 0 }}>
                <Bubble m={m} t={t}
                  onAccept={() => { updateMessage(t.id, m.id, { status: "accepted" }); sendMessage(t.id, { from: "me", type: "text", text: "Quote accepted. Please send the proforma invoice." }); toast("Quote accepted", { description: "Ask for the PO format in the chat." }); }}
                  onRevise={() => { updateMessage(t.id, m.id, { status: "revise" }); setDraft("Can you do a better price at this quantity?"); }}
                  onPick={(slot) => { updateMessage(t.id, m.id, { picked: slot }); sendMessage(t.id, { from: "me", type: "text", text: `${slot} works for me.` }); toast("Meeting booked", { description: `${slot} with ${owner?.name}` }); }} />
              </motion.li>
            ))}
          </AnimatePresence>
          <AnimatePresence>
            {typing && (
              <motion.li className="flex" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
                <span className="flex gap-1 rounded-2xl rounded-bl-md bg-canvas px-4 py-3">
                  {[0, 1, 2].map((i) => <motion.i key={i} className="size-2 rounded-full bg-gray" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.12 }} />)}
                </span>
              </motion.li>
            )}
          </AnimatePresence>
        </ul>
        <div ref={end} className="h-2" />
      </div>

      <div className="shrink-0 border-t border-hairline px-3 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 lg:px-6">
        <AnimatePresence>
          {tools && (
            <motion.div className="flex gap-2 overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }}>
              <button type="button" className="chip mb-3" onClick={() => { sendMessage(t.id, { from: "me", type: "meeting", slots: ["Tomorrow 11:00", "Tomorrow 15:00", "Fri 10:30"] }); setTools(false); }}><CalendarDays size={15} />Propose a meeting</button>
              <button type="button" className="chip mb-3" onClick={() => { send("Please share your price list and catalogue."); setTools(false); }}><FileText size={15} />Ask for catalogue</button>
            </motion.div>
          )}
        </AnimatePresence>
        <form className="flex items-end gap-2" onSubmit={(e) => { e.preventDefault(); if (draft.trim()) send(draft.trim()); }}>
          <motion.button type="button" className="icon-btn icon-btn-line" onClick={() => setTools((v) => !v)} animate={{ rotate: tools ? 45 : 0 }} transition={{ duration: 0.2 }} aria-label="More actions"><Plus size={20} /></motion.button>
          <textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={1} placeholder="Message"
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); if (draft.trim()) send(draft.trim()); } }}
            className="max-h-32 min-h-11 min-w-0 flex-1 resize-none rounded-[22px] border border-hairline px-4 py-2.5 text-[16px] outline-none focus:border-ink" />
          <motion.button type="submit" className="grid size-11 shrink-0 place-items-center rounded-full bg-coral text-white disabled:bg-wash disabled:text-gray" disabled={!draft.trim()} whileTap={{ scale: 0.9 }} aria-label="Send"><Send size={18} /></motion.button>
        </form>
      </div>
    </section>
  );
}

function Bubble({ m, t, onAccept, onRevise, onPick }: { m: Msg; t: Thread; onAccept: () => void; onRevise: () => void; onPick: (s: string) => void }) {
  const me = m.from === "me";
  if (m.type === "text") {
    return (
      <div className={`max-w-[80%] whitespace-pre-line rounded-[20px] px-4 py-2.5 text-[15px] leading-snug ${me ? "rounded-br-md bg-ink text-white" : "rounded-bl-md bg-canvas"}`}>
        {m.text}<span className={`ml-2 inline-block translate-y-0.5 text-[11px] ${me ? "text-white/60" : "text-gray"}`}>{m.time}</span>
      </div>
    );
  }
  if (m.type === "quote") {
    const p = t.product ? productById(t.product) : undefined;
    return (
      <div className="w-[300px] max-w-[85%] overflow-hidden rounded-[20px] border border-hairline bg-white">
        <div className="flex items-center justify-between bg-canvas px-4 py-2.5"><span className="t-micro font-bold uppercase tracking-wide">Quote</span><span className="t-micro text-gray">{m.time}</span></div>
        <div className="p-4">
          {p && <p className="t-small truncate text-gray">{p.name}</p>}
          <p className="mt-1 flex items-baseline gap-2"><span className="num text-[26px] font-bold tracking-tight">{inr(m.price)}</span><span className="t-small text-gray">/ {m.unit}</span></p>
          <dl className="t-small mt-3 space-y-1.5">
            <div className="flex justify-between"><dt className="text-gray">Quantity</dt><dd className="num font-semibold">{m.qty.toLocaleString("en-IN")}</dd></div>
            <div className="flex justify-between"><dt className="text-gray">Delivery</dt><dd className="font-semibold">{m.lead}</dd></div>
            <div className="flex justify-between border-t border-hairline pt-1.5"><dt className="font-semibold">Total before tax</dt><dd className="num font-bold">{inr(m.price * m.qty)}</dd></div>
          </dl>
          <AnimatePresence mode="wait" initial={false}>
            {m.status === "open" && !me ? (
              <motion.div key="open" className="mt-4 flex gap-2" exit={{ opacity: 0, y: -6 }}>
                <button type="button" className="btn btn-sm btn-dark flex-1" onClick={onAccept}><Check size={15} strokeWidth={3} />Accept</button>
                <button type="button" className="btn btn-sm btn-line flex-1" onClick={onRevise}>Ask to revise</button>
              </motion.div>
            ) : (
              <motion.p key={m.status} className={`t-small mt-4 flex items-center justify-center gap-1.5 rounded-xl py-2 font-semibold ${m.status === "accepted" ? "bg-ok-soft text-ok" : "bg-canvas text-deep"}`} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 26 }}>
                {m.status === "accepted" ? <><Check size={15} strokeWidth={3} />Accepted</> : "Revision asked"}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }
  return (
    <div className="w-[300px] max-w-[85%] rounded-[20px] border border-hairline bg-white p-4">
      <p className="t-small flex items-center gap-2 font-semibold"><CalendarDays size={16} />{me ? "You proposed a meeting" : "Pick a time for a call"}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {m.slots.map((s) => {
          const on = m.picked === s;
          return (
            <button key={s} type="button" disabled={!!m.picked || me} onClick={() => onPick(s)} className="chip relative disabled:cursor-default" data-on={on}
              style={{ opacity: m.picked && !on ? 0.4 : 1 }}>
              {on && <Check size={14} strokeWidth={3} />}{s}
            </button>
          );
        })}
      </div>
      {m.picked && <p className="t-micro mt-3 text-gray">Booked. A video link is shared 10 minutes before.</p>}
    </div>
  );
}
