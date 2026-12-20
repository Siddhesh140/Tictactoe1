"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, ClipboardList, MessageCircle, Percent } from "lucide-react";
import { useApp } from "@/lib/store";
import { SECTORS } from "@/lib/data";
import { useMedia } from "@/components/ui/kit";

/*
  Home hero with a full-bleed photo background, in the manner of Faire.
  Laptop: the three sector photos sit edge to edge behind the text, each
  one a link to its sector. Phone: the same photos cross-fade behind the
  text, one at a time. Fonts, colours and buttons are the site's own.
*/

const PERKS = [
  { icon: Percent, title: "No commission", line: "You pay the maker. BnS takes nothing from the order." },
  { icon: BadgeCheck, title: "Checked makers", line: "Each one has a verified GST or Udyam number." },
  { icon: MessageCircle, title: "Talk to the owner", line: "Chat or call the person who runs the unit." },
  { icon: ClipboardList, title: "Quotes on request", line: "Post what you need. Makers send you prices." },
];

export function Hero() {
  const { user, requireAuth } = useApp();
  const [shown, setShown] = useState(0);
  const still = useMedia("(prefers-reduced-motion: reduce)");
  const wide = useMedia("(min-width: 1024px)");

  /* Phones only: move to the next photo every 5 seconds. */
  useEffect(() => {
    if (wide || still) return;
    const t = setInterval(() => setShown((n) => (n + 1) % SECTORS.length), 5000);
    return () => clearInterval(t);
  }, [wide, still]);

  return (
    <>
      <section className="relative isolate h-[min(66svh,560px)] min-h-[500px] overflow-hidden bg-ink text-white lg:h-[min(78vh,680px)] lg:min-h-[580px]">
        {/* Background photos */}
        <div className="absolute inset-0 -z-10 lg:grid lg:grid-cols-3">
          {SECTORS.map((s, i) => (
            <div key={s.key}
              className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 lg:relative lg:opacity-100 ${i === shown ? "opacity-100" : "opacity-0"}`}>
              <Image src={s.img} alt="" fill priority sizes="(min-width: 1024px) 34vw, 100vw"
                className="settle object-cover" style={{ objectPosition: s.pos, ["--d" as string]: `${i * 120}ms` }} />
            </div>
          ))}
          {/* Shade for legible text: from the left on laptop, from the bottom on phones */}
          <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/60 lg:via-45% lg:to-black/10" />
          <span className="absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-t from-black/55 to-transparent lg:block" />
        </div>

        {/* Text */}
        <div className="wrap flex h-full flex-col justify-end pb-8 lg:justify-center lg:pb-0">
          <div className="max-w-[620px]">
            <h1 className="enter t-hero" style={{ ["--d" as string]: "80ms" }}>Buy wholesale straight from 2,400 Indian makers.</h1>
            <p className="enter mt-4 max-w-[34ch] text-[17px] leading-snug text-white/85 md:text-[20px]" style={{ ["--d" as string]: "150ms" }}>
              Order food, packaging and machined parts from the people who make them.
            </p>
            <div className="enter mt-7 flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: "220ms" }}>
              {user ? (
                <>
                  <Link href="/search" className="btn btn-coral btn-lg">Start shopping</Link>
                  <Link href="/requirements/new" className="btn btn-lg !border-white/50 !bg-white/10 text-white backdrop-blur-md hover:!bg-white/20">Post a requirement</Link>
                </>
              ) : (
                <>
                  <button type="button" className="btn btn-coral btn-lg" onClick={() => requireAuth("Join free to buy from checked makers.")}>Join free to buy</button>
                  <Link href="/sell" className="btn btn-lg !border-white/50 !bg-white/10 text-white backdrop-blur-md hover:!bg-white/20">Sell on BnS</Link>
                </>
              )}
            </div>
            <p className="enter t-small mt-4 text-white/70" style={{ ["--d" as string]: "280ms" }}>Free for buyers. Browse without an account.</p>
          </div>
        </div>

        {/* Sector links: one per panel on laptop, the shown photo on phones */}
        <div className="pointer-events-none absolute inset-x-0 top-4 lg:bottom-6 lg:top-auto lg:grid lg:grid-cols-3">
          {SECTORS.map((s, i) => (
            <div key={s.key} className={`px-[var(--gutter)] lg:block lg:px-6 ${i === shown ? "block" : "hidden"}`}>
              <Link href={`/search?s=${s.key}`}
                className="press pointer-events-auto t-small inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 font-semibold text-ink backdrop-blur lg:float-right">
                <i className="dot" data-s={s.key} />{s.label}<ArrowRight size={14} className="text-gray" />
              </Link>
            </div>
          ))}
        </div>

        {/* Phone: which photo is showing, tap to switch */}
        <div className="absolute right-[var(--gutter)] top-6 flex gap-1.5 lg:hidden">
          {SECTORS.map((s, i) => (
            <button key={s.key} type="button" onClick={() => setShown(i)} aria-label={`Show ${s.label}`}
              className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${i === shown ? "w-5 bg-white" : "w-1.5 bg-white/50"}`} />
          ))}
        </div>
      </section>

      <div className="wrap">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-6 border-b border-hairline py-8 lg:grid-cols-4 lg:py-10">
          {PERKS.map(({ icon: Icon, title, line }) => (
            <li key={title} className="min-w-0">
              <Icon size={22} strokeWidth={1.8} />
              <p className="mt-3 text-[16px] font-semibold">{title}</p>
              <p className="t-small mt-1 text-gray">{line}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
