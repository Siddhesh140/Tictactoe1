"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { ArrowLeft, LogOut, Menu, Search } from "lucide-react";
import { MarketIcon, MessagesIcon, ProfileIcon, RequirementsIcon, SavedIcon, SellIcon, SocialsIcon } from "@/components/ui/nav-icons";
import { toast, Toaster } from "sonner";
import { AppProvider, useApp } from "@/lib/store";
import { Avatar, EASE_OUT, useMedia, Wordmark } from "@/components/ui/kit";
import { AuthSheet } from "@/components/auth/auth-sheet";
import { EnquirySheet, QuoteSheet } from "@/components/market/sheets";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <TopNav />
        {children}
        <BottomTabs />
        <AuthSheet />
        <EnquirySheet />
        <QuoteSheet />
        <FlyLayer />
        <Toasts />
      </AppProvider>
    </MotionConfig>
  );
}

const MAIN = [
  { href: "/", label: "Market", icon: MarketIcon, match: (p: string) => p === "/" || p.startsWith("/search") || p.startsWith("/p/") || p.startsWith("/store/") || p.startsWith("/saved") },
  { href: "/requirements", label: "Requirements", icon: RequirementsIcon, match: (p: string) => p.startsWith("/requirements") },
  { href: "/socials", label: "Socials", icon: SocialsIcon, match: (p: string) => p.startsWith("/socials") },
];

/* Toasts sit at the top on phones so they never cover a sheet's button. */
function Toasts() {
  const desk = useMedia("(min-width: 744px)");
  return <Toaster position={desk ? "bottom-center" : "top-center"} offset={32} mobileOffset={{ top: 12 }} />;
}

/* ── Laptop top bar ─────────────────────────────────────────────────── */
function TopNav() {
  const path = usePathname();
  const router = useRouter();
  const { user, requireAuth, unread, bump } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [q, setQ] = useState("");
  /* On home the hero has the big search, so the header search waits
     until the hero search scrolls out of view (Airbnb does the same). */
  const [heroSearch, setHeroSearch] = useState(path === "/");
  useEffect(() => {
    if (path !== "/") { setHeroSearch(false); return; }
    setHeroSearch(true);
    let io: IntersectionObserver | null = null;
    let tries = 0;
    let raf = 0;
    const attach = () => {
      const el = document.getElementById("hero-search");
      if (!el) { if (tries++ < 60) raf = requestAnimationFrame(attach); else setHeroSearch(false); return; }
      io = new IntersectionObserver(([e]) => setHeroSearch(e.isIntersecting), { rootMargin: "-128px 0px 0px 0px" });
      io.observe(el);
    };
    attach();
    return () => { cancelAnimationFrame(raf); io?.disconnect(); };
  }, [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 4);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`sticky top-0 z-50 hidden bg-white transition-shadow duration-200 lg:block ${scrolled ? "shadow-[0_1px_0_var(--color-hairline)]" : ""}`}>
      <div className="wrap flex h-[72px] items-center gap-6">
        <Link href="/" className="shrink-0" aria-label="BnS home"><Wordmark /></Link>
        <form className={`capsule mx-auto flex h-12 w-full max-w-[520px] items-center pl-5 pr-1.5 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${heroSearch ? "pointer-events-none translate-y-1 scale-[0.96] opacity-0" : ""}`} role="search" inert={heroSearch} aria-hidden={heroSearch || undefined}
          onSubmit={(e) => { e.preventDefault(); router.push(`/search?q=${encodeURIComponent(q)}`); }}>
          <Search size={16} className="shrink-0 text-gray" />
          <input value={q} onChange={(e) => setQ(e.target.value)} className="h-full min-w-0 flex-1 bg-transparent px-3 text-[15px] outline-none placeholder:text-gray" placeholder="Search sev, pouches, EN8 shafts…" aria-label="Search products" />
          <button type="submit" className="btn btn-coral btn-sm !h-9 !min-h-9 !rounded-full">Search</button>
        </form>
        <nav className="flex shrink-0 items-center gap-1">
          <Link href="/sell" className={`rounded-full px-4 py-2.5 text-[15px] font-semibold transition-colors hover:bg-canvas ${path.startsWith("/sell") ? "bg-canvas" : ""}`}>Sell on BnS</Link>
          <Link href="/saved" className={`icon-btn ${path.startsWith("/saved") ? "text-coral" : ""}`} aria-label="Saved"><SavedIcon size={21} on={path.startsWith("/saved")} /></Link>
          <Link href="/messages" className="icon-btn relative" aria-label={`Messages${unread ? `, ${unread} unread` : ""}`} data-fly="messages">
            <MessagesIcon size={22} on={path.startsWith("/messages")} />
            <Badge n={unread} bump={bump} className="-right-0.5 -top-0.5" />
          </Link>
          {user ? <AccountMenu /> : (
            <button type="button" className="btn btn-dark btn-sm ml-2 !rounded-full" onClick={() => requireAuth("Join free. Browse, enquire and sell from one account.")}>Join free</button>
          )}
        </nav>
      </div>
      <div className="wrap flex h-14 items-end justify-center gap-10">
        {MAIN.map((m) => {
          const on = m.match(path);
          const Icon = m.icon;
          return (
            <Link key={m.href} href={m.href} className={`relative flex items-center gap-2 pb-3.5 text-[15px] font-semibold transition-colors ${on ? "text-ink" : "text-gray hover:text-ink"}`}>
              <Icon size={20} on={on} />{m.label}
              {on && <motion.span layoutId="main-tab" className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-ink" transition={{ type: "spring", stiffness: 480, damping: 38 }} />}
            </Link>
          );
        })}
      </div>
      <div className="h-px bg-hairline" />
    </header>
  );
}

function Badge({ n, bump, className = "" }: { n: number; bump: number; className?: string }) {
  return (
    <AnimatePresence>
      {n > 0 && (
        <motion.span key={bump} className={`absolute grid h-[18px] min-w-[18px] place-items-center rounded-full bg-coral px-1 text-[11px] font-bold text-white ring-2 ring-white ${className}`}
          initial={{ scale: bump ? 1.5 : 0.6, opacity: bump ? 1 : 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ type: "spring", stiffness: 520, damping: 16 }}>
          {n}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

function AccountMenu() {
  const { user, signOut, member } = useApp();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);
  if (!user) return null;
  return (
    <div ref={ref} className="relative ml-2">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}
        className="press flex items-center gap-2.5 rounded-full border border-hairline py-1 pl-3 pr-1 transition-shadow hover:shadow-[var(--shadow-float)]">
        <Menu size={16} /><Avatar name={user.company} tone="me" size={32} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="absolute right-0 top-[calc(100%+8px)] w-64 origin-top-right overflow-hidden rounded-2xl bg-white py-2 shadow-[var(--shadow-pop)]"
            initial={{ opacity: 0, scale: 0.96, y: -4 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.12 } }} transition={{ duration: 0.18, ease: EASE_OUT }}>
            <Link href="/account" onClick={() => setOpen(false)} className="flex items-center gap-3 border-b border-hairline px-4 pb-3 pt-1 hover:bg-canvas">
              <Avatar name={user.company} tone="me" size={40} />
              <span className="min-w-0">
                <span className="t-small block truncate font-semibold">{user.company}</span>
                <span className="t-micro block truncate text-gray">{member ? "Member · " : ""}View profile</span>
              </span>
            </Link>
            {[["/storefront", "Your storefront"], ["/sell", "Seller hub"], ["/messages", "Messages"], ["/saved", "Saved"], ["/requirements/new", "Post a requirement"], ["/pricing", "Membership"]].map(([h, l]) => (
              <Link key={h} href={h} onClick={() => setOpen(false)} className="block px-4 py-2.5 text-[15px] hover:bg-canvas">{l}</Link>
            ))}
            <button type="button" className="flex w-full items-center gap-2 border-t border-hairline px-4 pb-1 pt-3 text-left text-[15px] font-semibold text-coral-deep hover:bg-canvas"
              onClick={() => { signOut(); setOpen(false); toast("Logged out"); router.push("/"); }}><LogOut size={17} />Log out</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Phone bottom tabs ──────────────────────────────────────────────── */
const HIDE_TABS = [/^\/messages\/.+/, /^\/sell\/new/, /^\/requirements\/new/];

function BottomTabs() {
  const path = usePathname();
  const { unread, bump } = useApp();
  if (HIDE_TABS.some((r) => r.test(path))) return null;
  const tabs = [
    MAIN[0],
    MAIN[1],
    { href: "/sell", label: "Sell", icon: SellIcon, match: (p: string) => p.startsWith("/sell") },
    MAIN[2],
    { href: "/messages", label: "Messages", icon: MessagesIcon, match: (p: string) => p.startsWith("/messages") },
  ];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-hairline bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden" aria-label="Main">
      <ul className="mx-auto grid h-16 max-w-[560px] grid-cols-5">
        {tabs.map((t) => {
          const on = t.match(path);
          const Icon = t.icon;
          const sell = t.href === "/sell";
          return (
            <li key={t.href}>
              <Link href={t.href} className="press relative flex h-full flex-col items-center justify-center gap-1" data-fly={t.href === "/messages" ? "messages" : undefined} aria-current={on ? "page" : undefined}>
                {sell ? (
                  <span className={`grid size-10 place-items-center rounded-full text-white shadow-[0_4px_12px_rgb(255_56_92/0.35)] ${on ? "bg-coral-deep" : "bg-coral"}`}><SellIcon size={22} on={on} /></span>
                ) : (
                  <span className="relative">
                    <Icon size={25} on={on} className={on ? "text-coral" : "text-gray"} />
                    {t.href === "/messages" && <Badge n={unread} bump={bump} className="-right-2.5 -top-1.5" />}
                  </span>
                )}
                {!sell && <span className={`text-[11px] font-semibold ${on ? "text-ink" : "text-gray"}`}>{t.label}</span>}
                {on && !sell && <motion.span layoutId="bottom-tab" className="absolute top-0 h-[3px] w-8 rounded-b-full bg-coral" transition={{ type: "spring", stiffness: 480, damping: 38 }} />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ── Profile button for phone headers ───────────────────────────────── */
export function MeButton() {
  const { user, requireAuth } = useApp();
  const router = useRouter();
  if (user) {
    return <Link href="/account" className="press grid size-10 shrink-0 place-items-center" aria-label="Profile"><Avatar name={user.company} tone="me" size={32} /></Link>;
  }
  return (
    <button type="button" className="icon-btn" aria-label="Profile" onClick={() => requireAuth("Join free to get your company profile and storefront.", () => router.push("/account"))}>
      <ProfileIcon size={23} />
    </button>
  );
}

/* ── Phone page header ──────────────────────────────────────────────── */
export function PhoneTop({ title, back, right }: { title?: string; back?: string | true; right?: React.ReactNode }) {
  const router = useRouter();
  return (
    <div className="sticky top-0 z-40 flex h-14 items-center gap-2 border-b border-hairline bg-white/95 px-2 backdrop-blur-md lg:hidden">
      {back ? (
        <button type="button" className="icon-btn" aria-label="Back" onClick={() => (typeof back === "string" ? router.push(back) : router.back())}><ArrowLeft size={20} /></button>
      ) : <Link href="/" className="px-3"><Wordmark className="text-[22px]" /></Link>}
      {title && <h1 className="t-h3 min-w-0 flex-1 truncate">{title}</h1>}
      {!title && <span className="flex-1" />}
      {right ?? (!back && <MeButton />)}
    </div>
  );
}

/* ── Fly a thumbnail to the Messages tab ────────────────────────────── */
function FlyLayer() {
  const { flight } = useApp();
  const [to, setTo] = useState<DOMRect | null>(null);
  useEffect(() => {
    if (!flight) return;
    const el = [...document.querySelectorAll<HTMLElement>('[data-fly="messages"]')].find((e) => e.offsetParent !== null);
    setTo(el ? el.getBoundingClientRect() : null);
  }, [flight]);
  return (
    <AnimatePresence>
      {flight && to && (
        <motion.div key={flight.id} className="pointer-events-none fixed left-0 top-0 z-[90] overflow-hidden rounded-xl shadow-[var(--shadow-pop)]"
          style={{ width: 56, height: 56 }}
          initial={{ x: flight.from.left + flight.from.width / 2 - 28, y: flight.from.top + flight.from.height / 2 - 28, scale: 1, opacity: 1 }}
          animate={{ x: [null, (flight.from.left + to.left) / 2, to.left + to.width / 2 - 28], y: [null, Math.min(flight.from.top, to.top) - 80, to.top + to.height / 2 - 28], scale: [1, 0.9, 0.25], opacity: [1, 1, 0.2] }}
          transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1], times: [0, 0.45, 1] }}
          onAnimationComplete={() => setTo(null)}>
          <Image src={flight.img} alt="" fill sizes="56px" className="object-cover" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
