"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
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

function BrandLogo({ compact = false }) {
  return (
    <div className="inline-flex items-center gap-3 shrink-0 select-none">
      <div className="relative flex h-10 w-10 md:h-11 md:w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#121215] ring-1 ring-[#84CC16]/45 shadow-[0_0_20px_rgba(132,204,22,0.22)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:ring-[#84CC16] group-hover:shadow-[0_0_28px_rgba(132,204,22,0.38)]">
        <Image
          src="/images/icon.webp"
          alt="StarEleven Logo"
          width={44}
          height={44}
          unoptimized
          priority
          className="h-full w-full object-cover scale-105"
        />
      </div>

      <div className="flex flex-col">
        <span className="font-heading font-extrabold text-xl md:text-[22px] tracking-tight text-white leading-none">
          Star<span className="text-[#84CC16]">Eleven</span>
        </span>
        {!compact && (
          <span className="mt-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.22em] text-zinc-400 group-hover:text-[#A3E635] transition-colors leading-none">
            AI Automation
          </span>
        )}
      </div>
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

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

  const handleSamePageNavigation = (e, href, closeDrawer = false) => {
    if (closeDrawer) {
      setDrawerOpen(false);
    }
    const targetPath = href.split("#")[0] || "/";
    if (!href.includes("#") && pathname === targetPath) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      router.refresh();
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-brand border-b ${
          scrolled
            ? "bg-[#09090B]/95 border-zinc-800/90 backdrop-blur-xl shadow-[0_14px_38px_rgba(0,0,0,0.75)]"
            : "bg-[#09090B]/75 border-zinc-900/60 backdrop-blur-md"
        }`}
      >
        <div
          aria-hidden="true"
          className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#84CC16]/55 to-transparent"
        />

        <div className="max-w-container mx-auto px-sm md:px-md">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link
              href="/"
              onClick={(e) => handleSamePageNavigation(e, "/")}
              className="shrink-0 group focus:outline-none"
              aria-label="StarEleven home"
            >
              <BrandLogo />
            </Link>

            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-lg">
              <ul className="flex items-center gap-xs rounded-full border border-zinc-800/80 bg-zinc-950/70 px-2 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname === link.href || pathname?.startsWith(`${link.href}/`);

                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={(e) => handleSamePageNavigation(e, link.href)}
                        aria-current={isActive ? "page" : undefined}
                        className={`relative inline-flex items-center px-3.5 py-1.5 rounded-full font-body font-semibold text-xs uppercase tracking-wider transition-all duration-200 ${
                          isActive
                            ? "bg-[#84CC16]/15 text-[#A3E635] ring-1 ring-[#84CC16]/40 shadow-[0_0_16px_rgba(132,204,22,0.18)]"
                            : "text-zinc-300 hover:text-white hover:bg-zinc-900/90"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <Button
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
                className="shadow-[0_0_24px_rgba(132,204,22,0.28)] hover:shadow-[0_0_32px_rgba(132,204,22,0.45)] transition-shadow"
              >
                Book a Free Call
              </Button>
            </nav>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden flex flex-col gap-1.5 p-xs rounded-lg border border-zinc-800 bg-zinc-900/90 hover:border-[#84CC16]/50 transition-colors"
            >
              <span className="block w-6 h-0.5 bg-white rounded-full" />
              <span className="block w-6 h-0.5 bg-[#84CC16] rounded-full" />
              <span className="block w-6 h-0.5 bg-white rounded-full" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          drawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden={!drawerOpen}
      />

      <aside
        className={`fixed top-0 right-0 z-[70] h-full w-[80%] max-w-sm bg-[#09090B] border-l border-zinc-800/90 shadow-[0_0_50px_rgba(0,0,0,0.9)] transition-transform duration-300 ease-brand lg:hidden ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between px-md h-16 border-b border-zinc-800/90">
          <Link
            href="/"
            onClick={(e) => handleSamePageNavigation(e, "/", true)}
            className="group"
          >
            <BrandLogo compact />
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
            className="w-8 h-8 flex items-center justify-center rounded-lg border border-zinc-800 text-zinc-200 hover:border-[#84CC16]/50 hover:text-[#A3E635] text-xl leading-none transition-colors"
          >
            &times;
          </button>
        </div>

        <ul className="flex flex-col px-md py-md gap-xs">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname?.startsWith(`${link.href}/`);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={(e) => handleSamePageNavigation(e, link.href, true)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center justify-between font-body font-semibold text-base uppercase tracking-wide px-3 py-2.5 rounded-lg border transition-all ${
                    isActive
                      ? "bg-[#84CC16]/12 border-[#84CC16]/40 text-[#A3E635]"
                      : "border-transparent text-zinc-200 hover:bg-zinc-900/70 hover:text-[#A3E635]"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] shadow-[0_0_8px_#84CC16]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="px-md mt-sm">
          <Button
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="md"
            className="w-full shadow-[0_0_24px_rgba(132,204,22,0.25)]"
            onClick={() => setDrawerOpen(false)}
          >
            Book a Free Call
          </Button>
        </div>
      </aside>
    </>
  );
}