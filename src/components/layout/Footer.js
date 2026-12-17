"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";
import { GOOGLE_SCRIPT_URL } from "@/lib/integrations";
import { useState } from "react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Product", href: "/product" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const SERVICES = [
  { label: "AI Agents", href: "/services#ai-agents" },
  { label: "Workflow Automation", href: "/services#workflow-automation" },
  { label: "AI Chatbots", href: "/services#ai-chatbots" },
  { label: "RAG Systems & Knowledge Bases", href: "/services#rag-systems" },
  { label: "AI Automation Agency — USA", href: "/ai-automation-agency-usa" },
  { label: "AI Automation Agency — Pakistan", href: "/ai-automation-agency-pakistan" },
];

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
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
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

export default function Footer() {
  const [status, setStatus] = useState("idle");
  const pathname = usePathname();
  const router = useRouter();
  const { ref: contactRef, onMouseMove: contactOnMouseMove } = useCursorGlow();

  const handleSamePageNavigation = (e, href) => {
    const targetPath = href.split("#")[0] || "/";
    if (!href.includes("#") && pathname === targetPath) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      router.refresh();
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    const formData = new FormData(e.target);
    const payload = { formType: "newsletter", email: formData.get("email") };
    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(payload),
      });
      setStatus("success");
      e.target.reset();
    } catch (err) {
      console.error("Newsletter submission failed:", err);
      setStatus("error");
    }
  };

  return (
    <footer className="relative bg-[#09090B] border-t border-zinc-800/90 pt-3xl pb-lg overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#84CC16]/50 to-transparent"
      />

      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-lg md:gap-2xl mb-2xl">
          <div className="md:col-span-1">
            <Link
              href="/"
              onClick={(e) => handleSamePageNavigation(e, "/")}
              className="inline-flex items-center gap-3.5 mb-md group focus:outline-none"
              aria-label="StarEleven home"
            >
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#121215] ring-1 ring-[#84CC16]/45 shadow-[0_0_22px_rgba(132,204,22,0.22)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:ring-[#84CC16] group-hover:shadow-[0_0_30px_rgba(132,204,22,0.38)]">
                <Image
                  src="/images/icon.png"
                  alt="StarEleven — AI Automation Agency"
                  width={48}
                  height={48}
                  unoptimized
                  className="h-full w-full object-cover scale-105"
                />
              </div>

              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-[22px] tracking-tight text-white leading-none">
                  Star<span className="text-[#84CC16]">Eleven</span>
                </span>
                <span className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-400 group-hover:text-[#A3E635] transition-colors leading-none">
                  AI Automation
                </span>
              </div>
            </Link>

            <p className="text-zinc-300 text-sm max-w-[260px] leading-relaxed mb-md">
              Automate today. Elevate tomorrow. We help businesses transform,
              automate, and scale with intelligent AI solutions.
            </p>

            <div className="flex gap-xs">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-zinc-900/90 border border-zinc-800 text-zinc-200 hover:bg-[#84CC16] hover:text-zinc-950 hover:border-[#84CC16] hover:-translate-y-0.5 shadow-sm transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-heading font-bold uppercase text-sm text-white mb-sm tracking-wide">
              Quick Links
            </p>
            <ul className="flex flex-col gap-xs">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={(e) => handleSamePageNavigation(e, l.href)}
                    className="text-zinc-300 text-sm hover:text-[#A3E635] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-heading font-bold uppercase text-sm text-white mb-sm tracking-wide">
              Services &amp; Regional Hubs
            </p>
            <ul className="flex flex-col gap-xs">
              {SERVICES.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    onClick={(e) => handleSamePageNavigation(e, s.href)}
                    className="text-zinc-300 text-sm hover:text-[#A3E635] transition-colors"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in Touch Card with Cursor Glow */}
          <div
            ref={contactRef}
            onMouseMove={contactOnMouseMove}
            style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
            className="group relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-gradient-to-b from-[#131317] to-[#0C0C0E] p-5 shadow-[0_16px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-[#84CC16]/50 transition-all duration-300 ease-brand"
          >
            <CardGlowLayers />
            <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#84CC16]/80 to-transparent z-20" />

            <div className="relative z-10">
              <p className="font-heading font-bold uppercase text-sm text-white mb-sm tracking-wide">
                Get in Touch
              </p>

              <ul className="flex flex-col gap-2.5 mb-md pb-md border-b border-zinc-800/80 text-sm text-zinc-300">
                <li>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=hello@starelevenai.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 hover:text-[#A3E635] transition-colors"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className="w-7 h-7 shrink-0 rounded-lg bg-[#84CC16]/10 border border-[#84CC16]/30 flex items-center justify-center">
                        <Mail className="w-3.5 h-3.5 text-[#84CC16]" />
                      </span>
                      <span className="truncate">hello@starelevenai.com</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/923434379809"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 hover:text-[#A3E635] transition-colors"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className="w-7 h-7 shrink-0 rounded-lg bg-[#84CC16]/10 border border-[#84CC16]/30 flex items-center justify-center">
                        <MessageCircle className="w-3.5 h-3.5 text-[#84CC16]" />
                      </span>
                      <span className="truncate">+92-343-4379809</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                  </a>
                </li>
              </ul>

              {status === "success" ? (
                <div className="rounded-lg border border-[#84CC16]/30 bg-[#84CC16]/10 px-3 py-2">
                  <p className="text-[#A3E635] text-sm font-medium">
                    Thanks — you&apos;re subscribed!
                  </p>
                </div>
              ) : (
                <form className="flex flex-col gap-xs" onSubmit={handleNewsletterSubmit}>
                  <label htmlFor="newsletter-email" className="text-xs text-zinc-400">
                    Get automation tips in your inbox
                  </label>
                  <div className="flex gap-xs">
                    <input
                      id="newsletter-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="flex-1 min-w-0 bg-zinc-950 border border-zinc-800 rounded-md px-sm py-xs text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#84CC16]"
                    />
                    <Button
                      type="submit"
                      variant="primary"
                      size="sm"
                      disabled={status === "submitting"}
                    >
                      {status === "submitting" ? "..." : "Join"}
                    </Button>
                  </div>
                  {status === "error" && (
                    <p className="text-red-400 text-xs">
                      Something went wrong — please try again.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-sm pt-md border-t border-zinc-800/90">
          <p className="text-zinc-400 text-sm">
            &copy; {new Date().getFullYear()} StarEleven AI Automation. All rights reserved.
          </p>
          <div className="flex gap-md">
            <Link
              href="/privacy"
              onClick={(e) => handleSamePageNavigation(e, "/privacy")}
              className="text-zinc-400 text-sm hover:text-[#A3E635] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              onClick={(e) => handleSamePageNavigation(e, "/terms")}
              className="text-zinc-400 text-sm hover:text-[#A3E635] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}