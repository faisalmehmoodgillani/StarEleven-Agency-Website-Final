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
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-brand border-b ${
          scrolled
            ? "bg-[#09090B]/95 border-zinc-800/90 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
            : "bg-[#09090B]/70 border-transparent backdrop-blur-sm"
        }`}
      >
        <div className="max-w-container mx-auto px-sm md:px-md">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link
              href="/"
              className="flex items-center gap-xs shrink-0 group"
              aria-label="StarEleven home"
            >
              <Image
                src="/images/icon.png"
                alt="StarEleven"
                width={40}
                height={40}
                className="h-9 w-9 md:h-10 md:w-10 rounded-lg object-contain ring-1 ring-[#84CC16]/30 group-hover:ring-[#84CC16] transition-all"
                priority
              />
              <span className="font-heading font-bold text-lg md:text-xl tracking-tight text-white leading-none">
                Star<span className="text-[#84CC16]">Eleven</span>
              </span>
            </Link>

            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-lg">
              <ul className="flex items-center gap-md">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-body font-semibold text-sm uppercase tracking-wide text-zinc-200 hover:text-[#A3E635] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Button
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
              >
                Book a Free Call
              </Button>
            </nav>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden flex flex-col gap-1.5 p-xs rounded-md border border-zinc-800 bg-zinc-900/80"
            >
              <span className="block w-6 h-0.5 bg-white rounded-full" />
              <span className="block w-6 h-0.5 bg-[#84CC16] rounded-full" />
              <span className="block w-6 h-0.5 bg-white rounded-full" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          drawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden={!drawerOpen}
      />

      <aside
        className={`fixed top-0 right-0 z-[70] h-full w-[78%] max-w-sm bg-[#09090B] border-l border-zinc-800 shadow-2xl transition-transform duration-300 ease-brand lg:hidden ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between px-md h-16 border-b border-zinc-800">
          <span className="font-heading font-extrabold text-[#84CC16]">Menu</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
            className="text-white text-2xl leading-none p-xs"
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
                className="block font-body font-semibold text-lg uppercase tracking-wide text-zinc-100 py-xs border-b border-zinc-800/80 hover:text-[#A3E635] transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="px-md mt-md">
          <Button
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="md"
            className="w-full"
            onClick={() => setDrawerOpen(false)}
          >
            Book a Free Call
          </Button>
        </div>
      </aside>
    </>
  );
}