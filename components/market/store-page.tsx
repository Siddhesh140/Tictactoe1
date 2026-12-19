"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { BadgeCheck, Check, Clock, MapPin, MessageCircle, Plus, Share, Star } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/lib/store";
import { personForStore, POSTS, PRODUCTS, SECTOR_LABEL, type Store } from "@/lib/data";
import { Avatar, EASE_OUT, Tabs } from "@/components/ui/kit";
import { ProductCard } from "@/components/cards/cards";
import { PostCard } from "@/components/socials/post";
import { PhoneTop } from "@/components/shell/shell";

const REVIEWS = [
  { who: "Purchase head, pump maker", stars: 5, text: "Parts matched the drawing on the first lot. Packed well.", when: "2 weeks ago" },
  { who: "Wholesaler, Pune", stars: 5, text: "Replied the same day and sent samples by courier.", when: "1 month ago" },
  { who: "Food brand, Indore", stars: 4, text: "Good quality. Delivery took 2 days longer than quoted.", when: "2 months ago" },
];

export function StorePage({ s }: { s: Store }) {
  const router = useRouter();
  const { following, toggleFollow, requireAuth, sendEnquiry } = useApp();
  const [tab, setTab] = useState<"products" | "about" | "posts" | "reviews">("products");
  const on = following.includes(s.id);
  const owner = personForStore(s.id);
  const products = PRODUCTS.filter((p) => p.store === s.id);
  const posts = POSTS.filter((p) => p.person === owner?.id);
  const followers = s.followers + (on ? 1 : 0);

  const message = () => requireAuth(`Join free to message ${s.name}.`, () => {
    const id = sendEnquiry({ store: s.id, text: `Hi ${owner?.name.split(" ")[0] ?? ""}, I found you on BnS. Can we talk about an order?` });
    router.push(`/messages/${id}`);
  });

  return (
    <main className="page">
      <PhoneTop back title={s.name} right={<button type="button" className="icon-btn" aria-label="Share" onClick={() => { navigator.clipboard?.writeText(location.href); toast("Link copied"); }}><Share size={19} /></button>} />
      <div className="wrap pt-4 lg:pt-8">
        {/* Cover frame kept: 16:10 with 28px corners */}
        <div className="zoom relative aspect-[16/10] overflow-hidden rounded-[28px] bg-canvas md:aspect-[16/6]">
          <Image src={s.cover} alt="" fill priority sizes="100vw" className="object-cover" />
          {s.kind === "wholesaler" && <span className="badge absolute left-4 top-4">Wholesaler</span>}
        </div>
        <div className="relative px-1 md:px-4">
          <span className="-mt-10 grid size-20 place-items-center rounded-full border-4 border-white bg-canvas font-mark text-[32px] md:-mt-12 md:size-24" aria-hidden="true">{s.name.charAt(0)}</span>
          <div className="mt-3 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0">
              <h1 className="t-h1 flex items-center gap-2">{s.name}<BadgeCheck size={24} className="shrink-0 text-ok" aria-label="Checked" /></h1>
              <p className="t-body mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-gray">
                <span className="flex items-center gap-1.5"><i className="dot" data-s={s.kind} />{SECTOR_LABEL[s.kind]} · {s.what}</span>
                <span className="flex items-center gap-1"><MapPin size={14} />{s.city}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {s.checks.map((c) => <span key={c} className="pill-soft pill-ok"><BadgeCheck size={13} />{c} checked</span>)}
                <span className="pill-soft">Since {s.since}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button type="button" aria-pressed={on} onClick={() => { const v = toggleFollow(s.id); toast(v ? `Following ${s.name}` : "Unfollowed", { description: v ? "Their posts show up in Socials." : undefined }); }}
                className={`btn flex-1 md:flex-none ${on ? "btn-soft" : "btn-dark"}`}>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span key={on ? "y" : "n"} className="flex items-center gap-1.5" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ type: "spring", stiffness: 500, damping: 28 }}>
                    {on ? <><Check size={17} strokeWidth={2.75} />Following</> : <><Plus size={17} strokeWidth={2.75} />Follow</>}
                  </motion.span>
                </AnimatePresence>
              </button>
              <button type="button" className="btn btn-line flex-1 md:flex-none" onClick={message}><MessageCircle size={17} />Message</button>
            </div>
          </div>
          <dl className="mt-6 grid grid-cols-4 rounded-2xl bg-canvas py-4 text-center">
            {[
              [<><Star key="s" size={14} fill="currentColor" className="inline -mt-1" /> {s.rating}</>, `${s.reviews} reviews`],
              [<RollNum key="f" n={followers} />, "followers"],
              [products.length, "products"],
              [s.reply, "reply time"],
            ].map(([v, l], i) => (
              <div key={i} className={i ? "border-l border-hairline" : ""}><dt className="num text-[17px] font-bold">{v}</dt><dd className="t-micro text-gray">{l as string}</dd></div>
            ))}
          </dl>
        </div>

        <Tabs id="store" className="mt-8" value={tab} onChange={setTab} options={[
          { key: "products", label: "Products", count: products.length },
          { key: "about", label: "About" },
          { key: "posts", label: "Posts", count: posts.length },
          { key: "reviews", label: "Reviews", count: s.reviews },
        ]} />
        <AnimatePresence mode="wait">
          <motion.div key={tab} className="pt-6" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={{ duration: 0.2, ease: EASE_OUT }}>
            {tab === "products" && (
              <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:grid-cols-4 md:gap-x-6 md:gap-y-12 lg:grid-cols-5">
                {products.map((p) => <li key={p.id} className="flex"><ProductCard p={p} className="w-full" /></li>)}
              </ul>
            )}
            {tab === "about" && (
              <div className="grid max-w-3xl gap-6">
                <p className="text-[18px] leading-relaxed">{s.about}</p>
                {owner && (
                  <div className="flex items-center gap-4 rounded-2xl border border-hairline p-4">
                    <Avatar name={owner.name} tone={s.kind} size={52} />
                    <div className="flex-1"><p className="t-h3">{owner.name}</p><p className="t-small text-gray">{owner.role} · Replies in {s.reply}</p></div>
                    <button type="button" className="btn btn-sm btn-line" onClick={message}>Message</button>
                  </div>
                )}
                <ul className="t-body grid gap-3 sm:grid-cols-2">
                  {[[Clock, `Usually replies in ${s.reply}`], [MapPin, `Factory in ${s.city}`], [BadgeCheck, `${s.checks.join(" and ")} checked by BnS`]].map(([I, t]) => {
                    const Icon = I as typeof Clock;
                    return <li key={t as string} className="flex items-center gap-3"><Icon size={20} />{t as string}</li>;
                  })}
                </ul>
              </div>
            )}
            {tab === "posts" && (
              <div className="mx-auto grid max-w-[600px] gap-4">
                {posts.length ? posts.map((p) => <PostCard key={p.id} post={p} />) : <p className="t-body py-10 text-center text-gray">No posts yet.</p>}
              </div>
            )}
            {tab === "reviews" && (
              <ul className="grid gap-4 md:grid-cols-3">
                {REVIEWS.map((r) => (
                  <li key={r.text} className="rounded-2xl border border-hairline p-5">
                    <p className="flex gap-0.5">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={14} fill={i < r.stars ? "currentColor" : "none"} />)}</p>
                    <p className="t-body mt-3">{r.text}</p>
                    <p className="t-small mt-3 text-gray">{r.who} · {r.when}</p>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}

function RollNum({ n }: { n: number }) {
  return (
    <span className="relative inline-flex overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={n} initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.25, ease: EASE_OUT }}>{n.toLocaleString("en-IN")}</motion.span>
      </AnimatePresence>
    </span>
  );
}
