"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Check, ClipboardList, House, Package, Plus, UserRound, UsersRound } from "lucide-react";
import { usePreview } from "@/components/ui/preview";
import { Chevron, Reveal } from "@/components/ui/kit";
import { Wordmark } from "./top";
import { CHECKS, FAQ, FOOTER, READY } from "@/lib/data";

export function Checks() {
  return (
    <section className="band" aria-labelledby="chk-h">
      <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 id="chk-h" className="t-heading">{CHECKS.title}</h2>
          <p className="t-body-lg mt-4 text-gray">{CHECKS.lead}</p>
        </Reveal>
        <ul className="grid content-start">
          {CHECKS.rows.map((t, i) => (
            <Reveal as="li" key={t} delay={i * 70} className="flex items-start gap-4 border-b border-wash py-5 first:pt-0 md:first:pt-2">
              <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-ink text-paper" aria-hidden="true">
                <Check size={15} strokeWidth={3} />
              </span>
              <span className="t-body-lg">{t}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  const { go } = usePreview();
  const [open, setOpen] = useState(0);
  return (
    <section className="band band-gray" aria-labelledby="faq-h">
      <div className="wrap max-w-[880px]">
        <Reveal as="h2" className="t-heading text-center" id="faq-h">Questions</Reveal>
        <div className="mt-10 overflow-hidden rounded-[28px] bg-paper md:mt-14">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-wash last:border-0">
                <h3>
                  <button
                    type="button"
                    className="acc-btn flex w-full items-center justify-between gap-6 px-6 py-6 text-left md:px-8"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="text-[19px] font-semibold leading-snug tracking-[-0.01em] md:text-[21px]">{f.q}</span>
                    <Plus size={22} strokeWidth={1.75} className="acc-icon shrink-0 text-deep" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-${i}`} className="acc-panel" data-open={isOpen} role="region" aria-hidden={!isOpen}>
                  <div>
                    <p className="t-body-lg max-w-[36em] px-6 pb-7 text-deep md:px-8">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="t-body-lg mt-8 text-center text-gray">
          Still unsure?{" "}
          <button type="button" className="link" onClick={() => go("Contact", "Write to the BnS team or call during working hours.")}>
            Contact us<Chevron />
          </button>
        </p>
      </div>
    </section>
  );
}

export function Ready() {
  const { go, join } = usePreview();
  return (
    <section id="ready" className="relative isolate overflow-hidden bg-ink text-paper" aria-labelledby="ready-h">
      <Image src={READY.photo} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-55" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(29_29_31/0.2)_0%,rgb(29_29_31/0.75)_100%)]" aria-hidden="true" />
      <div className="wrap flex min-h-[560px] flex-col items-center justify-center py-28 text-center md:min-h-[680px]">
        <Reveal as="h2" className="t-heading-lg" id="ready-h">{READY.title}</Reveal>
        <Reveal as="p" delay={80} className="t-body-lg mt-4 text-white/85">{READY.sub}</Reveal>
        <Reveal delay={160} className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <button type="button" className="btn btn-primary btn-lg" onClick={() => join("list")}>List products free</button>
          <button type="button" className="btn btn-ghost-light btn-lg" onClick={() => go("All products", "Every product from checked makers, newest first.")}>Browse products</button>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const { go } = usePreview();
  return (
    <footer className="bg-canvas pb-[calc(var(--tab-h)+24px)] pt-16 md:pb-10">
      <div className="wrap">
        <div className="grid gap-10 border-b border-hairline pb-10 md:grid-cols-[1.3fr_repeat(4,1fr)] md:gap-8">
          <div>
            <Wordmark className="text-[30px]" />
            <p className="t-caption mt-4 max-w-[26em] text-gray">{FOOTER.line}</p>
          </div>
          {FOOTER.columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="t-micro font-semibold text-ink">{c.title}</h2>
              <ul className="mt-3 grid gap-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <button type="button" className="t-micro text-gray transition-colors hover:text-ink hover:underline" onClick={() => go(l)}>{l}</button>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="t-micro flex flex-col gap-3 pt-6 text-gray md:flex-row md:items-center md:justify-between">
          <p>Copyright © 2026 BnS. Made for Indian makers.</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {FOOTER.legal.map((l) => (
              <li key={l} className="md:border-l md:border-hairline md:pl-4 md:first:border-0 md:first:pl-0">
                <button type="button" className="hover:text-ink hover:underline" onClick={() => go(l)}>{l}</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

const TABS = [
  { label: "Home", Icon: House },
  { label: "Products", Icon: Package },
  { label: "Requirements", Icon: ClipboardList },
  { label: "Socials", Icon: UsersRound },
  { label: "Profile", Icon: UserRound },
];

/** Phones only: the app's bottom tab bar. */
export function TabBar() {
  const { go, join } = usePreview();
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-black/[0.08] md:hidden"
      style={{ background: "rgb(250 250 252 / 0.86)", backdropFilter: "saturate(180%) blur(20px)", WebkitBackdropFilter: "saturate(180%) blur(20px)", paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="App"
    >
      <ul className="grid h-16 grid-cols-5">
        {TABS.map(({ label, Icon }, i) => (
          <li key={label}>
            <button
              type="button"
              aria-current={i === 0 ? "page" : undefined}
              className={`press flex h-full w-full flex-col items-center justify-center gap-1 text-[11px] font-medium tracking-[-0.005em] ${i === 0 ? "text-ink" : "text-dot"}`}
              onClick={() => {
                if (i === 0) window.scrollTo({ top: 0, behavior: "smooth" });
                else if (label === "Profile") join("join");
                else go(label);
              }}
            >
              <Icon size={23} strokeWidth={i === 0 ? 2.1 : 1.6} aria-hidden="true" />
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * Phones only: "List products free" slides up above the tab bar once the hero's
 * buttons scroll away, and hides while another copy of it is on screen.
 */
export function PhoneBar() {
  const { join } = usePreview();
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("top");
    const others = ["free", "ready"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!hero) return;
    let frame = 0;
    const visible = (el: HTMLElement) => { const b = el.getBoundingClientRect(); return b.bottom > 0 && b.top < window.innerHeight; };
    const check = () => {
      frame = 0;
      const heroCtas = hero.querySelector(".btn-primary");
      const past = heroCtas ? heroCtas.getBoundingClientRect().bottom < 0 : false;
      setShown(past && !others.some(visible));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);
  return (
    <div className="phone-bar fixed inset-x-0 z-30 px-4 md:hidden" style={{ bottom: "calc(var(--tab-h) + 12px)" }} data-shown={shown} aria-hidden={!shown}>
      <button type="button" className="btn btn-primary btn-lg w-full" tabIndex={shown ? 0 : -1} onClick={() => join("list")}>List products free</button>
    </div>
  );
}
