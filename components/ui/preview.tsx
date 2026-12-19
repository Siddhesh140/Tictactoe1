"use client";

// Every button on this page is a stand-in. Clicking one shows what would
// happen: a toast for a page change, a sheet for sign-up, a panel for search.

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { toast, Toaster } from "sonner";
import { ArrowRight, Search, X } from "lucide-react";

type JoinMode = "list" | "join";
type Ctx = {
  go: (title: string, what?: string) => void;
  join: (mode: JoinMode) => void;
  search: () => void;
};

const PreviewCtx = createContext<Ctx | null>(null);

export function usePreview() {
  const c = useContext(PreviewCtx);
  if (!c) throw new Error("usePreview outside PreviewProvider");
  return c;
}

type Phase = "closed" | "opening" | "open" | "closing";

/** Mount, open on the next frame, and close with a short exit before unmount. */
function usePhase(exitMs: number) {
  const [phase, setPhase] = useState<Phase>("closed");
  const open = useCallback(() => setPhase("opening"), []);
  const close = useCallback(() => setPhase((p) => (p === "closed" ? p : "closing")), []);
  useEffect(() => {
    if (phase === "opening") {
      const r = requestAnimationFrame(() => requestAnimationFrame(() => setPhase("open")));
      return () => cancelAnimationFrame(r);
    }
    if (phase === "closing") {
      const t = setTimeout(() => setPhase("closed"), exitMs);
      return () => clearTimeout(t);
    }
  }, [phase, exitMs]);
  const state = phase === "open" ? "open" : phase === "closing" ? "closing" : "closed";
  return { phase, state, open, close, mounted: phase !== "closed" };
}

export function PreviewProvider({ children }: { children: React.ReactNode }) {
  const sheet = usePhase(300);
  const finder = usePhase(220);
  const [mode, setMode] = useState<JoinMode>("list");
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const go = useCallback((title: string, what?: string) => {
    toast(`Opens ${title}`, { description: what ?? "This page is not part of the landing page demo.", duration: 3200 });
  }, []);
  const { open: openSheet, close: closeSheet, mounted: sheetMounted } = sheet;
  const { open: openFinder, close: closeFinder, mounted: finderMounted } = finder;
  const join = useCallback((m: JoinMode) => { closeFinder(); setMode(m); openSheet(); }, [openSheet, closeFinder]);
  const search = useCallback(() => openFinder(), [openFinder]);

  const anyOpen = sheetMounted || finderMounted;
  useEffect(() => {
    if (!anyOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { closeSheet(); closeFinder(); } };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    if (sheetMounted) document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [anyOpen, sheetMounted, closeSheet, closeFinder]);

  return (
    <PreviewCtx.Provider value={{ go, join, search }}>
      {children}
      <Toaster position="bottom-center" offset={96} mobileOffset={{ bottom: 152 }} gap={10} />
      {ready && sheet.mounted && createPortal(<JoinSheet state={sheet.state} mode={mode} onClose={sheet.close} />, document.body)}
      {ready && finder.mounted && createPortal(<SearchPanel state={finder.state} onClose={finder.close} go={go} />, document.body)}
    </PreviewCtx.Provider>
  );
}

// ── Sign-up preview ─────────────────────────────────────────────────────────

function JoinSheet({ state, mode, onClose }: { state: string; mode: JoinMode; onClose: () => void }) {
  const first = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (state === "open") first.current?.focus({ preventScroll: true });
  }, [state]);
  const list = mode === "list";
  return (
    <>
      <div className="scrim" data-state={state} onClick={onClose} aria-hidden="true" />
      <div className="sheet" data-state={state} role="dialog" aria-modal="true" aria-labelledby="join-h">
        <div className="mx-auto mb-5 h-[5px] w-9 rounded-full bg-wash md:hidden" aria-hidden="true" />
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="t-caption text-gray">{list ? "Step 1 of 3" : "Join BnS"}</p>
            <h2 id="join-h" className="t-sub mt-1">{list ? "List your products free." : "Create your free account."}</h2>
          </div>
          <button type="button" className="icon-btn -mr-1 shrink-0" onClick={onClose} aria-label="Close">
            <X size={18} strokeWidth={2} />
          </button>
        </div>
        <p className="mt-3 text-deep">
          {list
            ? "Tell us who you are. Then add your products. The BnS team checks your company within a working day."
            : "Browse products, read requirements and message makers. Joining is free."}
        </p>

        <form
          className="mt-6 grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            toast("Next: verify your company", { description: list ? "Step 2 asks for your GST or Udyam number. Food makers add FSSAI." : "You would get a 6-digit code on WhatsApp." });
          }}
        >
          <label className="grid gap-1.5">
            <span className="t-caption font-medium text-deep">Mobile number</span>
            <input ref={first} className="field num" inputMode="tel" placeholder="98765 43210" autoComplete="off" />
          </label>
          {list && (
            <label className="grid gap-1.5">
              <span className="t-caption font-medium text-deep">GST or Udyam number</span>
              <input className="field uppercase placeholder:normal-case" placeholder="27ABCDE1234F1Z5" autoComplete="off" />
            </label>
          )}
          <button type="submit" className="btn btn-primary btn-lg mt-2 w-full">
            Continue
          </button>
        </form>
        <p className="t-micro mt-4 text-center text-gray">This is a preview. Nothing you type is sent anywhere.</p>
      </div>
    </>
  );
}

// ── Search preview ──────────────────────────────────────────────────────────

const QUICK = ["Snacks and namkeen", "Stand-up pouches", "CNC turned parts", "Grey iron castings", "Spices", "Wholesalers in Pune"];

function SearchPanel({ state, onClose, go }: { state: string; onClose: () => void; go: Ctx["go"] }) {
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  useEffect(() => { if (state === "open") input.current?.focus({ preventScroll: true }); }, [state]);
  return (
    <>
      <div className="scrim" style={{ background: "rgb(0 0 0 / 0.2)" }} data-state={state} onClick={onClose} aria-hidden="true" />
      <div className="search-panel fixed inset-x-0 top-0 z-[61] bg-faded/95 backdrop-blur-xl" data-state={state} role="dialog" aria-modal="true" aria-label="Search">
        <div className="wrap max-w-[740px] pb-10 pt-4 md:pt-6">
          <form
            className="flex items-center gap-3 border-b border-hairline pb-3"
            onSubmit={(e) => { e.preventDefault(); go(`results for "${q || "everything"}"`, "Products, makers and requirements that match, from checked companies only."); onClose(); }}
          >
            <Search size={22} strokeWidth={1.75} className="shrink-0 text-gray" aria-hidden="true" />
            <input
              ref={input}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="min-w-0 flex-1 bg-transparent py-2 font-display text-[24px] font-semibold tracking-[-0.01em] outline-none placeholder:text-[#a1a1a6] md:text-[28px]"
              placeholder="Search BnS"
              aria-label="Search products, makers and requirements"
            />
            <button type="button" className="icon-btn shrink-0" onClick={onClose} aria-label="Close search"><X size={18} /></button>
          </form>
          <p className="t-micro mt-6 text-gray">Quick links</p>
          <ul className="mt-2 grid">
            {QUICK.map((t) => (
              <li key={t}>
                <button
                  type="button"
                  onClick={() => { go(`"${t}"`, "Search results from checked makers."); onClose(); }}
                  className="group flex w-full items-center gap-2 rounded-[10px] px-2 py-2.5 text-left text-[15px] text-deep transition-colors hover:bg-wash hover:text-ink"
                >
                  <ArrowRight size={14} className="text-gray" aria-hidden="true" />
                  {t}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
