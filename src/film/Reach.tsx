"use client";

import { useState, type ReactNode } from "react";
import { CONTACT } from "@/content/contact";
import { IDEAS } from "@/content/ideas";
import { MORE } from "@/content/more-ideas";
import { useFilm } from "./store";

const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" className="size-[1.25em] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
);
const ICONS = {
  whatsapp: <Icon><path d="M4 20l1.300-4A8.500 8.500 0 1 1 8.400 19z" /><path d="M9 8.500c0 4 2.600 6.500 6.400 6.700l.6-2-2.300-1-1 1.200c-1.200-.5-2-1.400-2.500-2.500l1-1-.9-2.300z" fill="currentColor" stroke="none" /></Icon>,
  call: <Icon><path d="M5 4h4l1.500 5L8 10.500a12 12 0 0 0 5.500 5.500L15 13.500l5 1.500v4a1.500 1.500 0 0 1-1.600 1.500A15.500 15.500 0 0 1 3.500 5.600 1.500 1.500 0 0 1 5 4z" /></Icon>,
  email: <Icon><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.500 6.500L12 13l8.500-6.500" /></Icon>,
  instagram: <Icon><rect x="3.500" y="3.500" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7h.01" /></Icon>,
  youtube: <Icon><rect x="2.500" y="5.500" width="19" height="13" rx="4" /><path d="M10 9.200v5.600l5-2.800z" fill="currentColor" stroke="none" /></Icon>,
};

/** the reply, already written for him, with whatever he approved */
export function useReply() {
  const stamps = useFilm((s) => s.stamps);
  const yes = [...IDEAS.filter((i) => stamps[i.slug] === "yes").map((i) => i.short), ...MORE.filter((m) => stamps[m.id] === "yes").map((m) => m.title)];
  const few = yes.slice(0, 5).join(", ") + (yes.length > 5 ? ` and ${yes.length - 5} more` : "");
  return { yes, few, text: `Haan Vinod.${yes.length ? ` Approved: ${few}.` : ""} Kab mil sakte ho?` };
}

export type Way = { key: keyof typeof ICONS; label: string; detail: string; href: string; out?: boolean };
export function useWays(): Way[] {
  const { text } = useReply();
  const { phone, email, instagram, youtube } = CONTACT;
  const local = phone.replace(/^91/, "");
  return [
    ...(phone ? [{ key: "whatsapp", label: "WhatsApp", detail: `${local.slice(0, 5)} ${local.slice(5)}`, href: `https://wa.me/${phone}?text=${encodeURIComponent(text)}`, out: true } as Way, { key: "call", label: "Call", detail: `${local.slice(0, 5)} ${local.slice(5)}`, href: `tel:+${phone}` } as Way] : []),
    ...(email ? [{ key: "email", label: "Email", detail: email, href: `mailto:${email}?subject=${encodeURIComponent("The guy on the left")}&body=${encodeURIComponent(text)}` } as Way] : []),
    { key: "instagram", label: "Instagram", detail: "@vinod_kr_murmu", href: instagram, out: true },
    { key: "youtube", label: "YouTube", detail: "@vinodkumarmurmu", href: youtube, out: true },
  ];
}

export const WayLink = ({ way, className = "", children }: { way: Way; className?: string; children?: ReactNode }) => (
  <a href={way.href} {...(way.out && { target: "_blank", rel: "noreferrer" })} className={className}>
    {ICONS[way.key]}
    {children ?? way.label}
  </a>
);

export function CopyReply({ className = "" }: { className?: string }) {
  const { text } = useReply();
  const [copied, setCopied] = useState(false);
  return (
    <button className={className} onClick={() => navigator.clipboard.writeText(text).then(() => setCopied(true), () => {})}>
      {copied ? "Copied. Now send it." : "Copy a ready-made reply"}
    </button>
  );
}
