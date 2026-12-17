"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle, Clock } from "lucide-react";
import Button from "@/components/ui/Button";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";
import { BOOKING_URL } from "@/lib/integrations";

const EASE = [0.16, 1, 0.3, 1];

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://facebook.com/starelevenai",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M13.5 21v-7.5h2.5l.5-3h-3V8.25c0-.87.24-1.46 1.5-1.46h1.6V4.14C15.77 4.06 14.7 4 13.44 4 10.9 4 9.5 5.44 9.5 8.05v2.45H7v3h2.5V21h4z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/starelevenai",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-4 h-4"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/starelevenai",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M6.94 8.5H3.56V20h3.38V8.5zM5.25 3.5a1.96 1.96 0 100 3.92 1.96 1.96 0 000-3.92zM20.5 20h-3.37v-5.9c0-1.41-.5-2.37-1.76-2.37-.96 0-1.53.65-1.78 1.27-.09.22-.11.53-.11.85V20H10.1s.05-10.68 0-11.5h3.38v1.63c.45-.7 1.25-1.7 3.05-1.7 2.23 0 3.9 1.46 3.9 4.59V20z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@starelevenai?_r=1&_t=ZS-98sCgT8wS0L",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M16.5 3c.3 1.9 1.6 3.4 3.5 3.7v2.6a6.6 6.6 0 01-3.5-1v6.4a4.9 4.9 0 11-4.9-4.9c.2 0 .4 0 .6.02v2.7a2.2 2.2 0 102 2.18V3h2.3z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/923434379809",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 3a9 9 0 00-7.7 13.6L3 21l4.6-1.2A9 9 0 1012 3zm0 1.8a7.2 7.2 0 016.1 11.1l-.2.4.7 2.6-2.7-.7-.4.2A7.2 7.2 0 1112 4.8zm-2.6 3.4c-.2 0-.5 0-.7.3-.2.3-.9.9-.9 2s.9 2.3 1 2.5c.1.1 1.5 2.4 3.7 3.2 1.9.7 1.9.6 2.2.5.3 0 1-.4 1.2-.8.2-.4.2-.8.1-.9-.1-.1-1-.5-1.2-.6-.2-.1-.4-.1-.5.1-.2.2-.6.7-.7.9-.1.1-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.5-.5-.9-1.1-1.2-1.7-.1-.2 0-.3.1-.5l.4-.5c.1-.2.1-.4 0-.5-.1-.2-.6-1.5-.8-1.9-.1-.3-.3-.3-.5-.3h-.4z" />
      </svg>
    ),
  },
];

function InfoBlock({ children, index }) {
  const { ref, onMouseMove } = useCursorGlow();
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: EASE }}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
      className="group relative overflow-hidden bg-gradient-to-b from-[#121215] to-[#09090B]
        border border-zinc-800 rounded-xl p-md transition-all duration-300 ease-brand
        hover:-translate-y-1 hover:border-[#84CC16]/50 hover:shadow-xl hover:shadow-black/40"
    >
      <CardGlowLayers />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

function IconGlowCircle({ children }) {
  return (
    <span className="w-10 h-10 shrink-0 rounded-full bg-[#84CC16]/10 border border-[#84CC16]/30 flex items-center justify-center shadow-[0_0_16px_rgba(132,204,22,0.25)] transition-shadow duration-300 ease-brand group-hover:shadow-[0_0_22px_rgba(132,204,22,0.45)]">
      {children}
    </span>
  );
}

export default function ContactInfo() {
  return (
    <div className="lg:sticky lg:top-32 self-start flex flex-col gap-md">
      <InfoBlock index={0}>
        <h3 className="font-heading font-bold text-white text-base mb-sm">
          Direct Contact
        </h3>
        <div className="flex flex-col gap-sm">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=hello@starelevenai.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-sm group"
          >
            <IconGlowCircle>
              <Mail className="w-4 h-4 text-[#84CC16]" />
            </IconGlowCircle>
            <span className="text-zinc-300 text-sm group-hover:text-[#A3E635] transition-colors">
              hello@starelevenai.com
            </span>
          </a>
          <a
            href="https://wa.me/923434379809"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-sm group"
          >
            <IconGlowCircle>
              <MessageCircle className="w-4 h-4 text-[#84CC16]" />
            </IconGlowCircle>
            <span className="text-zinc-300 text-sm group-hover:text-[#A3E635] transition-colors">
              +92 343 4379809
            </span>
          </a>
        </div>
      </InfoBlock>

      <InfoBlock index={1}>
        <div className="flex items-center gap-sm">
          <IconGlowCircle>
            <Clock className="w-4 h-4 text-[#84CC16]" />
          </IconGlowCircle>
          <div>
            <h3 className="font-heading font-bold text-white text-sm">
              Response Time
            </h3>
            <p className="text-zinc-300 text-sm">
              We typically respond within 24 hours
            </p>
          </div>
        </div>
      </InfoBlock>

      <InfoBlock index={2}>
        <h3 className="font-heading font-bold text-white text-base mb-xs">
          Prefer to talk?
        </h3>
        <p className="text-zinc-300 text-sm mb-md">
          Book a free call and we&apos;ll walk through automation options for
          your business.
        </p>
        <Button
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          variant="ghost"
          size="sm"
          className="w-full relative z-10 hover:bg-[#84CC16] hover:!text-[#09090B] hover:border-[#84CC16]"
        >
          Book a Free Call
        </Button>
      </InfoBlock>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
        className="flex gap-xs justify-center pt-xs"
      >
        {SOCIALS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="w-9 h-9 flex items-center justify-center rounded-md bg-[#121215] border border-zinc-800 text-white hover:bg-[#84CC16] hover:text-[#09090B] hover:border-[#84CC16] transition-colors"
          >
            {s.icon}
          </a>
        ))}
      </motion.div>
    </div>
  );
}