"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Check, Heart, MessageCircle, Send, Share2 } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/lib/store";
import { COMMUNITIES, inr, personById, productById, reqById, storeById, type Post } from "@/lib/data";
import { Avatar, EASE_OUT, HeartButton, SectorTag } from "@/components/ui/kit";

const SAMPLE_COMMENTS = [
  { who: "hitesh", text: "Congrats. What is the bed size?" },
  { who: "naveen", text: "Sending you a DM about a repeat order." },
];

export function PostCard({ post }: { post: Post }) {
  const { liked, toggleLike, votes, vote, following, toggleFollow, openEnquiry, openQuote, user, requireAuth } = useApp();
  const who = post.person === "me" ? null : personById(post.person);
  const name = who?.name ?? user?.company ?? "You";
  const st = who?.store ? storeById(who.store) : null;
  const isLiked = liked.includes(post.id);
  const likes = post.likes + (isLiked ? 1 : 0);
  const [big, setBig] = useState(0);
  const [open, setOpen] = useState(false);
  const [comments, setComments] = useState<{ who: string; text: string }[]>([]);
  const [draft, setDraft] = useState("");
  const lastTap = useRef(0);
  const com = COMMUNITIES.find((c) => c.id === post.community);
  const follows = !!st && following.includes(st.id);

  const onDouble = () => {
    const t = Date.now();
    if (t - lastTap.current < 300) { setBig((b) => b + 1); if (!isLiked) toggleLike(post.id); }
    lastTap.current = t;
  };

  return (
    <article className="rounded-[24px] bg-white p-4 ring-1 ring-black/[0.06] md:p-5">
      <header className="flex items-center gap-3">
        <Link href={st ? `/store/${st.id}` : "#"} className="shrink-0"><Avatar name={name} tone={who?.tone ?? "me"} size={44} /></Link>
        <div className="min-w-0 flex-1">
          <p className="t-small flex items-center gap-1.5 font-semibold">
            <Link href={st ? `/store/${st.id}` : "#"} className="truncate hover:underline">{name}</Link>
            {st && !follows && (
              <><span className="text-gray">·</span><button type="button" className="shrink-0 font-semibold text-coral" onClick={() => { toggleFollow(st.id); toast(`Following ${st.name}`); }}>Follow</button></>
            )}
          </p>
          <p className="t-micro truncate text-gray">{st ? `${who?.role}, ${st.name}` : "Your post"} · {post.time}</p>
        </div>
        {com && <span className="pill-soft hidden sm:inline-flex">{com.name}</span>}
      </header>

      <p className="mt-3 whitespace-pre-line text-[16px] leading-relaxed">{post.text}</p>

      {post.kind === "photo" && (
        <div className="relative mt-3 aspect-[4/3] select-none overflow-hidden rounded-[20px] bg-canvas" onClick={onDouble}>
          <Image src={post.img} alt="" fill sizes="(min-width: 768px) 600px, 92vw" className="object-cover" draggable={false} />
          <AnimatePresence>
            {big > 0 && (
              <motion.span key={big} className="pointer-events-none absolute inset-0 grid place-items-center"
                initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.15, 1, 1.05] }} transition={{ duration: 0.8, times: [0, 0.25, 0.6, 1], ease: EASE_OUT }} onAnimationComplete={() => setBig(0)}>
                <Heart size={96} fill="#fff" color="#fff" className="drop-shadow-[0_4px_16px_rgb(0_0_0/0.35)]" />
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      )}

      {post.kind === "poll" && <Poll post={post} voted={votes[post.id]} onVote={(i) => requireAuth("Join free to vote and post.", () => vote(post.id, i))} />}

      {post.kind === "product" && (() => {
        const p = productById(post.product);
        if (!p) return null;
        return (
          <div className="mt-3 flex gap-3 rounded-[20px] bg-canvas p-3">
            <Link href={`/p/${p.id}`} className="zoom relative size-24 shrink-0 overflow-hidden rounded-[14px] bg-white"><Image src={p.img} alt="" fill sizes="96px" className="object-cover" /></Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <Link href={`/p/${p.id}`} className="t-h3 line-clamp-1 hover:underline">{p.name}</Link>
              <p className="t-small text-gray">{p.price !== null ? `${inr(p.price)} / ${p.unit}` : "Price on quote"} · Min {p.moq.toLocaleString("en-IN")}</p>
              <button type="button" className="btn btn-sm btn-coral mt-auto self-start" onClick={() => openEnquiry(p.id)}>Get quote</button>
            </div>
          </div>
        );
      })()}

      {post.kind === "requirement" && (() => {
        const r = reqById(post.requirement);
        if (!r) return null;
        return (
          <div className="mt-3 rounded-[20px] border border-dashed border-[#b0b0b0] p-4">
            <div className="flex items-center justify-between gap-2"><SectorTag s={r.sector} label={`Requirement · ${r.qty}`} /><span className="pill-soft pill-coral">{r.daysLeft} days left</span></div>
            <Link href={`/requirements/${r.id}`} className="t-h3 mt-1.5 block hover:underline">{r.title}</Link>
            <div className="mt-3 flex items-center justify-between gap-3">
              <span className="t-small text-gray">Budget {r.budget} · {r.quotes} quotes</span>
              <button type="button" className="btn btn-sm btn-dark" onClick={() => openQuote(r.id)}>Send quote</button>
            </div>
          </div>
        );
      })()}

      <footer className="mt-3 flex items-center gap-1 border-t border-hairline pt-2">
        <span className="flex items-center">
          <HeartButton on={isLiked} onToggle={() => toggleLike(post.id)} onPhoto={false} size={21} label={isLiked ? "Unlike" : "Like"} />
          <Count n={likes} on={isLiked} />
        </span>
        <button type="button" className="ml-3 flex h-10 items-center gap-1.5 rounded-full px-2 text-[14px] font-semibold text-deep hover:bg-canvas" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <MessageCircle size={21} />{post.comments + comments.length}
        </button>
        <button type="button" className="ml-auto grid size-10 place-items-center rounded-full hover:bg-canvas" aria-label="Share" onClick={() => { navigator.clipboard?.writeText(location.origin + "/socials"); toast("Link copied", { description: "Paste it on WhatsApp." }); }}>
          <Share2 size={19} />
        </button>
      </footer>

      <div className="acc-panel" data-open={open}>
        <div>
          <ul className="space-y-3 pt-3">
            {[...SAMPLE_COMMENTS, ...comments].map((c, i) => {
              const p = c.who === "me" ? null : personById(c.who);
              return (
                <motion.li key={i} className="flex gap-2.5" initial={i >= 2 ? { opacity: 0, y: 6 } : false} animate={{ opacity: 1, y: 0 }}>
                  <Avatar name={p?.name ?? user?.company ?? "You"} tone={p?.tone ?? "me"} size={30} />
                  <p className="t-small rounded-2xl bg-canvas px-3 py-2"><span className="font-semibold">{p?.name ?? "You"}</span> {c.text}</p>
                </motion.li>
              );
            })}
          </ul>
          <form className="mt-3 flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); const t = draft.trim(); if (!t) return; requireAuth("Join free to comment.", () => { setComments((c) => [...c, { who: "me", text: t }]); setDraft(""); }); }}>
            <input value={draft} onChange={(e) => setDraft(e.target.value)} className="h-11 min-w-0 flex-1 rounded-full border border-hairline px-4 text-[15px] outline-none focus:border-ink" placeholder="Write a comment" aria-label="Comment" />
            <button type="submit" className="icon-btn bg-ink text-white hover:!bg-black disabled:opacity-30" disabled={!draft.trim()} aria-label="Post comment"><Send size={17} /></button>
          </form>
        </div>
      </div>
    </article>
  );
}

function Count({ n, on }: { n: number; on: boolean }) {
  return (
    <span className={`relative -ml-1 inline-flex h-5 overflow-hidden text-[14px] font-semibold ${on ? "text-coral" : "text-deep"}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={n} initial={{ y: on ? 14 : -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: on ? -14 : 14, opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }}>{n}</motion.span>
      </AnimatePresence>
    </span>
  );
}

function Poll({ post, voted, onVote }: { post: Extract<Post, { kind: "poll" }>; voted?: number; onVote: (i: number) => void }) {
  const opts = post.options.map((o, i) => ({ ...o, votes: o.votes + (voted === i ? 1 : 0) }));
  const total = opts.reduce((n, o) => n + o.votes, 0);
  const show = voted !== undefined;
  return (
    <div className="mt-3 space-y-2">
      {opts.map((o, i) => {
        const pct = Math.round((o.votes / total) * 100);
        return (
          <button key={o.label} type="button" disabled={show} onClick={() => onVote(i)}
            className={`press relative flex h-12 w-full items-center justify-between overflow-hidden rounded-xl px-4 text-left text-[15px] font-semibold ${show ? "bg-canvas" : "border border-ink hover:bg-canvas"}`}>
            {show && <motion.span className={`absolute inset-y-0 left-0 rounded-xl ${voted === i ? "bg-coral/20" : "bg-wash"}`} initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.6, ease: EASE_OUT, delay: i * 0.05 }} />}
            <span className="relative flex items-center gap-2">{o.label}{voted === i && <Check size={16} strokeWidth={3} className="text-coral" />}</span>
            {show && <motion.span className="num relative" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>{pct}%</motion.span>}
          </button>
        );
      })}
      <p className="t-micro text-gray">{total} votes{show ? "" : " · Tap to vote"}</p>
    </div>
  );
}
