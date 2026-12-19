"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS, SECTOR_LABEL, STORES, storeById, type Sector } from "@/lib/data";
import { EASE_OUT, Segmented, Sheet } from "@/components/ui/kit";
import { ProductCard, StoreCard } from "@/components/cards/cards";
import { PhoneTop } from "@/components/shell/shell";

type Sort = "relevant" | "low" | "fast";

export function SearchPage() {
  const params = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [sector, setSector] = useState<Sector | "all">((params.get("s") as Sector) ?? "all");
  const [view, setView] = useState<"products" | "makers">("products");
  const [sort, setSort] = useState<Sort>("relevant");
  const [priced, setPriced] = useState(false);
  const [smallMoq, setSmallMoq] = useState(false);
  const [filters, setFilters] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => { if (params.get("focus")) input.current?.focus(); }, [params]);

  const term = q.trim().toLowerCase();
  const products = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const st = storeById(p.store);
      const hay = `${p.name} ${p.category} ${st.name} ${st.city} ${p.sector}`.toLowerCase();
      return (!term || term.split(/\s+/).every((w) => hay.includes(w))) && (sector === "all" || p.sector === sector) && (!priced || p.price !== null) && (!smallMoq || p.moq <= 100);
    });
    if (sort === "low") list = [...list].sort((a, b) => (a.price ?? 1e9) - (b.price ?? 1e9));
    if (sort === "fast") list = [...list].sort((a, b) => parseInt(a.lead) - parseInt(b.lead));
    return list;
  }, [term, sector, priced, smallMoq, sort]);
  const makers = useMemo(() => STORES.filter((s) => (!term || `${s.name} ${s.what} ${s.city}`.toLowerCase().includes(term)) && (sector === "all" || s.kind === sector)), [term, sector]);
  const active = Number(priced) + Number(smallMoq) + Number(sort !== "relevant");

  return (
    <main className="page">
      <PhoneTop back="/" right={null} title={undefined} />
      <div className="sticky top-14 z-30 border-b border-hairline bg-white/95 backdrop-blur-md lg:top-[128px]">
        <div className="wrap py-3">
          <form className="capsule flex h-12 items-center gap-3 px-4 lg:hidden" onSubmit={(e) => { e.preventDefault(); input.current?.blur(); router.replace(`/search?q=${encodeURIComponent(q)}`); }}>
            <Search size={17} strokeWidth={2.5} />
            <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} className="min-w-0 flex-1 bg-transparent text-[16px] outline-none placeholder:text-gray" placeholder="Search products and makers" aria-label="Search" />
            {q && <button type="button" onClick={() => setQ("")} className="icon-btn -mr-2 size-8" aria-label="Clear"><X size={16} /></button>}
          </form>
          <div className="noscroll mt-3 flex items-center gap-2 overflow-x-auto lg:mt-0">
            <button type="button" className="chip shrink-0" data-on={active > 0} onClick={() => setFilters(true)}>
              <SlidersHorizontal size={15} />Filters{active > 0 && <span className="grid size-5 place-items-center rounded-full bg-white text-[11px] font-bold text-ink">{active}</span>}
            </button>
            <span className="mx-1 h-6 w-px shrink-0 bg-hairline" />
            {(["all", "food", "packaging", "machining"] as const).map((s) => (
              <button key={s} type="button" className="chip shrink-0" aria-pressed={sector === s} onClick={() => setSector(s)}>
                {s !== "all" && <i className="dot" data-s={s} />}{s === "all" ? "All" : SECTOR_LABEL[s]}
              </button>
            ))}
            <button type="button" className="chip shrink-0" aria-pressed={priced} onClick={() => setPriced((v) => !v)}>Price shown</button>
            <button type="button" className="chip shrink-0" aria-pressed={smallMoq} onClick={() => setSmallMoq((v) => !v)}>Small orders</button>
          </div>
        </div>
      </div>

      <div className="wrap pt-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="t-body">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={view === "products" ? products.length : makers.length} className="inline-block font-semibold" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} transition={{ duration: 0.18 }}>
                {view === "products" ? products.length : makers.length}
              </motion.span>
            </AnimatePresence>{" "}
            {view === "products" ? "products" : "makers"}{term && <> for <span className="font-semibold">“{q.trim()}”</span></>}
          </p>
          <Segmented label="Show" value={view} onChange={setView} options={[{ key: "products", label: "Products" }, { key: "makers", label: "Makers" }]} />
        </div>

        {view === "products" ? (
          products.length ? (
            <motion.ul layout className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:grid-cols-4 md:gap-x-6 md:gap-y-12 lg:grid-cols-5 xl:grid-cols-6">
              <AnimatePresence initial={false}>
                {products.map((p, i) => (
                  <motion.li key={p.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }} transition={{ duration: 0.26, ease: EASE_OUT, delay: Math.min(i, 8) * 0.025 }} className="flex">
                    <ProductCard p={p} className="w-full" priority={i < 4} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          ) : <Empty onReset={() => { setQ(""); setSector("all"); setPriced(false); setSmallMoq(false); }} />
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {makers.map((s) => <StoreCard key={s.id} s={s} />)}
          </ul>
        )}
      </div>

      <Sheet open={filters} onClose={() => setFilters(false)} label="Filters">
        <h2 className="t-h2">Filters</h2>
        <h3 className="label mt-6">Sort by</h3>
        <div className="flex flex-wrap gap-2">
          {([["relevant", "Most relevant"], ["low", "Lowest price"], ["fast", "Fastest delivery"]] as const).map(([k, l]) => (
            <button key={k} type="button" className="chip" aria-pressed={sort === k} onClick={() => setSort(k)}>{l}</button>
          ))}
        </div>
        <h3 className="label mt-6">Show only</h3>
        {[["Products with a price shown", priced, setPriced], ["Minimum order 100 or less", smallMoq, setSmallMoq]].map(([l, v, set]) => (
          <label key={l as string} className="flex cursor-pointer items-center justify-between border-b border-hairline py-4">
            <span className="t-body">{l as string}</span>
            <Switch on={v as boolean} onChange={set as (b: boolean) => void} />
          </label>
        ))}
        <div className="mt-6 flex items-center justify-between gap-4">
          <button type="button" className="tlink" onClick={() => { setSort("relevant"); setPriced(false); setSmallMoq(false); }}>Clear all</button>
          <button type="button" className="btn btn-dark btn-lg" onClick={() => setFilters(false)}>Show {products.length} products</button>
        </div>
      </Sheet>
    </main>
  );
}

export function Switch({ on, onChange }: { on: boolean; onChange: (b: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={() => onChange(!on)} className={`relative h-8 w-12 shrink-0 rounded-full transition-colors duration-200 ${on ? "bg-ink" : "bg-hairline"}`}>
      <motion.span className="absolute top-1 size-6 rounded-full bg-white shadow" animate={{ left: on ? 20 : 4 }} transition={{ type: "spring", stiffness: 600, damping: 36 }} />
    </button>
  );
}

function Empty({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center py-20 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-canvas"><Search size={26} /></span>
      <h2 className="t-h2 mt-5">No exact matches</h2>
      <p className="t-body mt-2 max-w-[22em] text-gray">Try fewer words, or post a requirement and let makers come to you.</p>
      <div className="mt-6 flex gap-3">
        <button type="button" className="btn btn-line" onClick={onReset}>Clear search</button>
        <a href="/requirements/new" className="btn btn-coral">Post a requirement</a>
      </div>
    </div>
  );
}
