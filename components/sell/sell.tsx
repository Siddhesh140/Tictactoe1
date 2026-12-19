"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, BadgeCheck, Camera, Check, ChevronRight, Eye, Inbox, Plus, Send, Star, TrendingUp, X } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/lib/store";
import { inr, PHOTO_CHOICES, PLANS, REQUIREMENTS, SECTOR_LABEL, SELL_PHOTOS, type Product, type Sector } from "@/lib/data";
import { Confetti, EASE_OUT, Head, Rail, Reveal, Tick, Wordmark } from "@/components/ui/kit";
import { RequirementCard } from "@/components/cards/cards";
import { MeButton } from "@/components/shell/shell";

/* ── Listing preview: same square frame as a product card ───────────── */
export function ListingPreview({ p, company }: { p: Pick<Product, "name" | "price" | "unit" | "moq" | "moqUnit" | "lead"> & { img: string | null }; company: string }) {
  return (
    <div className="flex w-full flex-col">
      <div className="relative aspect-square overflow-hidden rounded-[20px] bg-canvas">
        <AnimatePresence mode="popLayout" initial={false}>
          {p.img ? (
            <motion.div key={p.img} className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE_OUT }}>
              <Image src={p.img} alt="" fill sizes="300px" className="object-cover" />
            </motion.div>
          ) : (
            <motion.div key="none" className="absolute inset-0 grid place-items-center text-gray" exit={{ opacity: 0 }}><Camera size={36} strokeWidth={1.5} /></motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="mt-2.5">
        <h3 className="line-clamp-1 text-[15px] font-semibold leading-snug">{p.name || "Your product name"}</h3>
        <p className="mt-0.5 flex items-center gap-1 text-[13px] text-gray"><span className="truncate">{company}</span><BadgeCheck size={13} strokeWidth={2.25} className="shrink-0 text-ok" /></p>
        <p className="text-[13px] text-gray">Min {p.moq ? p.moq.toLocaleString("en-IN") : "–"} {p.moqUnit}</p>
        <div className="flex items-center justify-between gap-2 pt-2">
          <p className="min-w-0 truncate text-[14px]">{p.price ? <><span className="font-semibold">{inr(p.price)}</span><span className="text-gray"> / {p.unit}</span></> : <span className="font-semibold">On quote</span>}</p>
          <span className="btn pointer-events-none h-8 !min-h-8 shrink-0 !rounded-full border-hairline !px-3 !text-[13px]">Quote</span>
        </div>
      </div>
    </div>
  );
}

/* ── Seller hub ─────────────────────────────────────────────────────── */
export function SellHub() {
  const { user, myProducts, quoted, member, threads } = useApp();
  if (!user || myProducts.length === 0) return <SellPitch />;
  const stats = [
    [Inbox, "Enquiries", 12 + threads.length],
    [Eye, "Store views", 340 + myProducts.length * 41],
    [Send, "Quotes sent", quoted.length],
    [Star, "Rating", "New"],
  ] as const;
  return (
    <main className="page">
      <div className="sticky top-0 z-40 flex h-14 items-center justify-between bg-white/95 px-4 backdrop-blur-md lg:hidden">
        <h1 className="flex items-baseline gap-2"><Wordmark className="text-[22px]" /><span className="text-[20px] font-bold tracking-tight">Seller hub</span></h1>
        <MeButton />
      </div>
      <div className="wrap pt-2 lg:pt-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="t-body text-gray">Good to see you</p>
            <h1 className="t-h1">{user.company}</h1>
          </div>
          <Link href="/sell/new" className="btn btn-coral"><Plus size={18} />List a product</Link>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map(([I, l, v], i) => (
            <Reveal key={l} delay={i * 60} className="rounded-[20px] bg-canvas p-4">
              <I size={20} />
              <p className="num mt-4 text-[28px] font-bold leading-none tracking-tight">{v}</p>
              <p className="t-small mt-1 text-gray">{l}</p>
            </Reveal>
          ))}
        </ul>
        <section className="mt-10">
          <Head title="Your products" sub={`${myProducts.length} live`} />
          <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 lg:grid-cols-5">
            {myProducts.map((p) => <li key={p.id}><ListingPreview p={p} company={user.company} /></li>)}
            <li>
              <Link href="/sell/new" className="press grid aspect-square place-items-center rounded-[20px] border-2 border-dashed border-hairline text-gray hover:border-ink hover:text-ink">
                <span className="flex flex-col items-center gap-2"><Plus size={28} /><span className="t-small font-semibold">Add another</span></span>
              </Link>
            </li>
          </ul>
        </section>
        <section className="mt-12">
          <Head title="Requirements that fit you" action={<Link href="/requirements" className="t-small flex items-center font-semibold hover:underline">See all<ChevronRight size={16} /></Link>} />
          <Rail label="matching requirements">{REQUIREMENTS.slice(0, 5).map((r) => <RequirementCard key={r.id} r={r} className="w-[300px] md:w-[360px]" />)}</Rail>
        </section>
        {!member && (
          <section className="mt-12 flex flex-col gap-5 rounded-[28px] bg-ink p-6 text-white md:flex-row md:items-center md:p-8">
            <TrendingUp size={32} className="shrink-0 text-coral" />
            <div className="flex-1"><h2 className="t-h2">Quote on every requirement</h2><p className="t-body mt-1 text-white/70">Members won 3 orders a month on average last quarter.</p></div>
            <Link href="/pricing" className="btn btn-white">See plans</Link>
          </section>
        )}
      </div>
    </main>
  );
}

function SellPitch() {
  return (
    <main className="page">
      <div className="sticky top-0 z-40 flex h-14 items-center justify-between bg-white/95 px-4 backdrop-blur-md lg:hidden"><Wordmark className="text-[22px]" /><MeButton /></div>
      <div className="wrap pt-4 lg:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <p className="t-small font-semibold text-gray">Sell on BnS</p>
            <h1 className="t-hero mt-2">Buyers come to you. You keep every rupee.</h1>
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {[["₹0", "to list"], ["0%", "commission"], ["5 min", "first listing"]].map(([v, l]) => (
                <div key={l} className="rounded-2xl bg-canvas p-4"><dt className="num text-[clamp(26px,4vw,36px)] font-bold leading-none tracking-tight">{v}</dt><dd className="t-small mt-1.5 text-gray">{l}</dd></div>
              ))}
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/sell/new" className="btn btn-coral btn-lg">List your first product</Link>
              <Link href="/requirements" className="btn btn-line btn-lg">See what buyers need</Link>
            </div>
          </div>
          <div className="grid h-[360px] grid-cols-2 grid-rows-2 gap-3 md:h-[520px] md:gap-4">
            {SELL_PHOTOS.map((p, i) => (
              <Reveal key={p.key} wipe delay={i * 110} className={`relative overflow-hidden rounded-[28px] bg-wash ${i === 0 ? "row-span-2" : ""}`}>
                <Image src={p.img} alt={p.label} fill priority sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
                <span className="t-small absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 font-semibold backdrop-blur"><i className="dot" data-s={p.key} />{p.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
        <section className="mt-16">
          <h2 className="t-h1">Three steps to your first enquiry</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {[["Add a photo", "One clear photo of the product or your line."], ["Name and price", "Price, minimum order and how fast you ship."], ["Get enquiries", "Buyers message you. Quotes and calls happen in the chat."]].map(([t, s], i) => (
              <Reveal key={t} delay={i * 80} className="rounded-[24px] bg-canvas p-5">
                <span className="grid size-9 place-items-center rounded-full bg-ink font-bold text-white">{i + 1}</span>
                <h3 className="t-h3 mt-4">{t}</h3><p className="t-small mt-1 text-gray">{s}</p>
              </Reveal>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}

/* ── List a product: 3 steps with a live preview ────────────────────── */
const UNITS = ["kg", "pc", "carton", "box", "jar", "bottle"];
const LEADS = ["2 days", "5 days", "10 days", "15 days"];

export function ListProduct() {
  const router = useRouter();
  const { user, requireAuth, addProduct, addPost } = useApp();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [img, setImg] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [sector, setSector] = useState<Sector>("food");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("kg");
  const [moq, setMoq] = useState("");
  const [lead, setLead] = useState("5 days");
  const [published, setPublished] = useState<Product | null>(null);

  const company = user?.company ?? "Your company";
  const draft = { name: name.trim(), img, price: price ? Number(price) : null, unit, moq: Number(moq) || 0, moqUnit: unit === "pc" ? "pcs" : `${unit}s`.replace("kgs", "kg").replace("boxs", "boxes"), lead };
  const canNext = [!!img, name.trim().length > 2, Number(moq) > 0][step];
  const go = (n: number) => { setDir(n > step ? 1 : -1); setStep(n); };

  const publish = () => requireAuth("Join free to publish your listing. Your draft is kept.", () => {
    const p: Product = { id: `my-${Date.now()}`, sector, category: SECTOR_LABEL[sector], name: draft.name, store: "me", price: draft.price, unit, moq: draft.moq, moqUnit: draft.moqUnit, lead, img: img!, specs: [] };
    addProduct(p);
    setPublished(p);
  });

  if (published) {
    return (
      <main className="grid min-h-dvh place-items-center px-6">
        <div className="relative w-full max-w-sm py-16 text-center">
          <Confetti n={36} />
          <div className="flex justify-center"><Tick size={84} /></div>
          <h1 className="t-h1 mt-6">You are live</h1>
          <p className="t-body mt-2 text-gray">Buyers searching for {published.category.toLowerCase()} can see it now.</p>
          <motion.div className="mx-auto mt-8 w-[240px] text-left" initial={{ opacity: 0, y: 24, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.25 }}>
            <ListingPreview p={published} company={company} />
          </motion.div>
          <div className="mt-8 flex flex-col gap-3">
            <button type="button" className="btn btn-coral btn-lg" onClick={() => { addPost({ id: `me-${Date.now()}`, kind: "photo", person: "me", time: "now", text: `New on our store: ${published.name}. ${published.price ? `${inr(published.price)} / ${published.unit}, ` : ""}minimum ${published.moq} ${published.moqUnit}. Message me for a quote.`, img: published.img, likes: 0, comments: 0, community: sector === "machining" ? "cnc" : sector }); toast("Shared in Socials"); router.push("/socials"); }}>Share in Socials</button>
            <button type="button" className="btn btn-line btn-lg" onClick={() => router.push("/sell")}>Go to seller hub</button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-dvh pb-28 lg:pb-16">
      <div className="sticky top-0 z-40 border-b border-hairline bg-white/95 backdrop-blur-md lg:top-[128px]">
        <div className="wrap flex h-14 items-center gap-3">
          <button type="button" className="icon-btn -ml-2" onClick={() => (step ? go(step - 1) : router.back())} aria-label="Back">{step ? <ArrowLeft size={20} /> : <X size={20} />}</button>
          <div className="flex flex-1 gap-1.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-wash">
                <motion.span className="block h-full bg-ink" initial={false} animate={{ scaleX: step >= i ? 1 : 0 }} style={{ originX: 0 }} transition={{ duration: 0.4, ease: EASE_OUT }} />
              </span>
            ))}
          </div>
          <span className="t-small w-14 text-right text-gray">{step + 1} of 3</span>
        </div>
      </div>

      <div className="wrap grid gap-10 pt-8 lg:grid-cols-[1fr_320px] lg:gap-20 lg:pt-12">
        <div className="min-w-0 max-w-[600px] overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false} custom={dir}>
            <motion.div key={step} custom={dir}
              variants={{ in: (d: number) => ({ x: d * 56, opacity: 0 }), show: { x: 0, opacity: 1 }, out: (d: number) => ({ x: d * -56, opacity: 0 }) }}
              initial="in" animate="show" exit="out" transition={{ duration: 0.3, ease: EASE_OUT }}>
              {step === 0 && (
                <div>
                  <h1 className="t-h1">Add a photo</h1>
                  <p className="t-body mt-2 text-gray">One clear photo gets 3 times more enquiries than none.</p>
                  <button type="button" className="press mt-6 flex w-full items-center gap-4 rounded-[20px] border-2 border-dashed border-[#b0b0b0] p-5 text-left hover:border-ink"
                    onClick={() => toast("Opens your camera or gallery", { description: "Pick a sample photo below for this preview." })}>
                    <span className="grid size-12 place-items-center rounded-full bg-canvas"><Camera size={22} /></span>
                    <span><span className="t-h3 block">Take or upload a photo</span><span className="t-small text-gray">JPG or PNG, up to 10 MB</span></span>
                  </button>
                  <p className="label mt-6">Or use a sample</p>
                  <div className="grid grid-cols-4 gap-2">
                    {PHOTO_CHOICES.map((src) => (
                      <button key={src} type="button" onClick={() => setImg(src)} aria-pressed={img === src} className={`press relative aspect-square overflow-hidden rounded-[14px] ${img === src ? "ring-2 ring-ink ring-offset-2" : ""}`}>
                        <Image src={src} alt="" fill sizes="140px" className="object-cover" />
                        <AnimatePresence>{img === src && <motion.span className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-full bg-ink text-white" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ type: "spring", stiffness: 600, damping: 24 }}><Check size={14} strokeWidth={3} /></motion.span>}</AnimatePresence>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {step === 1 && (
                <div>
                  <h1 className="t-h1">Name it the way buyers search</h1>
                  <p className="t-body mt-2 text-gray">Say what it is, the size and the pack.</p>
                  <label className="label mt-6" htmlFor="lp-n">Product name</label>
                  <input id="lp-n" className="field" placeholder="Ratlami sev, 200 g x 30" value={name} onChange={(e) => setName(e.target.value)} autoFocus maxLength={60} />
                  <p className="t-micro mt-1.5 text-right text-gray">{name.length} / 60</p>
                  <p className="label mt-4">Sector</p>
                  <div className="flex flex-wrap gap-2">{(["food", "packaging", "machining"] as const).map((s) => <button key={s} type="button" className="chip" aria-pressed={sector === s} onClick={() => setSector(s)}><i className="dot" data-s={s} />{SECTOR_LABEL[s]}</button>)}</div>
                </div>
              )}
              {step === 2 && (
                <div>
                  <h1 className="t-h1">Price and minimum order</h1>
                  <p className="t-body mt-2 text-gray">Leave the price empty to show “Price on quote”.</p>
                  <div className="mt-6 grid grid-cols-[1fr_130px] gap-3">
                    <div><label className="label" htmlFor="lp-p">Price</label><div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold">₹</span><input id="lp-p" inputMode="decimal" className="field num !pl-8" placeholder="590" value={price} onChange={(e) => setPrice(e.target.value.replace(/[^\d.]/g, ""))} autoFocus /></div></div>
                    <div><label className="label" htmlFor="lp-u">Per</label><select id="lp-u" className="field" value={unit} onChange={(e) => setUnit(e.target.value)}>{UNITS.map((u) => <option key={u}>{u}</option>)}</select></div>
                  </div>
                  <label className="label mt-5" htmlFor="lp-m">Minimum order ({draft.moqUnit})</label>
                  <input id="lp-m" inputMode="numeric" className="field num" placeholder="40" value={moq} onChange={(e) => setMoq(e.target.value.replace(/\D/g, ""))} />
                  <p className="label mt-5">Ships in</p>
                  <div className="flex flex-wrap gap-2">{LEADS.map((l) => <button key={l} type="button" className="chip" aria-pressed={lead === l} onClick={() => setLead(l)}>{l}</button>)}</div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
          <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-hairline bg-white px-5 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 lg:static lg:mt-10 lg:border-0 lg:p-0">
            {step < 2 ? <button type="button" className="btn btn-dark btn-lg btn-block lg:w-auto" disabled={!canNext} onClick={() => go(step + 1)}>Next</button>
              : <button type="button" className="btn btn-coral btn-lg btn-block lg:w-auto" disabled={!canNext} onClick={publish}>Publish listing</button>}
          </div>
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-[208px]">
            <p className="t-micro mb-3 font-bold uppercase tracking-wide text-gray">Buyers will see</p>
            <ListingPreview p={draft} company={company} />
            <p className="t-small mt-4 rounded-2xl bg-canvas p-4 text-gray">Listings with price and minimum order get 2 times more enquiries.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}

/* ── Membership ─────────────────────────────────────────────────────── */
export function Pricing() {
  const { member, becomeMember, requireAuth } = useApp();
  const [picked, setPicked] = useState("one");
  return (
    <main className="page">
      <div className="sticky top-0 z-40 flex h-14 items-center justify-between bg-white/95 px-4 backdrop-blur-md lg:hidden"><Wordmark className="text-[22px]" /><MeButton /></div>
      <div className="wrap max-w-[960px] pt-4 lg:pt-12">
        <h1 className="t-hero max-w-[12em]">Free to buy and list. Members quote.</h1>
        <p className="mt-3 text-[18px] text-gray">Pay once. No commission on any order, ever.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {PLANS.map((p) => {
            const on = picked === p.id;
            return (
              <button key={p.id} type="button" onClick={() => setPicked(p.id)} className="press relative rounded-[28px] p-6 text-left">
                {on && <motion.span layoutId="price-ring" className="absolute inset-0 rounded-[28px] border-2 border-ink" transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
                <span className={`absolute inset-0 rounded-[28px] border ${on ? "border-transparent" : "border-hairline"}`} />
                <span className="relative block">
                  <span className="flex items-center justify-between"><span className="t-h2">{p.name}</span>{p.best && <span className="pill-soft pill-coral">Best value</span>}</span>
                  <span className="num mt-4 block text-[40px] font-bold leading-none tracking-tight">{inr(p.price)}</span>
                  <span className="t-small mt-1 block text-gray">for {p.term} · {p.per}</span>
                  <span className="mt-6 block space-y-2.5">
                    {p.points.map((x) => <span key={x} className="t-body flex items-start gap-2.5"><Check size={18} strokeWidth={2.5} className="mt-0.5 shrink-0 text-ok" />{x}</span>)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <button type="button" className="btn btn-coral btn-lg btn-block mt-6 md:w-auto" disabled={member}
          onClick={() => requireAuth("Join free first. Membership comes after.", () => { becomeMember(); toast("You are a member", { description: "Quote on every requirement now." }); })}>
          {member ? "You are a member" : `Get ${PLANS.find((x) => x.id === picked)!.name}`}
        </button>
        <p className="t-micro mt-3 text-gray">Preview only. No payment is taken.</p>
        <div className="mt-12 rounded-[28px] bg-canvas p-6">
          <h2 className="t-h3">Always free</h2>
          <p className="t-body mt-2 text-deep">Browsing, enquiries, messages, posting requirements, listing products and Socials. Wholesalers never pay.</p>
        </div>
      </div>
    </main>
  );
}
