"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Clock, MessageCircle, Package, Share, ShieldCheck, Star, Truck } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/lib/store";
import { inr, personForStore, PRODUCTS, SECTORS, storeById, type Product } from "@/lib/data";
import { Avatar, Head, HeartButton, Rail, SectorTag } from "@/components/ui/kit";
import { ProductCard, QuoteButton } from "@/components/cards/cards";
import { PhoneTop } from "@/components/shell/shell";

export function ProductPage({ p }: { p: Product }) {
  const { saved, toggleSave, openEnquiry, threads, requireAuth, sendEnquiry, user } = useApp();
  const st = storeById(p.store);
  const owner = personForStore(st.id);
  const asked = !!user && threads.some((t) => t.product === p.id);
  const isSaved = saved.includes(p.id);
  const photos = [p.img, st.cover, SECTORS.find((s) => s.key === p.sector)!.img].filter((v, i, a) => a.indexOf(v) === i);
  const more = PRODUCTS.filter((x) => x.store === p.store && x.id !== p.id);
  const similar = PRODUCTS.filter((x) => x.sector === p.sector && x.store !== p.store).slice(0, 8);
  const share = () => { navigator.clipboard?.writeText(location.href); toast("Link copied", { description: "Share it on WhatsApp or in Socials." }); };
  const save = () => { const on = toggleSave(p.id); toast(on ? "Saved" : "Removed from saved"); };

  return (
    <main className="page">
      <PhoneTop back right={<><button type="button" className="icon-btn" onClick={share} aria-label="Share"><Share size={19} /></button><HeartButton on={isSaved} onToggle={save} onPhoto={false} size={21} label="Save" /></>} />
      <div className="wrap pt-0 lg:pt-8">
        <div className="hidden items-end justify-between gap-6 lg:flex">
          <div>
            <SectorTag s={p.sector} label={p.category} />
            <h1 className="t-h1 mt-1">{p.name}</h1>
          </div>
          <div className="flex gap-1">
            <button type="button" className="btn btn-sm !font-semibold underline underline-offset-2 hover:bg-canvas" onClick={share}><Share size={16} />Share</button>
            <button type="button" className="btn btn-sm !font-semibold underline underline-offset-2 hover:bg-canvas" onClick={save}><HeartIcon on={isSaved} />{isSaved ? "Saved" : "Save"}</button>
          </div>
        </div>
        <Gallery photos={photos} name={p.name} />

        <div className="mt-6 grid gap-10 lg:mt-10 lg:grid-cols-[1fr_380px] lg:gap-20">
          <div className="min-w-0">
            <div className="lg:hidden">
              <SectorTag s={p.sector} label={p.category} />
              <h1 className="t-h1 mt-1">{p.name}</h1>
            </div>
            <p className="t-body mt-2 flex flex-wrap items-center gap-x-2 text-deep lg:mt-0">
              <span className="flex items-center gap-1 font-semibold text-ink"><Star size={15} fill="currentColor" />{st.rating}</span>·
              <span className="underline underline-offset-2">{st.reviews} reviews</span>·<span>{st.city}</span>
            </p>

            <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                [Package, "Minimum order", `${p.moq.toLocaleString("en-IN")} ${p.moqUnit}`],
                [Truck, "Ships in", p.lead],
                [Clock, "Replies in", st.reply],
                [ShieldCheck, "Checked", st.checks.join(" + ")],
              ].map(([Icon, l, v]) => {
                const I = Icon as typeof Package;
                return (
                  <li key={l as string} className="rounded-2xl bg-canvas p-4">
                    <I size={20} />
                    <p className="t-micro mt-3 text-gray">{l as string}</p>
                    <p className="t-small font-semibold">{v as string}</p>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex items-center gap-4 border-y border-hairline py-6">
              <Link href={`/store/${st.id}`} className="relative">
                <Avatar name={owner?.name ?? st.name} tone={st.kind} size={56} />
                <BadgeCheck size={20} className="absolute -bottom-0.5 -right-0.5 rounded-full bg-white text-ok" />
              </Link>
              <div className="min-w-0 flex-1">
                <Link href={`/store/${st.id}`} className="t-h3 block truncate hover:underline">{st.name}</Link>
                <p className="t-small text-gray">{owner?.name}, {owner?.role.toLowerCase()} · Making since {st.since}</p>
              </div>
              <Link href={`/store/${st.id}`} className="btn btn-sm btn-line hidden sm:inline-flex">Visit store</Link>
            </div>

            <section className="mt-8">
              <h2 className="t-h2">About this product</h2>
              <p className="t-body mt-3 text-deep">{st.about}</p>
              <dl className="mt-5 divide-y divide-hairline rounded-2xl border border-hairline">
                {p.specs.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 px-4 py-3.5"><dt className="t-small text-gray">{k}</dt><dd className="t-small text-right font-semibold">{v}</dd></div>
                ))}
              </dl>
            </section>

            <section className="mt-10">
              <h2 className="t-h2">Ask {owner?.name.split(" ")[0] ?? "them"} a question</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Can you do private label?", "Do you send samples?", "What is the price for double the quantity?", "Can you deliver to my city?"].map((q) => (
                  <button key={q} type="button" className="chip"
                    onClick={() => requireAuth("Join free to message makers.", () => { sendEnquiry({ store: st.id, product: p.id, text: q }); toast(`Sent to ${st.name}`, { description: q }); })}>
                    <MessageCircle size={15} />{q}
                  </button>
                ))}
              </div>
            </section>
          </div>

          {/* Laptop: sticky enquiry card */}
          <aside className="hidden lg:block">
            <div className="sticky top-[152px] rounded-[24px] border border-hairline p-6 shadow-[0_6px_16px_rgb(0_0_0/0.12)]">
              <p className="text-[22px]">{p.price === null ? <span className="font-bold">Price on quote</span> : <><span className="num font-bold">{inr(p.price)}</span> <span className="text-[16px] text-gray">/ {p.unit}</span></>}</p>
              <div className="mt-5 grid grid-cols-2 overflow-hidden rounded-xl border border-[#b0b0b0]">
                <div className="border-r border-[#b0b0b0] p-3"><p className="t-micro font-bold uppercase">Min order</p><p className="t-small">{p.moq.toLocaleString("en-IN")} {p.moqUnit}</p></div>
                <div className="p-3"><p className="t-micro font-bold uppercase">Ships in</p><p className="t-small">{p.lead}</p></div>
              </div>
              <QuoteButton asked={asked} onClick={() => openEnquiry(p.id)} size="lg" />
              <p className="t-small mt-3 text-center text-gray">Free to ask. No commission on the order.</p>
              {p.price !== null && (
                <div className="t-body mt-5 flex justify-between border-t border-hairline pt-5"><span className="text-deep">Minimum order value</span><span className="num font-semibold">{inr(Math.round(p.price * p.moq))}</span></div>
              )}
            </div>
          </aside>
        </div>

        {more.length > 0 && (
          <section className="mt-14 border-t border-hairline pt-10">
            <Head title={`More from ${st.name}`} />
            <Rail label="more products">{more.map((x) => <ProductCard key={x.id} p={x} />)}</Rail>
          </section>
        )}
        <section className="mt-12">
          <Head title="Similar makers" />
          <Rail label="similar products">{similar.map((x) => <ProductCard key={x.id} p={x} />)}</Rail>
        </section>
      </div>

      {/* Phone: sticky bar above the tabs */}
      <div className="fixed inset-x-0 bottom-[var(--tab-h)] z-40 flex items-center gap-4 border-t border-hairline bg-white px-5 py-3 lg:hidden">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[16px]">{p.price === null ? <span className="font-bold">Price on quote</span> : <><span className="num font-bold">{inr(p.price)}</span> <span className="text-gray">/ {p.unit}</span></>}</p>
          <p className="t-micro text-gray">Min {p.moq.toLocaleString("en-IN")} {p.moqUnit} · {p.lead}</p>
        </div>
        <button type="button" className={`btn ${asked ? "btn-soft" : "btn-coral"}`} onClick={() => openEnquiry(p.id)}>{asked ? "Ask again" : "Get quote"}</button>
      </div>
    </main>
  );
}

function HeartIcon({ on }: { on: boolean }) {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill={on ? "var(--color-coral)" : "none"} stroke={on ? "var(--color-coral)" : "currentColor"} strokeWidth="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>;
}

/* Gallery: swipe on phones, a photo grid on laptops. Same rounded frames. */
function Gallery({ photos, name }: { photos: string[]; name: string }) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  return (
    <>
      <div className="relative -mx-[var(--gutter)] lg:hidden">
        <div ref={ref} className="noscroll flex snap-x snap-mandatory overflow-x-auto" onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
          {photos.map((src, k) => (
            <div key={src} className="relative aspect-square w-full shrink-0 snap-center bg-canvas">
              <Image src={src} alt={k === 0 ? name : ""} fill priority={k === 0} sizes="100vw" className="object-cover" />
            </div>
          ))}
        </div>
        <span className="t-micro absolute bottom-4 right-4 rounded-md bg-black/60 px-2 py-1 font-semibold text-white">{i + 1} / {photos.length}</span>
      </div>
      <div className="mt-6 hidden h-[460px] grid-cols-[2fr_1fr] grid-rows-2 gap-2 overflow-hidden rounded-[28px] lg:grid">
        {photos.map((src, k) => (
          <div key={src} className={`zoom relative overflow-hidden bg-canvas ${k === 0 ? "row-span-2" : ""} ${photos.length === 2 && k === 1 ? "row-span-2" : ""}`}>
            <Image src={src} alt={k === 0 ? name : ""} fill priority={k === 0} sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          </div>
        ))}
      </div>
    </>
  );
}
