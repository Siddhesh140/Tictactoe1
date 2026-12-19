"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { BarChart3, Check, ImageIcon, Plus, Send, X } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/lib/store";
import { COMMUNITIES, PEOPLE, PHOTO_CHOICES, POSTS, REQUIREMENTS, STORIES, personById, storeById, type Post } from "@/lib/data";
import { Avatar, EASE_OUT, Sheet, Tabs, Wordmark } from "@/components/ui/kit";
import { PersonRow } from "@/components/cards/cards";
import { PostCard } from "./post";
import { MeButton } from "@/components/shell/shell";

type Tab = "foryou" | "following" | "communities" | "people";

export function Socials() {
  const { myPosts, following, user, requireAuth } = useApp();
  const [tab, setTab] = useState<Tab>("foryou");
  const [story, setStory] = useState<number | null>(null);
  const [compose, setCompose] = useState(false);
  const all = [...myPosts, ...POSTS];
  const feed = tab === "following" ? all.filter((p) => p.person === "me" || following.includes(personById(p.person)?.store ?? "")) : all;

  return (
    <main className="page bg-canvas">
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md lg:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <h1 className="flex items-baseline gap-2"><Wordmark className="text-[22px]" /><span className="text-[20px] font-bold tracking-tight">Socials</span></h1>
          <span className="flex items-center gap-2"><button type="button" className="icon-btn bg-ink text-white hover:!bg-black" aria-label="New post" onClick={() => requireAuth("Join free to post in Socials.", () => setCompose(true))}><Plus size={20} /></button><MeButton /></span>
        </div>
      </div>
      <div className="wrap grid gap-8 pt-2 lg:grid-cols-[minmax(0,620px)_320px] lg:justify-center lg:pt-8">
        <div className="min-w-0">
          <Stories onOpen={setStory} onAdd={() => requireAuth("Join free to post a story.", () => setCompose(true))} />
          <div className="sticky top-14 z-30 -mx-[var(--gutter)] bg-canvas/95 px-[var(--gutter)] pt-3 backdrop-blur-md lg:top-[128px]">
            <Tabs id="soc" value={tab} onChange={setTab} options={[{ key: "foryou", label: "For you" }, { key: "following", label: "Following" }, { key: "communities", label: "Communities" }, { key: "people", label: "People" }]} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={{ duration: 0.22, ease: EASE_OUT }} className="pt-4">
              {(tab === "foryou" || tab === "following") && (
                <>
                  <button type="button" onClick={() => requireAuth("Join free to post in Socials.", () => setCompose(true))} className="press mb-4 flex w-full items-center gap-3 rounded-[24px] bg-white p-3 pr-4 text-left ring-1 ring-black/[0.06]">
                    <Avatar name={user?.company ?? "You"} tone="me" size={44} />
                    <span className="flex-1 text-[15px] text-gray">Share an update or ask other owners</span>
                    <span className="flex gap-1 text-gray"><ImageIcon size={20} /><BarChart3 size={20} /></span>
                  </button>
                  <motion.ul layout className="space-y-4">
                    <AnimatePresence initial={false}>
                      {feed.map((p) => (
                        <motion.li key={p.id} layout initial={{ opacity: 0, y: -16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 380, damping: 32 }}>
                          <PostCard post={p} />
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </motion.ul>
                  {feed.length === 0 && (
                    <div className="rounded-[24px] bg-white p-8 text-center">
                      <h2 className="t-h2">Follow a few makers</h2>
                      <p className="t-body mt-2 text-gray">Their posts show up here.</p>
                      <button type="button" className="btn btn-dark mt-5" onClick={() => setTab("people")}>Find people</button>
                    </div>
                  )}
                </>
              )}
              {tab === "communities" && <Communities />}
              {tab === "people" && (
                <div className="space-y-4 rounded-[24px] bg-white p-5">
                  {PEOPLE.map((p) => <PersonRow key={p.id} name={p.name} sub={`${p.role}, ${storeById(p.store!).name} · ${p.city}`} tone={p.tone} storeId={p.store} />)}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <aside className="hidden space-y-5 lg:block">
          <div className="sticky top-[152px] space-y-5">
            <div className="rounded-[24px] bg-white p-5">
              <h2 className="t-h3">People to follow</h2>
              <div className="mt-4 space-y-4">
                {PEOPLE.filter((p) => !following.includes(p.store!)).slice(0, 4).map((p) => <PersonRow key={p.id} name={p.name} sub={storeById(p.store!).name} tone={p.tone} storeId={p.store} />)}
              </div>
            </div>
            <div className="rounded-[24px] bg-white p-5">
              <h2 className="t-h3">Hot requirements</h2>
              <ul className="mt-3 divide-y divide-hairline">
                {REQUIREMENTS.slice(0, 3).map((r) => (
                  <li key={r.id}><Link href={`/requirements/${r.id}`} className="group block py-3">
                    <p className="t-small font-semibold group-hover:underline">{r.title}</p>
                    <p className="t-micro text-gray">{r.qty} · {r.quotes} quotes · {r.daysLeft} days left</p>
                  </Link></li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>

      <StoryViewer index={story} onClose={() => setStory(null)} onIndex={setStory} />
      <Composer open={compose} onClose={() => setCompose(false)} onPosted={() => setTab("foryou")} />
    </main>
  );
}

/* ── Stories row ────────────────────────────────────────────────────── */
function Stories({ onOpen, onAdd }: { onOpen: (i: number) => void; onAdd: () => void }) {
  const { seenStories } = useApp();
  return (
    <div className="noscroll -mx-[var(--gutter)] flex gap-3 overflow-x-auto px-[var(--gutter)] py-3">
      <button type="button" onClick={onAdd} className="press flex w-[72px] shrink-0 flex-col items-center gap-1.5">
        <span className="relative grid size-[68px] place-items-center rounded-full border-2 border-dashed border-[#b0b0b0] bg-white"><Plus size={24} /></span>
        <span className="t-micro font-semibold">Your story</span>
      </button>
      {STORIES.map((s, i) => {
        const p = personById(s.person);
        const seen = seenStories.includes(s.id);
        return (
          <button key={s.id} type="button" onClick={() => onOpen(i)} className="press flex w-[72px] shrink-0 flex-col items-center gap-1.5">
            <span className={`grid size-[68px] place-items-center rounded-full p-[2.5px] ${seen ? "ring-seen" : "ring-story"}`}>
              <span className="relative size-full overflow-hidden rounded-full border-[2.5px] border-white bg-canvas">
                <Image src={s.img} alt="" fill sizes="68px" className="object-cover" />
              </span>
            </span>
            <span className={`t-micro w-full truncate text-center ${seen ? "text-gray" : "font-semibold"}`}>{p.name.split(" ")[0]}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ── Story viewer: tap to move, auto-advance, drag down to close ───── */
function StoryViewer({ index, onClose, onIndex }: { index: number | null; onClose: () => void; onIndex: (i: number | null) => void }) {
  const { seeStory, requireAuth, sendEnquiry } = useApp();
  const [reply, setReply] = useState("");
  const [paused, setPaused] = useState(false);
  const s = index !== null ? STORIES[index] : null;
  const next = useCallback(() => { if (index === null) return; if (index < STORIES.length - 1) onIndex(index + 1); else onClose(); }, [index, onIndex, onClose]);
  const prev = () => { if (index) onIndex(index - 1); };

  useEffect(() => {
    if (!s) return;
    seeStory(s.id);
    if (paused) return;
    const t = setTimeout(next, 5000);
    return () => clearTimeout(t);
  }, [s, next, paused, seeStory]);
  useEffect(() => {
    if (index === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  });

  const p = s ? personById(s.person) : null;
  const st = p?.store ? storeById(p.store) : null;
  return (
    <AnimatePresence>
      {s && p && (
        <motion.div className="fixed inset-0 z-[80] grid place-items-center bg-black/90" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.18 } }}>
          <motion.div className="relative h-[100dvh] w-full overflow-hidden bg-black md:h-[min(88dvh,820px)] md:w-auto md:aspect-[9/16] md:rounded-[24px]"
            drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.6 }} onDragEnd={(_, i) => { if (i.offset.y > 120 || i.velocity.y > 500) onClose(); }}
            initial={{ scale: 0.92, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.94, y: 24 }} transition={{ duration: 0.3, ease: EASE_OUT }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={s.id} className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <Image src={s.img} alt="" fill sizes="(min-width: 768px) 460px, 100vw" className="object-cover" priority />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/75 to-transparent" />
            <div className="absolute inset-x-3 top-[calc(10px+env(safe-area-inset-top))] flex gap-1">
              {STORIES.map((x, i) => (
                <span key={x.id} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35">
                  {i < index! && <span className="block h-full w-full bg-white" />}
                  {i === index && <motion.span key={`${x.id}-${paused}`} className="block h-full bg-white" initial={{ width: "0%" }} animate={{ width: paused ? undefined : "100%" }} transition={{ duration: 5, ease: "linear" }} />}
                </span>
              ))}
            </div>
            <div className="absolute inset-x-3 top-[calc(24px+env(safe-area-inset-top))] flex items-center gap-3 text-white">
              <Avatar name={p.name} tone={p.tone} size={36} />
              <div className="min-w-0 flex-1"><p className="t-small font-semibold">{p.name}</p><p className="t-micro text-white/75">{st?.name} · {s.time}</p></div>
              <button type="button" className="grid size-10 place-items-center" onClick={onClose} aria-label="Close"><X size={24} /></button>
            </div>
            <button type="button" className="absolute bottom-32 left-0 top-20 w-1/3" aria-label="Previous story" onClick={prev} onPointerDown={() => setPaused(true)} onPointerUp={() => setPaused(false)} />
            <button type="button" className="absolute bottom-32 right-0 top-20 w-2/3" aria-label="Next story" onClick={next} onPointerDown={() => setPaused(true)} onPointerUp={() => setPaused(false)} />
            <div className="absolute inset-x-4 bottom-[calc(16px+env(safe-area-inset-bottom))] text-white">
              <motion.p key={s.id} className="text-[20px] font-semibold leading-snug" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.3, ease: EASE_OUT }}>{s.caption}</motion.p>
              {st && <Link href={`/store/${st.id}`} className="t-small mt-2 inline-block font-semibold underline underline-offset-2">Visit {st.name}</Link>}
              <form className="mt-4 flex gap-2" onSubmit={(e) => {
                e.preventDefault(); const t = reply.trim(); if (!t || !st) return;
                requireAuth("Join free to reply.", () => { sendEnquiry({ store: st.id, text: `Re your story: ${t}` }); toast(`Sent to ${p.name}`); setReply(""); });
              }}>
                <input value={reply} onChange={(e) => setReply(e.target.value)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} placeholder={`Reply to ${p.name.split(" ")[0]}`}
                  className="h-12 min-w-0 flex-1 rounded-full border border-white/60 bg-transparent px-5 text-[15px] text-white outline-none placeholder:text-white/70 focus:border-white" />
                <button type="submit" className="grid size-12 place-items-center rounded-full bg-white text-ink" aria-label="Send"><Send size={18} /></button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── Communities ────────────────────────────────────────────────────── */
function Communities() {
  const { joined, toggleJoin } = useApp();
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {COMMUNITIES.map((c) => {
        const on = joined.includes(c.id);
        return (
          <li key={c.id} className="overflow-hidden rounded-[28px] bg-white ring-1 ring-black/[0.06]">
            <div className="zoom relative aspect-[16/10] overflow-hidden bg-canvas">
              <Image src={c.img} alt="" fill sizes="(min-width: 640px) 320px, 92vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />
              <div className="absolute bottom-3 left-4 flex -space-x-2">
                {PEOPLE.slice(0, 4).map((p) => <Avatar key={p.id} name={p.name} tone={p.tone} size={28} className="ring-2 ring-white" />)}
              </div>
            </div>
            <div className="flex items-center gap-3 p-4">
              <div className="min-w-0 flex-1">
                <h3 className="t-h3">{c.name}</h3>
                <p className="t-small truncate text-gray">{(c.members + (on ? 1 : 0)).toLocaleString("en-IN")} members · {c.line}</p>
              </div>
              <button type="button" aria-pressed={on} className={`btn btn-sm min-w-[84px] ${on ? "btn-soft" : "btn-coral"}`} onClick={() => { const v = toggleJoin(c.id); if (v) toast(`Joined ${c.name}`); }}>
                {on ? <><Check size={15} strokeWidth={3} />Joined</> : "Join"}
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* ── Composer ───────────────────────────────────────────────────────── */
function Composer({ open, onClose, onPosted }: { open: boolean; onClose: () => void; onPosted: () => void }) {
  const { addPost, user } = useApp();
  const [text, setText] = useState("");
  const [mode, setMode] = useState<"none" | "photo" | "poll">("none");
  const [img, setImg] = useState<string | null>(null);
  const [opts, setOpts] = useState(["", ""]);
  const [community, setCommunity] = useState("food");
  useEffect(() => { if (open) { setText(""); setMode("none"); setImg(null); setOpts(["", ""]); } }, [open]);
  const pollOk = mode !== "poll" || opts.filter((o) => o.trim()).length >= 2;
  const ok = text.trim().length > 2 && pollOk && (mode !== "photo" || !!img);

  const post = () => {
    const base = { id: `me-${Date.now()}`, person: "me", time: "now", text: text.trim(), likes: 0, comments: 0, community };
    const p: Post = mode === "photo" && img ? { ...base, kind: "photo", img } : mode === "poll" ? { ...base, kind: "poll", options: opts.filter((o) => o.trim()).map((label) => ({ label, votes: 0 })) } : { ...base, kind: "text" };
    addPost(p);
    onClose(); onPosted();
    toast("Posted", { description: `Shared in ${COMMUNITIES.find((c) => c.id === community)!.name}.` });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Sheet open={open} onClose={onClose} label="New post">
      <div className="flex items-center gap-3 pr-10">
        <Avatar name={user?.company ?? "You"} tone="me" size={44} />
        <div><p className="t-small font-semibold">{user?.company ?? "You"}</p>
          <select value={community} onChange={(e) => setCommunity(e.target.value)} className="t-small -ml-1 rounded-md bg-transparent font-semibold text-gray outline-none">
            {COMMUNITIES.map((c) => <option key={c.id} value={c.id}>Post in {c.name}</option>)}
          </select>
        </div>
      </div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} autoFocus rows={4} placeholder={mode === "poll" ? "Ask a question" : "A new machine, a shipment out, a question for other owners…"}
        className="mt-4 w-full resize-none bg-transparent text-[18px] leading-snug outline-none placeholder:text-gray" />
      <AnimatePresence mode="wait" initial={false}>
        {mode === "photo" && (
          <motion.div key="ph" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.24, ease: EASE_OUT }} className="overflow-hidden">
            <p className="label mt-2">Pick a photo</p>
            <div className="grid grid-cols-4 gap-2">
              {PHOTO_CHOICES.map((src) => (
                <button key={src} type="button" onClick={() => setImg(src)} className={`press relative aspect-square overflow-hidden rounded-xl ${img === src ? "ring-2 ring-ink ring-offset-2" : ""}`} aria-pressed={img === src}>
                  <Image src={src} alt="" fill sizes="120px" className="object-cover" />
                  {img === src && <span className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-full bg-ink text-white"><Check size={14} strokeWidth={3} /></span>}
                </button>
              ))}
            </div>
          </motion.div>
        )}
        {mode === "poll" && (
          <motion.div key="po" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.24, ease: EASE_OUT }} className="space-y-2 overflow-hidden">
            {opts.map((o, i) => (
              <input key={i} value={o} onChange={(e) => setOpts((x) => x.map((y, k) => (k === i ? e.target.value : y)))} className="field !min-h-12 !py-3" placeholder={`Option ${i + 1}`} />
            ))}
            {opts.length < 4 && <button type="button" className="tlink t-small" onClick={() => setOpts((x) => [...x, ""])}>Add an option</button>}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="mt-5 flex items-center gap-2 border-t border-hairline pt-4">
        <button type="button" className="chip" aria-pressed={mode === "photo"} onClick={() => setMode(mode === "photo" ? "none" : "photo")}><ImageIcon size={16} />Photo</button>
        <button type="button" className="chip" aria-pressed={mode === "poll"} onClick={() => setMode(mode === "poll" ? "none" : "poll")}><BarChart3 size={16} />Poll</button>
        <button type="button" className="btn btn-coral ml-auto" disabled={!ok} onClick={post}>Post</button>
      </div>
    </Sheet>
  );
}
