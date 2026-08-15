"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { BOOKING_URL } from "@/lib/integrations";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Product", href: "/product" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-brand
          ${scrolled ? "bg-bg-surface/95 backdrop-blur-md shadow-lg shadow-black/30" : "bg-transparent"}`}
      >
        <div className="max-w-container mx-auto px-sm md:px-md">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo: icon + company name */}
            <Link href="/" className="flex items-center gap-xs shrink-0" aria-label="StarEleven home">
              <Image
                src="/images/icon.png"
                alt=""
                width={44}
                height={44}
                className="h-9 w-9 md:h-11 md:w-11 object-contain"
                priority
              />
              <span className="font-heading font-bold text-lg md:text-xl leading-none">
                <span className="text-text-primary">Star</span>
                <span className="text-lime">Eleven</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-lg">
              <ul className="flex items-center gap-md">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-body font-semibold text-sm uppercase tracking-wide text-text-primary/90 hover:text-lime transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Button href={BOOKING_URL} target="_blank" rel="noopener noreferrer" variant="primary" size="sm">
                Book a Free Call
              </Button>
            </nav>

            {/* Mobile hamburger */}
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden flex flex-col gap-1.5 p-xs"
            >
              <span className="block w-7 h-0.5 bg-text-primary rounded-full" />
              <span className="block w-7 h-0.5 bg-text-primary rounded-full" />
              <span className="block w-7 h-0.5 bg-text-primary rounded-full" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm transition-opacity duration-300 lg:hidden
          ${drawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden={!drawerOpen}
      />

      {/* Mobile drawer panel */}
      <div
        className={`fixed top-0 right-0 z-[70] h-full w-[78%] max-w-sm bg-bg-surface border-l border-border-subtle
          transition-transform duration-300 ease-brand lg:hidden
          ${drawerOpen ? "translate-x-0" : "translate-x-full"}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between px-md h-16 border-b border-border-subtle">
          <span className="font-heading font-extrabold text-lime">Menu</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
            className="text-text-primary text-2xl leading-none p-xs"
          >
            &times;
          </button>
        </div>
        <ul className="flex flex-col px-md py-md gap-sm">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setDrawerOpen(false)}
                className="block font-body font-semibold text-lg uppercase tracking-wide text-text-primary py-xs border-b border-border-subtle/60 hover:text-lime transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="px-md mt-md">
          <Button href={BOOKING_URL} target="_blank" rel="noopener noreferrer" variant="primary" size="md" className="w-full" onClick={() => setDrawerOpen(false)}>
            Book a Free Call
          </Button>
        </div>
      </div>
    </>
  );
}