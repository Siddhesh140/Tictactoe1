"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimate } from "motion/react";
import { ArrowLeft, BadgeCheck, Building2, Mail, MapPin } from "lucide-react";
import { useApp, type User } from "@/lib/store";
import { Confetti, EASE_OUT, Sheet, Tick, Wordmark } from "@/components/ui/kit";

type Step = 0 | 1 | 2 | 3;
const GENERIC = ["gmail", "yahoo", "outlook", "hotmail", "icloud", "rediffmail", "proton"];
const STATES: Record<string, [string, string]> = {
  "27": ["Pune", "Maharashtra"], "24": ["Rajkot", "Gujarat"], "23": ["Indore", "Madhya Pradesh"], "29": ["Bengaluru", "Karnataka"],
  "33": ["Chennai", "Tamil Nadu"], "07": ["Delhi", "Delhi"], "09": ["Noida", "Uttar Pradesh"], "36": ["Hyderabad", "Telangana"], "32": ["Kochi", "Kerala"], "08": ["Jaipur", "Rajasthan"],
};

function companyFrom(email: string) {
  const dom = email.split("@")[1]?.split(".")[0] ?? "";
  if (!dom || GENERIC.includes(dom.toLowerCase())) return "Kumar Food Products";
  return dom.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) + " Pvt Ltd";
}

export function AuthSheet() {
  const { sheet, closeSheet, finishAuth } = useApp();
  const open = sheet?.kind === "auth";
  const [step, setStep] = useState<Step>(0);
  const [dir, setDir] = useState(1);
  const [email, setEmail] = useState("");
  const [gst, setGst] = useState("");
  const [co, setCo] = useState<User | null>(null);

  useEffect(() => { if (open) { setStep(0); setCo(null); } }, [open]);

  const go = (s: Step) => { setDir(s > step ? 1 : -1); setStep(s); };

  return (
    <Sheet open={open} onClose={closeSheet} label="Join BnS">
      <div className="relative min-h-[420px] overflow-hidden md:min-h-[440px]">
        <div className="mb-6 flex items-center gap-3 pr-10">
          {step > 0 && step < 3 ? (
            <button type="button" className="icon-btn -ml-2" onClick={() => go((step - 1) as Step)} aria-label="Back"><ArrowLeft size={18} /></button>
          ) : <Wordmark className="text-[24px]" />}
          {step < 3 && (
            <div className="flex flex-1 gap-1.5" aria-label={`Step ${step + 1} of 3`}>
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-wash">
                  <motion.span className="block h-full rounded-full bg-ink" initial={false} animate={{ scaleX: step >= i ? 1 : 0 }} style={{ originX: 0 }} transition={{ duration: 0.4, ease: EASE_OUT }} />
                </span>
              ))}
            </div>
          )}
        </div>
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.div key={step} custom={dir}
            variants={{ in: (d: number) => ({ x: d * 48, opacity: 0 }), show: { x: 0, opacity: 1 }, out: (d: number) => ({ x: d * -48, opacity: 0 }) }}
            initial="in" animate="show" exit="out" transition={{ duration: 0.28, ease: EASE_OUT }}>
            {step === 0 && <EmailStep reason={sheet?.kind === "auth" ? sheet.reason : ""} email={email} setEmail={setEmail} next={() => go(1)} />}
            {step === 1 && <CodeStep email={email} next={() => go(2)} />}
            {step === 2 && <GstStep gst={gst} setGst={setGst} email={email} co={co} setCo={setCo} next={() => go(3)} />}
            {step === 3 && co && <DoneStep co={co} done={() => finishAuth(co)} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </Sheet>
  );
}

function EmailStep({ reason, email, setEmail, next }: { reason: string; email: string; setEmail: (s: string) => void; next: () => void }) {
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (ok) next(); }}>
      <h2 className="t-h1">Join BnS free</h2>
      <p className="t-body mt-2 text-gray">{reason || "One account to buy, sell and talk to other owners."}</p>
      <label className="label mt-7" htmlFor="em">Work email</label>
      <div className="relative">
        <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray" />
        <input id="em" type="email" inputMode="email" autoComplete="email" autoFocus className="field !pl-11" placeholder="you@company.in" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <button type="submit" className="btn btn-coral btn-lg btn-block mt-4" disabled={!ok}>Send me a code</button>
      <p className="t-small mt-4 text-gray">We email you a 6 digit code. No password to remember.</p>
      <ul className="mt-7 grid grid-cols-3 gap-2 border-t border-hairline pt-6 text-center">
        {[["₹0", "to join"], ["1 min", "to sign up"], ["0%", "commission"]].map(([v, l]) => (
          <li key={l}><p className="num text-[22px] font-bold tracking-tight">{v}</p><p className="t-micro text-gray">{l}</p></li>
        ))}
      </ul>
    </form>
  );
}

function CodeStep({ email, next }: { email: string; next: () => void }) {
  const [digits, setDigits] = useState<string[]>(Array(6).fill(""));
  const [err, setErr] = useState(false);
  const [left, setLeft] = useState(30);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const [scope, animate] = useAnimate();

  useEffect(() => { refs.current[0]?.focus(); }, []);
  useEffect(() => { if (left <= 0) return; const t = setTimeout(() => setLeft((l) => l - 1), 1000); return () => clearTimeout(t); }, [left]);

  const check = (d: string[]) => {
    const code = d.join("");
    if (code.length < 6) return;
    if (code === "000000") {
      setErr(true);
      animate(scope.current, { x: [0, -10, 10, -7, 7, -3, 0] }, { duration: 0.4 });
      setTimeout(() => { setDigits(Array(6).fill("")); refs.current[0]?.focus(); }, 450);
      return;
    }
    setTimeout(next, 260);
  };
  const set = (i: number, v: string) => {
    const clean = v.replace(/\D/g, "");
    if (clean.length > 1) {
      const d = [...digits];
      clean.slice(0, 6 - i).split("").forEach((c, k) => (d[i + k] = c));
      setDigits(d); setErr(false);
      refs.current[Math.min(5, i + clean.length)]?.focus();
      check(d);
      return;
    }
    const d = [...digits]; d[i] = clean; setDigits(d); setErr(false);
    if (clean && i < 5) refs.current[i + 1]?.focus();
    check(d);
  };
  return (
    <div>
      <h2 className="t-h1">Check your email</h2>
      <p className="t-body mt-2 text-gray">Enter the code we sent to <span className="font-semibold text-ink">{email}</span></p>
      <div ref={scope} className="mt-7 flex justify-between gap-2">
        {digits.map((d, i) => (
          <motion.input key={i} ref={(el) => { refs.current[i] = el; }} value={d} inputMode="numeric" autoComplete={i === 0 ? "one-time-code" : "off"} maxLength={i === 0 ? 6 : 1} aria-label={`Digit ${i + 1}`}
            onChange={(e) => set(i, e.target.value)}
            onKeyDown={(e) => { if (e.key === "Backspace" && !digits[i] && i > 0) refs.current[i - 1]?.focus(); }}
            animate={{ scale: d ? [1, 1.08, 1] : 1 }} transition={{ duration: 0.2, ease: EASE_OUT }}
            className={`num h-14 w-full min-w-0 rounded-xl border text-center text-[22px] font-bold outline-none transition-colors focus:border-ink focus:shadow-[0_0_0_1px_var(--color-ink)] md:h-16 ${err ? "border-coral text-coral" : d ? "border-ink" : "border-[#b0b0b0]"}`} />
        ))}
      </div>
      <p className={`t-small mt-3 ${err ? "text-coral" : "text-gray"}`} aria-live="polite">{err ? "That code is wrong. Try again." : "Demo: any 6 digits work. 000000 shows a wrong code."}</p>
      <button type="button" className="tlink t-small mt-6 disabled:text-gray disabled:no-underline" disabled={left > 0} onClick={() => setLeft(30)}>
        {left > 0 ? `Send again in ${left}s` : "Send the code again"}
      </button>
    </div>
  );
}

function GstStep({ gst, setGst, email, co, setCo, next }: { gst: string; setGst: (s: string) => void; email: string; co: User | null; setCo: (u: User | null) => void; next: () => void }) {
  const [loading, setLoading] = useState(false);
  const v = gst.trim().toUpperCase();
  const ok = /^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/.test(v) || /^UDYAM-[A-Z]{2}-\d{2}-\d{7}$/.test(v);
  const look = () => {
    setLoading(true); setCo(null);
    setTimeout(() => {
      const [city, state] = STATES[v.slice(0, 2)] ?? (v.startsWith("UDYAM-") ? ["Pune", "Maharashtra"] : ["Pune", "Maharashtra"]);
      setCo({ email, gst: v, company: companyFrom(email), city: `${city}, ${state}` });
      setLoading(false);
    }, 1200);
  };
  return (
    <div>
      <h2 className="t-h1">Your GST or Udyam number</h2>
      <p className="t-body mt-2 text-gray">We check it so buyers and sellers know you are a real company.</p>
      <form className="mt-7 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (ok) look(); }}>
        <input className="field num flex-1 uppercase tracking-wider" placeholder="27AABCK1234M1Z5" value={gst} onChange={(e) => { setGst(e.target.value); setCo(null); }} aria-label="GST or Udyam number" autoFocus />
        <button type="submit" className="btn btn-dark !min-h-14" disabled={!ok || loading}>Check</button>
      </form>
      {!co && !loading && <button type="button" className="tlink t-small mt-3" onClick={() => setGst("27AABCK1234M1Z5")}>Use a sample number</button>}
      <div className="mt-5">
        <AnimatePresence mode="wait">
          {loading && (
            <motion.div key="sk" className="rounded-2xl border border-hairline p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
              <div className="flex gap-3"><div className="skel size-12 !rounded-full" /><div className="flex-1 space-y-2 pt-1"><div className="skel h-4 w-2/3" /><div className="skel h-3 w-1/2" /></div></div>
              <div className="skel mt-5 h-3 w-full" />
            </motion.div>
          )}
          {co && (
            <motion.div key="co" initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.32, ease: EASE_OUT }}>
              <div className="rounded-2xl border border-ink p-5">
                <div className="flex items-start gap-3">
                  <span className="grid size-12 place-items-center rounded-full bg-canvas"><Building2 size={22} /></span>
                  <div className="min-w-0 flex-1">
                    <p className="t-h3 truncate">{co.company}</p>
                    <p className="t-small flex items-center gap-1 text-gray"><MapPin size={13} />{co.city}</p>
                  </div>
                  <span className="pill-soft pill-ok"><BadgeCheck size={13} />Active</span>
                </div>
                <p className="t-small num mt-4 border-t border-hairline pt-3 text-gray">{co.gst.startsWith("UDYAM") ? "Udyam" : "GSTIN"} {co.gst}</p>
              </div>
              <button type="button" className="btn btn-coral btn-lg btn-block mt-4" onClick={next}>Yes, this is my company</button>
              <button type="button" className="btn btn-block mt-1 !font-medium text-gray" onClick={() => { setCo(null); setGst(""); }}>Not mine, try another number</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function DoneStep({ co, done }: { co: User; done: () => void }) {
  return (
    <div className="relative flex flex-col items-center pt-6 text-center">
      <Confetti />
      <Tick />
      <h2 className="t-h1 mt-6">You are in</h2>
      <p className="t-body mt-2 max-w-[22em] text-gray">{co.company} is on BnS. Our team checks your number within a working day. You can buy and post right now.</p>
      <button type="button" className="btn btn-coral btn-lg btn-block mt-8" onClick={done} autoFocus>Continue</button>
    </div>
  );
}
