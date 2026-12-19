"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { ArrowRight, BadgeCheck, CalendarDays, Check, ChevronRight, Heart, MessageCircle, Percent, Search, ShieldCheck } from "lucide-react";
import { useApp } from "@/lib/store";
import { CATEGORIES, HERO_PHOTO, POSTS, PRODUCTS, REQUIREMENTS, SECTORS, SELL_PHOTOS, STORES, STORIES, inr, personById, storeById } from "@/lib/data";
import { Avatar, Head, Rail, Reveal, Wordmark } from "@/components/ui/kit";
import { ProductCard, RequirementCard, StoreCard } from "@/components/cards/cards";
import { MeButton } from "@/components/shell/shell";

export function Home() {
  return (
    <main className="page">
      <PhoneSearch />
      <Hero />
      <Categories />
      <section className="wrap mt-12 md:mt-16">
        <Head title="New this week" sub="Fresh listings from checked makers" action={<SeeAll href="/search" />} />
        <Rail label="new products">{PRODUCTS.filter((p) => p.isNew).map((p, i) => <ProductCard key={p.id} p={p} priority={i < 2} />)}</Rail>
      </section>
      <HowItWorks />
      <section className="wrap mt-14 md:mt-20">
        <Head title="Buyers need this now" sub="Quote on a requirement and win the order" action={<SeeAll href="/requirements" />} />
        <Rail label="requirements">{REQUIREMENTS.slice(0, 6).map((r) => <RequirementCard key={r.id} r={r} className="w-[300px] md:w-[360px]" />)}</Rail>
      </section>
      <section className="wrap mt-14 md:mt-20">
        <Head title="Food and spices" action={<SeeAll href="/search?s=food" />} />
        <Rail label="food products">{PRODUCTS.filter((p) => p.sector === "food" && !p.isNew).map((p) => <ProductCard key={p.id} p={p} />)}</Rail>
      </section>
      <section className="wrap mt-14 md:mt-20">
        <Head title="Parts and packaging" action={<SeeAll href="/search?s=machining" />} />
        <Rail label="parts and packaging">{PRODUCTS.filter((p) => p.sector !== "food" && !p.isNew).map((p) => <ProductCard key={p.id} p={p} />)}</Rail>
      </section>
      <section className="wrap mt-14 md:mt-20">
        <Head title="Makers to follow" sub="Follow a maker to see their posts in Socials" />
        <Rail label="makers">{STORES.slice(0, 8).map((s) => <StoreCard key={s.id} s={s} className="w-[280px] md:w-[320px]" />)}</Rail>
      </section>
      <SocialsTeaser />
      <SellBand />
      <Ready />
      <Footer />
    </main>
  );
}

function SeeAll({ href }: { href: string }) {
  return (
    <Link href={href} className="t-small group flex shrink-0 items-center gap-0.5 font-semibold underline-offset-4 hover:underline">
      See all<ChevronRight size={16} className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

/* ── Phone: search capsule first ────────────────────────────────────── */
function PhoneSearch() {
  return (
    <div className="sticky top-0 z-40 bg-white/95 px-4 pb-3 pt-[calc(12px+env(safe-area-inset-top))] backdrop-blur-md lg:hidden">
      <div className="mb-3 flex items-center justify-between">
        <Wordmark className="text-[24px]" />
        <span className="flex items-center gap-1"><Link href="/saved" className="icon-btn" aria-label="Saved"><Heart size={20} /></Link><MeButton /></span>
      </div>
      <Link href="/search?focus=1" className="capsule press flex h-14 items-center gap-3 px-5">
        <Search size={18} strokeWidth={2.5} />
        <span className="min-w-0">
          <span className="block text-[15px] font-semibold leading-tight">What do you need?</span>
          <span className="t-micro block truncate text-gray">Sev, pouches, EN8 shafts, castings</span>
        </span>
      </Link>
    </div>
  );
}

/* ── Hero: one line of value, a search, three sector photos ─────────── */
function Hero() {
  const router = useRouter();
  const [what, setWhat] = useState("");
  const [qty, setQty] = useState("");
  const [city, setCity] = useState("");
  const [focus, setFocus] = useState<string | null>(null);
  return (
    <section className="wrap pt-4 lg:pt-12">
      <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.15fr] lg:gap-12">
        <div>
          <p className="enter t-small inline-flex items-center gap-2 rounded-full bg-canvas px-3 py-1.5 font-semibold" style={{ ["--d" as string]: "0ms" }}>
            <span className="flex -space-x-1.5">{["food", "packaging", "machining"].map((s) => <i key={s} className="dot ring-2 ring-canvas" data-s={s} />)}</span>
            2,400 checked factories
          </p>
          <h1 className="enter t-hero mt-4" style={{ ["--d" as string]: "60ms" }}>Buy direct from checked Indian factories.</h1>
          <p className="enter mt-4 text-[18px] leading-snug text-gray md:text-[20px]" style={{ ["--d" as string]: "120ms" }}>No traders in between. No commission on the order.</p>

          {/* Laptop search: three fields and a round button */}
          <form className="enter capsule mt-8 hidden h-[68px] items-center p-2 lg:flex" style={{ ["--d" as string]: "180ms" }} role="search"
            onSubmit={(e) => { e.preventDefault(); router.push(`/search?q=${encodeURIComponent(what)}`); }}>
            {[
              { k: "what", label: "What", ph: "Sev, pouches, shafts", v: what, set: setWhat, w: "flex-[1.4]" },
              { k: "qty", label: "How many", ph: "Add quantity", v: qty, set: setQty, w: "flex-1" },
              { k: "city", label: "Deliver to", ph: "Your city", v: city, set: setCity, w: "flex-1" },
            ].map((f, i) => (
              <label key={f.k} className={`relative flex h-full min-w-0 cursor-text flex-col justify-center rounded-full px-5 transition-colors ${f.w} ${focus === f.k ? "bg-white shadow-[var(--shadow-pop)]" : focus ? "bg-canvas/0 hover:bg-canvas" : "hover:bg-canvas"}`}>
                {i > 0 && focus !== f.k && <span className="absolute left-0 top-1/2 h-7 w-px -translate-y-1/2 bg-hairline" />}
                <span className="t-micro font-bold">{f.label}</span>
                <input value={f.v} onChange={(e) => f.set(e.target.value)} onFocus={() => setFocus(f.k)} onBlur={() => setFocus(null)} placeholder={f.ph} className="min-w-0 bg-transparent text-[15px] outline-none placeholder:text-gray" />
              </label>
            ))}
            <motion.button type="submit" layout className="btn btn-coral ml-1 !h-12 !min-h-12 shrink-0 !rounded-full !px-4" transition={{ type: "spring", stiffness: 500, damping: 34 }} aria-label="Search">
              <Search size={18} strokeWidth={2.75} />{focus && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Search</motion.span>}
            </motion.button>
          </form>

          <ul className="enter mt-6 flex flex-wrap gap-x-5 gap-y-2 lg:mt-8" style={{ ["--d" as string]: "240ms" }}>
            {[[ShieldCheck, "GST or Udyam checked"], [MessageCircle, "Talk to the owner"], [Percent, "0% commission"]].map(([Icon, l]) => {
              const I = Icon as typeof ShieldCheck;
              return <li key={l as string} className="t-small flex items-center gap-1.5 font-semibold"><I size={17} className="text-ok" />{l as string}</li>;
            })}
          </ul>
        </div>

        {/* Sector photos: same frames as the first build (4:5 / 3:4, 28px corners, wipe-in) */}
        <ul className="rail lg:!m-0 lg:grid-flow-row lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:!p-0">
          {SECTORS.map((p, i) => (
            <li key={p.key} className={`w-[56vw] max-w-[240px] lg:w-auto lg:max-w-none ${i === 1 ? "lg:translate-y-8" : ""}`}>
              <Link href={`/search?s=${p.key}`}
                className="press enter-img zoom relative block aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-canvas lg:aspect-[3/4]"
                style={{ ["--d" as string]: `${220 + i * 110}ms` }}>
                <Image src={p.img} alt={p.label} fill priority sizes="(min-width: 1024px) 20vw, 72vw" className="object-cover" style={{ objectPosition: p.pos }} />
                <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
                <span className="absolute inset-x-4 bottom-4 text-white">
                  <span className="t-small flex w-fit items-center gap-2 whitespace-nowrap rounded-full bg-white/95 px-3 py-1.5 font-semibold text-ink backdrop-blur"><i className="dot" data-s={p.key} />{p.label}</span>
                  <span className="t-small mt-2 block font-medium text-white/90">{p.line}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Category circles (kept frame: 80/88px round) ───────────────────── */
function Categories() {
  return (
    <nav className="wrap mt-10 lg:mt-20" aria-label="Categories">
      <div className="rail !gap-1 md:!gap-3">
        {CATEGORIES.map((c) => (
          <Link key={c.label} href={`/search?q=${encodeURIComponent(c.label)}`} className="press group flex w-[84px] flex-col items-center gap-2 text-center md:w-[100px]">
            <span className="zoom relative block size-[72px] overflow-hidden rounded-full bg-canvas ring-offset-2 transition-shadow group-hover:ring-2 group-hover:ring-ink md:size-[88px]">
              <Image src={c.img} alt="" fill sizes="88px" className="object-cover" />
            </span>
            <span className="t-small font-medium text-deep group-hover:text-ink">{c.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

/* ── How a deal works: three small working UIs, not paragraphs ──────── */
function HowItWorks() {
  const p = PRODUCTS[14];
  const st = storeById(p.store);
  return (
    <section className="mt-16 bg-canvas py-14 md:mt-24 md:py-20">
      <div className="wrap">
        <h2 className="t-h1 max-w-[16em]">From search to a signed order in three steps</h2>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          <Reveal className="min-w-0 rounded-[28px] bg-white p-5" delay={0}>
            <Step n={1} t="Find the maker" s="Every card shows price, minimum order and lead time." />
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-hairline p-3">
              <span className="relative size-14 shrink-0 overflow-hidden rounded-xl"><Image src={p.img} alt="" fill sizes="56px" className="object-cover" /></span>
              <span className="min-w-0 flex-1"><span className="t-small block truncate font-semibold">{p.name}</span><span className="t-micro block text-gray">{inr(p.price!)} / pc · Min {p.moq}</span></span>
              <span className="btn btn-sm btn-coral pointer-events-none !min-h-8 !px-3 !text-[13px]">Get quote</span>
            </div>
          </Reveal>
          <Reveal className="min-w-0 rounded-[28px] bg-white p-5" delay={90}>
            <Step n={2} t="Get a quote in hours" s={`${st.name} replies in about ${st.reply}.`} />
            <div className="mt-5 rounded-2xl border border-hairline p-4">
              <p className="t-micro font-semibold uppercase tracking-wide text-gray">Quote</p>
              <p className="mt-1 flex items-baseline justify-between"><span className="num text-[22px] font-bold">₹398</span><span className="t-small text-gray">× 200 pcs</span></p>
              <div className="mt-3 flex gap-2"><span className="btn btn-sm btn-dark pointer-events-none flex-1 !min-h-8"><Check size={14} />Accept</span><span className="btn btn-sm btn-line pointer-events-none flex-1 !min-h-8">Revise</span></div>
            </div>
          </Reveal>
          <Reveal className="min-w-0 rounded-[28px] bg-white p-5" delay={180}>
            <Step n={3} t="Meet and close" s="Book a call or a factory visit from the chat." />
            <div className="mt-5 rounded-2xl border border-hairline p-4">
              <p className="t-small flex items-center gap-2 font-semibold"><CalendarDays size={16} />Pick a time</p>
              <div className="mt-3 flex flex-wrap gap-2">{["Thu 11:00", "Thu 16:00", "Fri 12:30"].map((s, i) => <span key={s} className={`chip pointer-events-none !min-h-8 !px-3 !text-[13px] ${i === 1 ? "!border-ink !bg-ink !text-white" : ""}`}>{s}</span>)}</div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Step({ n, t, s }: { n: number; t: string; s: string }) {
  return (
    <div className="flex gap-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-[14px] font-bold text-white">{n}</span>
      <div><h3 className="t-h3">{t}</h3><p className="t-small mt-0.5 text-gray">{s}</p></div>
    </div>
  );
}

/* ── Socials teaser: faces and stories, a different rhythm ──────────── */
function SocialsTeaser() {
  const post = POSTS[0];
  const who = personById(post.person);
  return (
    <section className="mt-16 md:mt-24">
      <div className="wrap">
        <div className="overflow-hidden rounded-[28px] bg-ink text-white">
          <div className="grid gap-8 p-6 md:p-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14">
            <div>
              <p className="t-small font-semibold text-white/60">BnS Socials</p>
              <h2 className="t-h1 mt-2">Where owners talk shop</h2>
              <p className="mt-3 text-[17px] text-white/75">Steel prices, new machines, festive orders. 12,000 owners post every week.</p>
              <div className="mt-6 flex gap-3 overflow-x-auto noscroll">
                {STORIES.slice(0, 5).map((s) => {
                  const p = personById(s.person);
                  return (
                    <Link key={s.id} href="/socials" className="press flex w-16 shrink-0 flex-col items-center gap-1.5">
                      <span className="ring-story grid size-16 place-items-center rounded-full p-[2.5px]"><span className="grid size-full place-items-center rounded-full bg-ink p-[2px]"><Avatar name={p.name} tone={p.tone} size={54} /></span></span>
                      <span className="t-micro w-full truncate text-center text-white/80">{p.name.split(" ")[0]}</span>
                    </Link>
                  );
                })}
              </div>
              <Link href="/socials" className="btn btn-white mt-7">Open Socials<ArrowRight size={17} /></Link>
            </div>
            <Link href="/socials" className="press block rounded-[24px] bg-white p-4 text-ink">
              <div className="flex items-center gap-3">
                <Avatar name={who.name} tone={who.tone} size={40} />
                <div className="min-w-0 flex-1"><p className="t-small font-semibold">{who.name}</p><p className="t-micro text-gray">{storeById(who.store!).name} · {post.time}</p></div>
              </div>
              <p className="t-body mt-3">{post.text}</p>
              {post.kind === "photo" && (
                <div className="zoom relative mt-3 aspect-[16/10] overflow-hidden rounded-[20px] bg-canvas"><Image src={post.img} alt="" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" /></div>
              )}
              <p className="t-small mt-3 flex gap-4 font-semibold text-gray"><span className="flex items-center gap-1"><Heart size={16} />{post.likes}</span><span className="flex items-center gap-1"><MessageCircle size={16} />{post.comments}</span></p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Sell band: mosaic kept from the first build ────────────────────── */
function SellBand() {
  return (
    <section className="wrap mt-16 md:mt-24">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <p className="t-small font-semibold text-gray">For makers and wholesalers</p>
          <h2 className="t-h1 mt-2">List free. Get enquiries this week.</h2>
          <dl className="mt-7 grid grid-cols-3 gap-3">
            {[["₹0", "to list"], ["0%", "commission"], ["5 min", "first listing"]].map(([v, l], i) => (
              <Reveal key={l} delay={i * 70} className="rounded-2xl bg-canvas p-4">
                <dt className="num text-[clamp(26px,4vw,36px)] font-bold leading-none tracking-tight">{v}</dt>
                <dd className="t-small mt-1.5 text-gray">{l}</dd>
              </Reveal>
            ))}
          </dl>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/sell/new" className="btn btn-coral btn-lg">List a product</Link>
            <Link href="/sell" className="btn btn-line btn-lg">How selling works</Link>
          </div>
        </div>
        <div className="grid h-[380px] grid-cols-2 grid-rows-2 gap-3 md:h-[520px] md:gap-4">
          {SELL_PHOTOS.map((p, i) => (
            <Reveal key={p.key} wipe delay={i * 110} className={`relative overflow-hidden rounded-[28px] bg-wash ${i === 0 ? "row-span-2" : ""}`}>
              <Image src={p.img} alt={p.label} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
              <span className="t-small absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 font-semibold backdrop-blur"><i className="dot" data-s={p.key} />{p.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Closing band: full-bleed photo kept ────────────────────────────── */
function Ready() {
  const { user, requireAuth } = useApp();
  return (
    <section className="relative isolate mt-16 overflow-hidden bg-ink text-white md:mt-24">
      <Image src={HERO_PHOTO} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-55" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(34_34_34/0.2)_0%,rgb(34_34_34/0.8)_100%)]" />
      <div className="wrap flex min-h-[440px] flex-col items-center justify-center py-20 text-center md:min-h-[560px]">
        <Reveal><h2 className="t-hero max-w-[12em]">Your next supplier is one message away.</h2></Reveal>
        <Reveal delay={120} className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href="/search" className="btn btn-coral btn-lg">Browse products</Link>
          {!user && <button type="button" className="btn btn-white btn-lg" onClick={() => requireAuth("Join free. Browse, enquire and sell from one account.")}>Join free</button>}
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    ["Market", [["All products", "/search"], ["Requirements", "/requirements"], ["Post a requirement", "/requirements/new"], ["Saved", "/saved"]]],
    ["Sell", [["Seller hub", "/sell"], ["List a product", "/sell/new"], ["Membership", "/pricing"]]],
    ["Community", [["Socials", "/socials"], ["Messages", "/messages"]]],
  ] as const;
  return (
    <footer className="border-t border-hairline bg-canvas">
      <div className="wrap grid gap-8 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Wordmark />
          <p className="t-small mt-3 max-w-[24em] text-gray">Food, packaging and machined parts from GST checked Indian makers. No traders. No commission.</p>
          <p className="t-small mt-3 flex items-center gap-1.5 font-semibold"><BadgeCheck size={16} className="text-ok" />Every seller checked by the BnS team</p>
        </div>
        {cols.map(([t, links]) => (
          <div key={t}>
            <h3 className="t-small font-bold">{t}</h3>
            <ul className="mt-3 space-y-2">{links.map(([l, h]) => <li key={l}><Link href={h} className="t-small text-gray hover:text-ink hover:underline">{l}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="wrap t-micro flex flex-wrap gap-x-4 gap-y-1 border-t border-hairline py-5 text-gray">
        <span>© 2026 BnS</span><span>Privacy</span><span>Terms</span><span>Grievance</span><span>Prototype. Companies shown are examples.</span>
      </div>
    </footer>
  );
}
