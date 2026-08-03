"use client";

import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Contact", href: "/contact" },
];

const SERVICES = [
  { label: "AI Agents", href: "/services#ai-agents" },
  { label: "Workflow Automation", href: "/services#workflow-automation" },
  { label: "AI Chatbots", href: "/services#ai-chatbots" },
  { label: "RAG Systems & Knowledge Bases", href: "/services#rag-systems" },
];


const SOCIALS = [
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "WhatsApp", href: "https://wa.me/" },
  { label: "X", href: "https://x.com" },
];

export default function Footer() {
  return (
    <footer className="bg-bg-secondary pt-3xl pb-lg">
      <div className="max-w-container mx-auto px-sm md:px-md">
        {/* 4-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-lg md:gap-2xl mb-2xl">
          {/* Logo + tagline */}
          <div className="md:col-span-1">
            <Link href="/" className="inline-flex items-center mb-sm">
              <Image
                src="/images/logo.jpg"
                alt="StarEleven — AI Automation Agency"
                width={56}
                height={56}
                className="h-14 w-14 rounded-md object-cover"
              />
            </Link>
            <p className="text-text-secondary text-sm max-w-[260px] leading-relaxed">
              Automate today. Elevate tomorrow. We help businesses transform,
              automate, and scale with intelligent AI solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-heading font-bold uppercase text-sm text-text-primary mb-sm tracking-wide">
              Quick Links
            </h5>
            <ul className="flex flex-col gap-xs">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-text-secondary text-sm hover:text-lime transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h5 className="font-heading font-bold uppercase text-sm text-text-primary mb-sm tracking-wide">
              Services
            </h5>
            <ul className="flex flex-col gap-xs">
              {SERVICES.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-text-secondary text-sm hover:text-lime transition-colors"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h5 className="font-heading font-bold uppercase text-sm text-text-primary mb-sm tracking-wide">
              Get in Touch
            </h5>
            <ul className="flex flex-col gap-xs mb-md text-sm text-text-secondary">
              <li>hello@starelevenai.com</li>
            </ul>

            <form
              className="flex flex-col gap-xs"
              onSubmit={(e) => e.preventDefault()}
            >
              <label htmlFor="newsletter-email" className="text-xs text-text-secondary">
                Get automation tips in your inbox
              </label>
              <div className="flex gap-xs">
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="flex-1 min-w-0 bg-white/5 border border-border-subtle rounded-md px-sm py-xs text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-lime"
                />
                <Button type="submit" variant="primary" size="sm">
                  Join
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Social row */}
        <div className="flex gap-xs mb-lg">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              icon={s.icon}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-10 h-10 flex items-center justify-center rounded-md bg-white/5 text-text-primary text-xs font-bold hover:bg-lime hover:text-bg-primary transition-colors"
            >
              {s.label.slice(0, 2).toUpperCase()}
            </a>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-sm pt-md border-t border-border-subtle/70">
          <p className="text-text-muted text-sm">
            &copy; {new Date().getFullYear()} StarEleven AI Automation. All rights reserved.
          </p>
          <div className="flex gap-md">
            <Link href="/privacy" className="text-text-muted text-sm hover:text-lime transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-text-muted text-sm hover:text-lime transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
