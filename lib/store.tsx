"use client";

// App state for the prototype. Lives in the browser (localStorage) so every
// flow works end to end without a backend.

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { SEED_THREADS, SELL_PHOTOS, type Kind, type Msg, type Post, type Product, type Requirement, type Store, type Thread } from "./data";

export type User = { email: string; company: string; city: string; gst: string };
export type Profile = { cover: string; about: string; sector: Kind; what: string; phone: string };

export const DEFAULT_PROFILE: Profile = { cover: SELL_PHOTOS[0].img, about: "", sector: "food", what: "Food products", phone: "" };

/** The signed-in company's storefront, shaped like any other store. */
export function ownStore(u: User, p: Profile | null): Store {
  const pr = p ?? DEFAULT_PROFILE;
  return {
    id: "me", name: u.company, kind: pr.sector, what: pr.what, city: u.city.split(",")[0], owner: "You", since: 2026,
    checks: [u.gst.startsWith("UDYAM") ? "Udyam" : "GST"], reply: "New", rating: 0, reviews: 0, cover: pr.cover,
    about: pr.about || "Add a few lines about your unit: what you make, your capacity and who you supply.", followers: 0,
  };
}

type State = {
  user: User | null;
  profile: Profile | null;
  member: boolean;
  saved: string[];
  following: string[];
  joined: string[];
  liked: string[];
  votes: Record<string, number>;
  threads: Thread[];
  myReqs: Requirement[];
  myProducts: Product[];
  myPosts: Post[];
  quoted: string[];
  seenStories: string[];
};

const INITIAL: State = {
  user: null,
  profile: null,
  member: false,
  saved: [],
  following: [],
  joined: [],
  liked: [],
  votes: {},
  threads: SEED_THREADS,
  myReqs: [],
  myProducts: [],
  myPosts: [],
  quoted: [],
  seenStories: [],
};

const KEY = "bns-proto-v2";

type DistOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
export type MsgInput = DistOmit<Msg, "id" | "time">;

type Sheet =
  | { kind: "auth"; reason: string }
  | { kind: "enquiry"; productId: string }
  | { kind: "quote"; reqId: string }
  | null;

type Ctx = State & {
  ready: boolean;
  sheet: Sheet;
  closeSheet: () => void;
  requireAuth: (reason: string, then?: () => void) => void;
  finishAuth: (u: User) => void;
  signOut: () => void;
  saveProfile: (p: Profile, company?: string) => void;
  myStore: Store | null;
  openEnquiry: (productId: string) => void;
  openQuote: (reqId: string) => void;
  toggleSave: (id: string) => boolean;
  toggleFollow: (id: string) => boolean;
  toggleJoin: (id: string) => boolean;
  toggleLike: (id: string) => boolean;
  vote: (postId: string, i: number) => void;
  becomeMember: () => void;
  sendEnquiry: (o: { store: string; product?: string; text: string }) => string;
  sendMessage: (threadId: string, msg: MsgInput) => void;
  updateMessage: (threadId: string, msgId: string, patch: Partial<Msg>) => void;
  markRead: (threadId: string) => void;
  addRequirement: (r: Requirement) => void;
  addProduct: (p: Product) => void;
  addPost: (p: Post) => void;
  markQuoted: (id: string) => void;
  seeStory: (id: string) => void;
  fly: (img: string, from: DOMRect) => void;
  flight: { id: number; img: string; from: DOMRect } | null;
  bump: number;
  unread: number;
};

const AppCtx = createContext<Ctx | null>(null);

export function useApp() {
  const c = useContext(AppCtx);
  if (!c) throw new Error("useApp outside provider");
  return c;
}

const now = () => new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
const uid = () => Math.random().toString(36).slice(2, 9);

function toggleIn(list: string[], id: string) {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [s, setS] = useState<State>(INITIAL);
  const [ready, setReady] = useState(false);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [flight, setFlight] = useState<Ctx["flight"]>(null);
  const [bump, setBump] = useState(0);
  const pending = useRef<(() => void) | null>(null);
  const stateRef = useRef(s);
  stateRef.current = s;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setS({ ...INITIAL, ...JSON.parse(raw) });
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(s));
  }, [s, ready]);

  const patch = useCallback((fn: (p: State) => Partial<State>) => setS((p) => ({ ...p, ...fn(p) })), []);

  const requireAuth = useCallback((reason: string, then?: () => void) => {
    if (stateRef.current.user) { then?.(); return; }
    pending.current = then ?? null;
    setSheet({ kind: "auth", reason });
  }, []);

  const finishAuth = useCallback((u: User) => {
    patch(() => ({ user: u }));
    setSheet(null);
    const fn = pending.current;
    pending.current = null;
    // Run the saved action after the sheet has gone.
    if (fn) setTimeout(fn, 320);
  }, [patch]);

  const sendMessage = useCallback((threadId: string, msg: MsgInput) => {
    patch((p) => ({
      threads: p.threads.map((t) => t.id === threadId ? { ...t, msgs: [...t.msgs, { ...msg, id: uid(), time: now() } as Msg] } : t),
    }));
  }, [patch]);

  const reply = useCallback((threadId: string, text: string, delay = 1800) => {
    setTimeout(() => {
      patch((p) => ({
        threads: p.threads.map((t) => t.id === threadId ? { ...t, unread: t.unread + 1, msgs: [...t.msgs, { id: uid(), from: "them", type: "text", text, time: now() }] } : t),
      }));
    }, delay);
  }, [patch]);

  const sendEnquiry = useCallback((o: { store: string; product?: string; text: string }) => {
    const existing = stateRef.current.threads.find((t) => t.store === o.store && t.product === o.product);
    const id = existing?.id ?? `t-${uid()}`;
    const msg: Msg = { id: uid(), from: "me", type: "text", text: o.text, time: now() };
    patch((p) => {
      const has = p.threads.some((t) => t.id === id);
      const threads = has
        ? p.threads.map((t) => (t.id === id ? { ...t, msgs: [...t.msgs, msg] } : t))
        : [{ id, store: o.store, product: o.product, unread: 0, msgs: [msg] }, ...p.threads];
      // Most recent thread first.
      const t = threads.find((x) => x.id === id)!;
      return { threads: [t, ...threads.filter((x) => x.id !== id)] };
    });
    reply(id, "Thanks for the enquiry. We will send a quote within the hour.", 2400);
    return id;
  }, [patch, reply]);

  const value = useMemo<Ctx>(() => ({
    ...s,
    ready,
    sheet,
    closeSheet: () => { pending.current = null; setSheet(null); },
    requireAuth,
    finishAuth,
    // Logging out keeps this device's demo data, like a real account would keep it on the server.
    signOut: () => { setSheet(null); patch(() => ({ user: null })); },
    saveProfile: (pr, company) => patch((p) => ({ profile: pr, user: p.user && company ? { ...p.user, company } : p.user })),
    myStore: s.user ? ownStore(s.user, s.profile) : null,
    openEnquiry: (productId) => setSheet({ kind: "enquiry", productId }),
    openQuote: (reqId) => setSheet({ kind: "quote", reqId }),
    toggleSave: (id) => { const on = !stateRef.current.saved.includes(id); patch((p) => ({ saved: toggleIn(p.saved, id) })); return on; },
    toggleFollow: (id) => { const on = !stateRef.current.following.includes(id); patch((p) => ({ following: toggleIn(p.following, id) })); return on; },
    toggleJoin: (id) => { const on = !stateRef.current.joined.includes(id); patch((p) => ({ joined: toggleIn(p.joined, id) })); return on; },
    toggleLike: (id) => { const on = !stateRef.current.liked.includes(id); patch((p) => ({ liked: toggleIn(p.liked, id) })); return on; },
    vote: (postId, i) => patch((p) => ({ votes: { ...p.votes, [postId]: i } })),
    becomeMember: () => patch(() => ({ member: true })),
    sendEnquiry,
    sendMessage,
    updateMessage: (threadId, msgId, ch) => patch((p) => ({
      threads: p.threads.map((t) => t.id === threadId ? { ...t, msgs: t.msgs.map((m) => (m.id === msgId ? ({ ...m, ...ch } as Msg) : m)) } : t),
    })),
    markRead: (threadId) => patch((p) => ({ threads: p.threads.map((t) => (t.id === threadId && t.unread ? { ...t, unread: 0 } : t)) })),
    addRequirement: (r) => patch((p) => ({ myReqs: [r, ...p.myReqs] })),
    addProduct: (pr) => patch((p) => ({ myProducts: [pr, ...p.myProducts] })),
    addPost: (po) => patch((p) => ({ myPosts: [po, ...p.myPosts] })),
    markQuoted: (id) => patch((p) => ({ quoted: [...p.quoted, id] })),
    seeStory: (id) => patch((p) => (p.seenStories.includes(id) ? {} : { seenStories: [...p.seenStories, id] })),
    fly: (img, from) => {
      setFlight({ id: Date.now(), img, from });
      setTimeout(() => setBump((b) => b + 1), 620);
    },
    flight,
    bump,
    unread: s.user ? s.threads.reduce((n, t) => n + t.unread, 0) : 0,
  }), [s, ready, sheet, flight, bump, requireAuth, finishAuth, patch, sendEnquiry, sendMessage]);

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}
