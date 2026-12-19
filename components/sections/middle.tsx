"use client";

import { useState } from "react";
import Image from "next/image";
import { Clock, MapPin, Package } from "lucide-react";
import { usePreview } from "@/components/ui/preview";
import { Chevron, ProductCard, Rail, Reveal, SectionHead, Segmented, StoreCard } from "@/components/ui/kit";
import { FREE, NEW_ON_BNS, RECOMMENDS, RFQS, SECTOR_LABEL, STOREFRONTS, WHO, type Sector, type Store } from "@/lib/data";

const SECTORS: { key: Sector; label: string }[] = [
  { key: "food", label: "Food" },
  { key: "packaging", label: "Packaging" },
  { key: "machining", label: "Machining" },
];

export function NewOnBns() {
  const { go } = usePreview();
  return (
    <section className="band band-gray" aria-label="New on BnS">
      <div className="wrap">
        <SectionHead title="New on BnS" sub="Just listed by checked makers." link="See all products" onLink={() => go("All products", "Every product from checked makers, newest first.")} />
        <Rail label="new products">
          {NEW_ON_BNS.map((p) => <ProductCard key={p.id} p={p} />)}
        </Rail>
      </div>
    </section>
  );
}

export function Who() {
  const { go } = usePreview();
  return (
    <section className="band" aria-labelledby="who-h">
      <div className="wrap">
        <Reveal as="header" className="mb-10 flex flex-col items-center text-center md:mb-14">
          <h2 id="who-h" className="t-heading">Who&apos;s on BnS</h2>
          <button type="button" className="link t-body-lg mt-3" onClick={() => go("Makers", "Every checked maker and wholesaler, by industry and city.")}>
            See all makers<Chevron />
          </button>
        </Reveal>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-5">
          {WHO.map((w, i) => (
            <li key={w.label}>
              <button type="button" className="press group block w-full text-left" onClick={() => go(w.label, w.what)}>
                <Reveal wipe delay={i * 90} className="zoom relative aspect-[3/4] overflow-hidden rounded-[28px] bg-canvas">
                  <Image src={w.img} alt="" fill sizes="(min-width: 734px) 25vw, 50vw" className="object-cover" />
                </Reveal>
                <span className="t-sub mt-4 block !text-[19px] md:!text-[24px]">{w.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ListFree() {
  const { join } = usePreview();
  return (
    <section id="free" className="band band-gray" aria-labelledby="free-h">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <Reveal as="p" className="t-body-lg font-semibold text-gray">{FREE.kicker}</Reveal>
          <Reveal delay={60}>
            <h2 id="free-h" className="t-heading-lg mt-2">{FREE.title}</h2>
          </Reveal>
          <Reveal as="p" delay={120} className="t-body-lg mt-6 max-w-[28em] text-deep">{FREE.lead}</Reveal>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-hairline pt-8">
            {FREE.facts.map((f, i) => (
              <Reveal key={f.label} delay={160 + i * 70}>
                <dt className="num font-display text-[clamp(36px,5.6vw,64px)] font-bold leading-none tracking-[-0.02em]">{f.value}</dt>
                <dd className="t-caption mt-2 text-gray">{f.label}</dd>
              </Reveal>
            ))}
          </dl>
          <Reveal delay={300} className="mt-10">
            <button type="button" className="btn btn-primary btn-lg w-full sm:w-auto" onClick={() => join("list")}>List products free</button>
            <p className="t-caption mt-4 text-gray">{FREE.hint}</p>
          </Reveal>
        </div>

        <div className="grid h-[460px] grid-cols-2 grid-rows-2 gap-4 md:h-[620px] md:gap-5">
          {FREE.photos.map((p, i) => (
            <Reveal key={p.key} wipe delay={i * 110} className={`relative overflow-hidden rounded-[28px] bg-wash ${i === 0 ? "row-span-2" : ""}`}>
              <Image src={p.img} alt={p.label} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
              <span className="t-caption absolute bottom-4 left-4 flex items-center gap-2 rounded-[36px] bg-paper/95 px-3.5 py-2 font-medium backdrop-blur">
                <i className="dot" data-s={p.key} aria-hidden="true" />{p.label}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Recommends() {
  const { go } = usePreview();
  const [tab, setTab] = useState<Sector>("food");
  const row = RECOMMENDS[tab];
  return (
    <section className="band" aria-labelledby="rec-h">
      <div className="wrap">
        <Reveal as="header" className="mb-8 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="rec-h" className="t-heading">BnS recommends</h2>
            <p className="t-body-lg mt-3 text-gray">Picked from checked makers.</p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <Segmented label="Industry" options={SECTORS} value={tab} onChange={setTab} />
            <button type="button" className="link t-body-lg" onClick={() => go(row.all.replace("See all ", "All "), "The full list, newest first, with filters.")}>
              {row.all}<Chevron />
            </button>
          </div>
        </Reveal>
        {/* key: the row restarts at the first card when the industry changes */}
        <div key={tab} className="enter" style={{ animationDuration: "500ms" }}>
          <Rail label={`${SECTOR_LABEL[tab].toLowerCase()} picks`}>
            {row.items.map((p) => <ProductCard key={p.id} p={p} tone="canvas" />)}
          </Rail>
        </div>
      </div>
    </section>
  );
}

export function Requirements() {
  const { go, join } = usePreview();
  return (
    <section className="band bg-ink text-paper" aria-labelledby="rfq-h">
      <div className="wrap">
        <Reveal as="header" className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="t-caption font-semibold text-[#ff9f5a]">Live requirements</p>
            <h2 id="rfq-h" className="t-heading mt-2">Buyers are asking right now.</h2>
            <p className="t-body-lg mt-3 max-w-[30em] text-[#a1a1a6]">Real requests from checked companies. Read every one free, then reply.</p>
          </div>
          <button type="button" className="btn btn-light shrink-0 self-start md:self-auto" onClick={() => go("Requirements", "The full requirements board, filtered by industry, city and quantity.")}>
            Browse requirements
          </button>
        </Reveal>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {RFQS.map((r, i) => (
            <Reveal as="li" key={r.id} delay={(i % 3) * 70} className="flex flex-col rounded-[28px] bg-[#2a2a2d] p-6 md:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="t-micro flex items-center gap-1.5 font-medium uppercase tracking-[0.04em] text-[#a1a1a6]">
                  <i className="dot" data-s={r.sector} aria-hidden="true" />{SECTOR_LABEL[r.sector]}
                </span>
                <span className="t-micro flex items-center gap-1 text-[#a1a1a6]"><Clock size={13} aria-hidden="true" />{r.daysLeft} days left</span>
              </div>
              <h3 className="mt-4 text-[19px] font-semibold leading-snug tracking-[-0.01em]">{r.title}</h3>
              <p className="t-caption mt-1.5 text-[#a1a1a6]">{r.buyer}</p>
              <dl className="t-caption mt-5 grid gap-2 text-[#d2d2d7]">
                <div className="flex items-center gap-2"><Package size={15} className="shrink-0 text-[#86868b]" aria-hidden="true" /><dt className="sr-only">Quantity</dt><dd className="num">{r.qty} · {r.packs}</dd></div>
                <div className="flex items-center gap-2"><MapPin size={15} className="shrink-0 text-[#86868b]" aria-hidden="true" /><dt className="sr-only">Deliver to</dt><dd>{r.to}</dd></div>
              </dl>
              <div className="min-h-6 flex-1" aria-hidden="true" />
              <div className="flex items-end justify-between gap-3 border-t border-white/10 pt-5">
                <div>
                  <p className="t-micro text-[#86868b]">Worth about</p>
                  <p className="num text-[21px] font-semibold">{r.worth}</p>
                </div>
                <button type="button" className="btn btn-sm btn-light" onClick={() => join("join")}>Send your price</button>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="t-body-lg mt-10 text-[#a1a1a6]">
          Buying?{" "}
          <button type="button" className="link !text-[#2997ff]" onClick={() => go("Post a requirement", "Say what you need, how many and where. Checked makers reply with their price.")}>
            Post a requirement<Chevron />
          </button>{" "}
          and let makers come to you.
        </p>
      </div>
    </section>
  );
}

type StoreTab = "all" | Store["kind"];
const STORE_TABS: { key: StoreTab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "food", label: "Food" },
  { key: "packaging", label: "Packaging" },
  { key: "machining", label: "Machining" },
  { key: "wholesaler", label: "Wholesalers" },
];

export function Storefronts() {
  const { go } = usePreview();
  const [tab, setTab] = useState<StoreTab>("all");
  const list = (tab === "all" ? STOREFRONTS : STOREFRONTS.filter((s) => s.kind === tab)).slice(0, 6);
  const count = tab === "all" ? STOREFRONTS.length : STOREFRONTS.filter((s) => s.kind === tab).length;
  return (
    <section id="storefronts" className="band band-gray" aria-labelledby="store-h">
      <div className="wrap">
        <Reveal as="header" className="mb-8 flex flex-col gap-6 md:mb-12">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id="store-h" className="t-heading">Storefronts on BnS</h2>
              <p className="t-body-lg mt-3 max-w-[32em] text-gray">Companies selling and buying on BnS right now. Each one is checked before it opens.</p>
            </div>
            <button type="button" className="link t-body-lg shrink-0" onClick={() => go("All storefronts", "Every checked company on BnS, by industry, city and what they make.")}>
              See all storefronts<Chevron />
            </button>
          </div>
          <Segmented label="Storefront type" options={STORE_TABS} value={tab} onChange={setTab} />
        </Reveal>
        <div key={tab} className="enter grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5" style={{ animationDuration: "500ms" }}>
          {list.map((s, i) => <div key={s.id} className={`grid ${i >= 4 ? "max-sm:hidden" : ""}`}><StoreCard s={s} /></div>)}
        </div>
        <p className="t-caption mt-8 text-gray">
          Showing <span className="sm:hidden">{Math.min(4, list.length)}</span><span className="max-sm:hidden">{list.length}</span> of {count} {tab === "all" ? "storefronts" : tab === "wholesaler" ? "wholesalers" : `${SECTOR_LABEL[tab as Sector].toLowerCase()} storefronts`}.
        </p>
      </div>
    </section>
  );
}
