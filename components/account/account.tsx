"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BadgeCheck, Bookmark, Check, ChevronRight, ClipboardList, Crown, LogOut, Mail, MapPin, MessageCircle, Pencil, Phone, Store as StoreIcon, UserRound } from "lucide-react";
import { toast } from "sonner";
import { DEFAULT_PROFILE, useApp, type Profile } from "@/lib/store";
import { SECTOR_LABEL, type Kind } from "@/lib/data";
import { Avatar, Sheet } from "@/components/ui/kit";
import { PhoneTop } from "@/components/shell/shell";
import { StorePage } from "@/components/market/store-page";

const COVERS = [
  "/img/free-snacks.webp", "/img/food-line.webp", "/img/who-food.webp", "/img/free-packing-line.webp",
  "/img/who-packaging.webp", "/img/free-cnc.webp", "/img/card-machining.webp", "/img/hero-machining-workshop.webp",
];

/* ── Profile ────────────────────────────────────────────────────────── */
export function Account() {
  const { user, ready, requireAuth, myStore, myProducts, member, unread, saved, myReqs } = useApp();
  const [edit, setEdit] = useState(false);
  const [logout, setLogout] = useState(false);

  if (ready && (!user || !myStore)) {
    return (
      <main className="page">
        <PhoneTop back title="Profile" />
        <div className="mx-auto max-w-sm px-6 py-20 text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-canvas"><UserRound size={28} /></span>
          <h1 className="t-h1 mt-5">Your company on BnS</h1>
          <p className="t-body mt-2 text-gray">Join free to get a storefront, save products and talk to makers.</p>
          <button type="button" className="btn btn-coral btn-lg mt-6" onClick={() => requireAuth("Join free to set up your company profile.")}>Join free</button>
        </div>
      </main>
    );
  }
  if (!user || !myStore) return <main className="page" />;

  const rows: [typeof StoreIcon, string, string, React.ReactNode?][] = [
    [StoreIcon, "Seller hub", "/sell", <span key="p" className="t-small text-gray">{myProducts.length} products</span>],
    [MessageCircle, "Messages", "/messages", unread ? <span key="u" className="grid h-5 min-w-5 place-items-center rounded-full bg-coral px-1.5 text-[11px] font-bold text-white">{unread}</span> : undefined],
    [Bookmark, "Saved", "/saved", <span key="s" className="t-small text-gray">{saved.length}</span>],
    [ClipboardList, "Your requirements", "/requirements", <span key="r" className="t-small text-gray">{myReqs.length}</span>],
    [Crown, "Membership", "/pricing", <span key="m" className={`pill-soft ${member ? "pill-coral" : ""}`}>{member ? "Member" : "Free plan"}</span>],
  ];

  return (
    <main className="page">
      <PhoneTop back title="Profile" />
      <div className="mx-auto max-w-[720px] px-[var(--gutter)] pt-5 lg:pt-10">
        <h1 className="t-h1 hidden lg:block">Profile</h1>

        <section className="mt-0 flex items-center gap-4 lg:mt-6">
          <Avatar name={user.company} tone="me" size={64} />
          <div className="min-w-0 flex-1">
            <p className="t-h2 truncate">{user.company}</p>
            <p className="t-small truncate text-gray">{user.email}</p>
            <span className="pill-soft pill-ok mt-1.5"><BadgeCheck size={13} />{myStore.checks[0]} checked</span>
          </div>
        </section>

        {/* Storefront card: cover frame kept (16:10, 28px corners, overlapping initial) */}
        <section className="mt-7 overflow-hidden rounded-[28px] ring-1 ring-black/[0.08]">
          <Link href="/storefront" className="zoom relative block aspect-[16/7] overflow-hidden bg-canvas">
            <Image src={myStore.cover} alt="" fill sizes="720px" className="object-cover" />
            <span className="badge absolute left-4 top-4">Your storefront</span>
          </Link>
          <div className="relative px-5 pb-5">
            <span className="-mt-8 mb-2 grid size-16 place-items-center rounded-full border-4 border-white bg-canvas font-mark text-[26px]" aria-hidden="true">{user.company.charAt(0)}</span>
            <p className="t-h3">{myStore.name}</p>
            <p className="t-small flex items-center gap-1.5 text-gray"><i className="dot" data-s={myStore.kind} />{SECTOR_LABEL[myStore.kind]} · {myStore.what} · {myStore.city}</p>
            <p className="t-small mt-2 text-gray">{myProducts.length} products · {myStore.followers} followers</p>
            <div className="mt-4 flex gap-2">
              <Link href="/storefront" className="btn btn-dark flex-1">View storefront</Link>
              <button type="button" className="btn btn-line flex-1" onClick={() => setEdit(true)}><Pencil size={16} />Edit</button>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="t-micro mb-2 px-1 font-bold uppercase tracking-wide text-gray">Company</h2>
          <dl className="divide-y divide-hairline rounded-2xl border border-hairline">
            {[[BadgeCheck, myStore.checks[0] === "GST" ? "GSTIN" : "Udyam", user.gst], [MapPin, "City", user.city], [Mail, "Email", user.email]].map(([I, l, v]) => {
              const Icon = I as typeof Mail;
              return (
                <div key={l as string} className="flex items-center gap-3 px-4 py-3.5">
                  <Icon size={18} className="shrink-0 text-gray" /><dt className="t-small w-20 shrink-0 text-gray">{l as string}</dt><dd className="t-small num min-w-0 truncate font-semibold">{v as string}</dd>
                </div>
              );
            })}
          </dl>
        </section>

        <section className="mt-8">
          <h2 className="t-micro mb-2 px-1 font-bold uppercase tracking-wide text-gray">Your BnS</h2>
          <ul className="divide-y divide-hairline rounded-2xl border border-hairline">
            {rows.map(([Icon, l, h, extra]) => (
              <li key={h}>
                <Link href={h} className="press flex min-h-14 items-center gap-3 px-4 py-3 hover:bg-canvas">
                  <Icon size={20} className="shrink-0" /><span className="flex-1 text-[15px] font-medium">{l}</span>{extra}<ChevronRight size={18} className="text-gray" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <button type="button" onClick={() => setLogout(true)} className="press mt-8 flex min-h-14 w-full items-center gap-3 rounded-2xl border border-hairline px-4 text-left text-[15px] font-semibold text-coral-deep hover:bg-coral-soft">
          <LogOut size={20} />Log out
        </button>
        <p className="t-micro mt-6 text-center text-gray">BnS prototype. Companies shown are examples.</p>
      </div>

      <EditStorefront open={edit} onClose={() => setEdit(false)} />
      <LogoutSheet open={logout} onClose={() => setLogout(false)} />
    </main>
  );
}

/* ── Your storefront, as buyers see it ──────────────────────────────── */
export function OwnStorefront() {
  const { myStore, ready, requireAuth } = useApp();
  const [edit, setEdit] = useState(false);
  if (ready && !myStore) {
    return (
      <main className="page">
        <PhoneTop back title="Your storefront" />
        <div className="mx-auto max-w-sm px-6 py-20 text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-canvas"><StoreIcon size={28} /></span>
          <h1 className="t-h1 mt-5">Get a free storefront</h1>
          <p className="t-body mt-2 text-gray">Your products, your unit and your checks on one page buyers can trust.</p>
          <button type="button" className="btn btn-coral btn-lg mt-6" onClick={() => requireAuth("Join free to get your storefront.")}>Join free</button>
        </div>
      </main>
    );
  }
  if (!myStore) return <main className="page" />;
  return (
    <>
      <StorePage s={myStore} own={{ onEdit: () => setEdit(true) }} />
      <EditStorefront open={edit} onClose={() => setEdit(false)} />
    </>
  );
}

/* ── Edit storefront ────────────────────────────────────────────────── */
function EditStorefront({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { user, profile, saveProfile } = useApp();
  const [f, setF] = useState<Profile>(DEFAULT_PROFILE);
  const [company, setCompany] = useState("");
  useEffect(() => { if (open) { setF(profile ?? DEFAULT_PROFILE); setCompany(user?.company ?? ""); } }, [open, profile, user]);
  const set = <K extends keyof Profile>(k: K, v: Profile[K]) => setF((x) => ({ ...x, [k]: v }));
  const ok = company.trim().length > 1;

  return (
    <Sheet open={open} onClose={onClose} label="Edit storefront" size="lg">
      <h2 className="t-h2 pr-10">Edit storefront</h2>
      <p className="label mt-6">Cover photo</p>
      <div className="noscroll -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {COVERS.map((src) => (
          <button key={src} type="button" onClick={() => set("cover", src)} aria-pressed={f.cover === src}
            className={`press relative aspect-[16/10] w-32 shrink-0 overflow-hidden rounded-[14px] ${f.cover === src ? "ring-2 ring-ink ring-offset-2" : ""}`}>
            <Image src={src} alt="" fill sizes="128px" className="object-cover" />
            {f.cover === src && <span className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-full bg-ink text-white"><Check size={14} strokeWidth={3} /></span>}
          </button>
        ))}
      </div>
      <label className="label mt-6" htmlFor="es-name">Company name</label>
      <input id="es-name" className="field" value={company} onChange={(e) => setCompany(e.target.value)} />
      <p className="label mt-6">You are a</p>
      <div className="flex flex-wrap gap-2">
        {(["food", "packaging", "machining", "wholesaler"] as Kind[]).map((k) => (
          <button key={k} type="button" className="chip" aria-pressed={f.sector === k} onClick={() => set("sector", k)}><i className="dot" data-s={k} />{k === "wholesaler" ? "Wholesaler" : `${SECTOR_LABEL[k]} maker`}</button>
        ))}
      </div>
      <label className="label mt-6" htmlFor="es-what">What you make or stock</label>
      <input id="es-what" className="field" placeholder="Namkeen and sweets" value={f.what} onChange={(e) => set("what", e.target.value)} />
      <label className="label mt-6" htmlFor="es-about">About your unit</label>
      <textarea id="es-about" className="field" rows={3} placeholder="Capacity, machines, who you supply, since when" value={f.about} onChange={(e) => set("about", e.target.value)} />
      <label className="label mt-6" htmlFor="es-ph">Phone for buyers <span className="font-normal text-gray">Optional</span></label>
      <div className="relative"><Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray" />
        <input id="es-ph" inputMode="tel" className="field num !pl-11" placeholder="98765 43210" value={f.phone} onChange={(e) => set("phone", e.target.value.replace(/[^\d ]/g, ""))} /></div>
      <div className="mt-8 flex justify-end gap-2">
        <button type="button" className="btn btn-line" onClick={onClose}>Cancel</button>
        <button type="button" className="btn btn-coral" disabled={!ok} onClick={() => { saveProfile(f, company.trim()); onClose(); toast("Storefront updated", { description: "Buyers see the changes now." }); }}>Save</button>
      </div>
    </Sheet>
  );
}

/* ── Log out, with a confirm step ───────────────────────────────────── */
export function LogoutSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { signOut } = useApp();
  const router = useRouter();
  return (
    <Sheet open={open} onClose={onClose} label="Log out">
      <div className="text-center md:pt-2">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-coral-soft text-coral"><LogOut size={24} /></span>
        <h2 className="t-h2 mt-4">Log out of BnS?</h2>
        <p className="t-body mx-auto mt-2 max-w-[22em] text-gray">Your storefront, chats and saved items stay here. Log in with the same email to pick up where you left off.</p>
        <div className="mt-7 flex flex-col gap-2">
          <button type="button" className="btn btn-dark btn-lg" onClick={() => { signOut(); onClose(); toast("Logged out"); router.push("/"); }}>Log out</button>
          <button type="button" className="btn btn-lg" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </Sheet>
  );
}
