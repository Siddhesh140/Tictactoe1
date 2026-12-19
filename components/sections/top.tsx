"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import { usePreview } from "@/components/ui/preview";
import { Chevron } from "@/components/ui/kit";
import { CATEGORIES, HERO, NAV } from "@/lib/data";

export function Ribbon() {
  const { go } = usePreview();
  return (
    <div className="bg-canvas">
      <p className="wrap t-caption py-3 text-center text-deep">
        Listing is free and BnS takes 0% commission.{" "}
        <button type="button" className="link" onClick={() => go("How selling works", "How listing, enquiries and requirements work for sellers, step by step.")}>
          See how selling works<Chevron />
        </button>
      </p>
    </div>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`mark ${className}`}>BnS<i>.</i></span>;
}

export function Nav() {
  const { go, join, search } = usePreview();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className="sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300"
      style={{
        height: "var(--nav-h)",
        background: scrolled ? "rgb(250 250 252 / 0.8)" : "rgb(255 255 255 / 0.92)",
        borderColor: scrolled ? "rgb(0 0 0 / 0.08)" : "transparent",
        backdropFilter: "saturate(180%) blur(20px)",
        WebkitBackdropFilter: "saturate(180%) blur(20px)",
      }}
    >
      <nav className="wrap grid h-full grid-cols-[1fr_auto_1fr] items-center md:flex md:justify-between" aria-label="Main">
        {/* Phone: search left, wordmark centre, Join free right */}
        <button type="button" className="icon-btn -ml-2 justify-self-start bg-transparent md:hidden" onClick={search} aria-label="Search">
          <Search size={20} strokeWidth={1.75} />
        </button>
        <a href="#top" className="justify-self-center text-ink no-underline md:justify-self-auto" aria-label="BnS home">
          <Wordmark className="text-[24px] md:text-[26px]" />
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <li key={n.label}>
              <button type="button" className="t-micro text-[13px] text-ink/80 transition-colors duration-200 hover:text-ink" onClick={() => go(n.label, n.what)}>
                {n.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-self-end gap-2">
          <button type="button" className="icon-btn hidden bg-transparent md:inline-grid" onClick={search} aria-label="Search">
            <Search size={17} strokeWidth={1.75} />
          </button>
          <button type="button" className="btn btn-sm btn-primary" onClick={() => join("join")}>Join free</button>
        </div>
      </nav>
    </header>
  );
}

export function Hero() {
  const { go, join } = usePreview();
  return (
    <section id="top" className="overflow-hidden pb-16 pt-14 md:pb-24 md:pt-24" aria-labelledby="hero-h">
      <div className="wrap md:text-center">
        <p className="enter t-body-lg font-semibold" style={{ ["--d" as string]: "0ms" }}>{HERO.eyebrow}</p>
        <h1 id="hero-h" className="t-display mx-auto mt-3 max-w-[11.5em] md:mt-4">
          <span className="enter block" style={{ ["--d" as string]: "60ms" }}>{HERO.title}</span>
          <span className="enter block text-gray" style={{ ["--d" as string]: "130ms" }}>{HERO.title2}</span>
        </h1>
        <p className="enter t-body-lg mt-6 max-w-[30em] text-deep md:mx-auto md:mt-8" style={{ ["--d" as string]: "200ms" }}>
          {HERO.lead}
        </p>
        <div className="enter mt-8 flex flex-col gap-3 sm:flex-row md:justify-center" style={{ ["--d" as string]: "260ms" }}>
          <button type="button" className="btn btn-primary btn-lg" onClick={() => join("list")}>List products free</button>
          <button type="button" className="btn btn-ghost btn-lg" onClick={() => go("Requirements", "Open requirements from wholesalers, brands and factories. Read every one free, then reply with your price.")}>
            Browse requirements
          </button>
        </div>
        <p className="enter t-caption mt-5 text-gray" style={{ ["--d" as string]: "300ms" }}>{HERO.note}</p>
      </div>

      {/* Three photos: one per industry. A row on laptops, a sideways rail on phones. */}
      <div className="wrap mt-12 md:mt-20">
        <ul className="rail md:!m-0 md:grid-flow-row md:grid-cols-3 md:gap-5 md:overflow-visible md:!p-0">
          {HERO.photos.map((p, i) => (
            <li key={p.key} className="w-[78vw] max-w-[340px] md:w-auto md:max-w-none">
              <button
                type="button"
                onClick={() => go(p.label, `Every ${p.label.toLowerCase()} listing from checked makers.`)}
                className="press enter-img zoom relative block aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-canvas md:aspect-[3/4]"
                style={{ ["--d" as string]: `${320 + i * 110}ms` }}
              >
                <Image src={p.src} alt={p.label} fill priority sizes="(min-width: 734px) 33vw, 78vw" className="object-cover" style={{ objectPosition: p.pos }} />
                <span className="t-caption absolute bottom-4 left-4 flex items-center gap-2 rounded-[36px] bg-paper/95 px-3.5 py-2 font-medium backdrop-blur">
                  <i className="dot" data-s={p.key} aria-hidden="true" />{p.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Categories() {
  const { go } = usePreview();
  return (
    <nav className="pb-20 md:pb-28" aria-label="Categories">
      <div className="wrap">
        <ul className="rail !gap-2 md:!m-0 md:flex md:flex-wrap md:justify-center md:!gap-x-4 md:!gap-y-6 md:overflow-visible md:!p-0">
          {CATEGORIES.map((c) => (
            <li key={c.label} className="w-[96px] md:w-[104px]">
              <button type="button" className="press group flex w-full flex-col items-center gap-3 text-center" onClick={() => go(c.label, `${c.label} from checked makers, with prices and minimum orders.`)}>
                <span className="zoom relative block size-[80px] overflow-hidden rounded-full bg-canvas md:size-[88px]">
                  <Image src={c.img} alt="" fill sizes="88px" className="object-cover" />
                </span>
                <span className="t-caption text-deep transition-colors group-hover:text-ink">{c.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
