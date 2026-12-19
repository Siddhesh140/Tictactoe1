"use client";

import { useId } from "react";
import { motion } from "motion/react";

/*
  BnS navigation icons. Drawn on a 24px grid with round caps and joins.
  Each icon has an outline state and an "on" state with solid shapes, so
  the active tab reads by shape, not by colour alone. On activation the
  icon remounts (keyed on `on`) and settles with a short spring.
*/

type P = { on?: boolean; size?: number; className?: string };

const POP = { type: "spring", stiffness: 560, damping: 22, mass: 0.7 } as const;

function Frame({ on, size = 24, className = "", children, label }: P & { children: React.ReactNode; label?: string }) {
  return (
    <motion.svg
      key={on ? "on" : "off"}
      width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
      className={`shrink-0 ${className}`} aria-hidden={label ? undefined : true} role={label ? "img" : undefined} aria-label={label}
      initial={on ? { scale: 0.78 } : false} animate={{ scale: 1 }} transition={POP}
    >
      {children}
    </motion.svg>
  );
}

const fade = (on?: boolean) => ({ initial: on ? { opacity: 0 } : false, animate: { opacity: 1 }, transition: { duration: 0.16 } } as const);

/* Market: a shop with a scalloped awning. On: striped, filled awning. */
export function MarketIcon(p: P) {
  const awning = "M4.2 3.8H19.8L21.5 9A2.375 2.375 0 0 1 16.75 9A2.375 2.375 0 0 1 12 9A2.375 2.375 0 0 1 7.25 9A2.375 2.375 0 0 1 2.5 9Z";
  return (
    <Frame {...p}>
      <path d="M4.5 11.6V19A1.6 1.6 0 0 0 6.1 20.6H17.9A1.6 1.6 0 0 0 19.5 19V11.6" />
      <path d="M10 20.6V16.2A1.2 1.2 0 0 1 11.2 15H12.8A1.2 1.2 0 0 1 14 16.2V20.6" />
      {p.on ? (
        <motion.g {...fade(p.on)}>
          <path d={awning} fill="currentColor" />
          <path d="M7.25 4.6V8.6M12 4.6V8.6M16.75 4.6V8.6" stroke="#fff" strokeWidth={1.4} />
        </motion.g>
      ) : (
        <path d={awning} />
      )}
    </Frame>
  );
}

/* Requirements: a buyer's list on a clipboard, first item ticked. */
export function RequirementsIcon(p: P) {
  const ink = p.on ? "#fff" : "currentColor";
  return (
    <Frame {...p}>
      <rect x="4.5" y="4" width="15" height="17" rx="3.2" fill={p.on ? "currentColor" : "none"} />
      <rect x="8.5" y="2.4" width="7" height="3.6" rx="1.6" fill="#fff" />
      <g stroke={ink}>
        <path d="M8 11.6L9.4 13L12 10.3" strokeWidth={p.on ? 2 : 1.8} />
        <path d="M14.4 11.7H16.2" />
        <path d="M8.6 16.6H8.7M12 16.6H16.2" />
      </g>
    </Frame>
  );
}

/* Socials: a story ring around a spark. On: the ring turns to the
   yellow-to-coral story gradient and the spark fills. */
export function SocialsIcon(p: P) {
  const id = useId().replace(/:/g, "");
  const spark = "M12 7.6C12.45 10.5 13.5 11.55 16.4 12C13.5 12.45 12.45 13.5 12 16.4C11.55 13.5 10.5 12.45 7.6 12C10.5 11.55 11.55 10.5 12 7.6Z";
  return (
    <Frame {...p}>
      {p.on ? (
        <>
          <defs>
            <linearGradient id={`g${id}`} x1="4" y1="20" x2="20" y2="4" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#f2b705" />
              <stop offset="0.55" stopColor="#ff385c" />
              <stop offset="1" stopColor="#e00b41" />
            </linearGradient>
          </defs>
          <g transform="rotate(-90 12 12)">
            <motion.circle cx="12" cy="12" r="9" stroke={`url(#g${id})`} strokeWidth={2.2}
              initial={{ pathLength: 0.3 }} animate={{ pathLength: 1 }} transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }} />
          </g>
          <motion.path d={spark} fill="#ff385c" stroke="#ff385c" strokeWidth={1.2} {...fade(p.on)} />
        </>
      ) : (
        <>
          <circle cx="12" cy="12" r="9" pathLength={60} strokeDasharray="17 3" transform="rotate(-78 12 12)" />
          <path d={spark} strokeWidth={1.5} />
        </>
      )}
    </Frame>
  );
}

/* Messages: a chat bubble with typing dots. */
export function MessagesIcon(p: P) {
  const bubble = "M7 4.5H17A4 4 0 0 1 21 8.5V13.5A4 4 0 0 1 17 17.5H11.6L7.7 20.35A0.7 0.7 0 0 1 6.6 19.8V17.4A4 4 0 0 1 3 13.5V8.5A4 4 0 0 1 7 4.5Z";
  const dot = p.on ? "#fff" : "currentColor";
  return (
    <Frame {...p}>
      <path d={bubble} fill={p.on ? "currentColor" : "none"} />
      {[8.4, 12, 15.6].map((x, i) => (
        <motion.circle key={x} cx={x} cy="11" r="1.15" fill={dot} stroke="none"
          initial={p.on ? { y: 0 } : false} animate={p.on ? { y: [0, -1.6, 0] } : { y: 0 }} transition={{ duration: 0.36, delay: 0.05 + i * 0.06, ease: "easeOut" }} />
      ))}
    </Frame>
  );
}

/* Saved: a heart. */
export function SavedIcon(p: P) {
  return (
    <Frame {...p}>
      <path d="M12 20.2C12 20.2 3.4 15.3 3.4 9.1A4.6 4.6 0 0 1 12 6.9A4.6 4.6 0 0 1 20.6 9.1C20.6 15.3 12 20.2 12 20.2Z" fill={p.on ? "currentColor" : "none"} />
    </Frame>
  );
}

/* Profile: head and shoulders. */
export function ProfileIcon(p: P) {
  return (
    <Frame {...p}>
      <circle cx="12" cy="8.8" r="3.8" fill={p.on ? "currentColor" : "none"} />
      <path d="M4.8 20.2A7.2 6.4 0 0 1 19.2 20.2" fill={p.on ? "currentColor" : "none"} />
    </Frame>
  );
}

/* Sell: a heavy rounded plus that turns in when the tab becomes active. */
export function SellIcon({ on, size = 22, className = "" }: P) {
  return (
    <motion.svg key={on ? "on" : "off"} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.8} strokeLinecap="round"
      className={className} aria-hidden initial={on ? { rotate: -90, scale: 0.8 } : false} animate={{ rotate: 0, scale: 1 }} transition={POP}>
      <path d="M12 5.5V18.5M5.5 12H18.5" />
    </motion.svg>
  );
}
