"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useApp } from "@/lib/store";
import { PRODUCTS, STORES } from "@/lib/data";
import { ProductCard, StoreCard } from "@/components/cards/cards";
import { PhoneTop } from "@/components/shell/shell";

export function Saved() {
  const { saved, following } = useApp();
  const items = PRODUCTS.filter((p) => saved.includes(p.id));
  const stores = STORES.filter((s) => following.includes(s.id));
  return (
    <main className="page">
      <PhoneTop back title="Saved" />
      <div className="wrap pt-6 lg:pt-10">
        <h1 className="t-h1 hidden lg:block">Saved</h1>
        {items.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-coral-soft text-coral"><Heart size={28} /></span>
            <h2 className="t-h2 mt-5">Nothing saved yet</h2>
            <p className="t-body mt-2 max-w-[22em] text-gray">Tap the heart on any product to keep it here and compare later.</p>
            <Link href="/search" className="btn btn-coral mt-6">Browse products</Link>
          </div>
        ) : (
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:grid-cols-4 md:gap-x-6 md:gap-y-12 lg:grid-cols-6">
            {items.map((p) => <li key={p.id} className="flex"><ProductCard p={p} className="w-full" /></li>)}
          </ul>
        )}
        {stores.length > 0 && (
          <section className="mt-14">
            <h2 className="t-h2 mb-5">Makers you follow</h2>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{stores.map((s) => <StoreCard key={s.id} s={s} />)}</ul>
          </section>
        )}
      </div>
    </main>
  );
}
