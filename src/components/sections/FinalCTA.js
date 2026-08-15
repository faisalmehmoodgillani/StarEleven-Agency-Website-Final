"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Button from "@/components/ui/Button";
import { BOOKING_URL } from "@/lib/integrations";

const EASE = [0.16, 1, 0.3, 1];

export default function FinalCTA() {
  return (
    <section className="relative py-3xl bg-bg-primary overflow-hidden">
      {/* dot-grid pattern, same as Hero, kept consistent */}
      <div className="absolute inset-0 bg-dot-grid opacity-30" />

      {/* pulsing radial glow, centered behind the content */}
      <div
        className="animate-cta-glow pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, rgba(132,204,22,0.15) 0%, transparent 60%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative z-10 max-w-container mx-auto px-sm md:px-md text-center"
      >
        {/* Rating badge — the one allowed center-aligned moment on the page */}
        <div
          className="animate-badge-pulse inline-flex items-center gap-sm px-md py-xs mb-md
            border border-lime rounded-full bg-bg-surface/50 backdrop-blur-sm"
        >
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="w-3.5 h-3.5 fill-electric-yellow text-electric-yellow"
              />
            ))}
          </div>
          <span className="text-sm text-text-primary font-medium">
            Rated by early clients
          </span>
        </div>

        <h2 className="font-heading font-extrabold uppercase text-4xl md:text-5xl text-text-primary max-w-3xl mx-auto mb-md leading-[1.1]">
          Ready To Put Your Business On{" "}
          <span className="text-lime">Autopilot</span>?
        </h2>

        <p className="text-text-secondary text-lg max-w-xl mx-auto mb-lg">
          Stop trading hours for busywork — let AI agents and automation
          handle it while your business keeps growing.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-md mb-md">
          <Button href={BOOKING_URL} target="_blank" rel="noopener noreferrer" variant="primary" size="lg">
            Book a Free Call
          </Button>
          <Button href="/services" variant="ghost" size="lg">
            View Our Services
          </Button>
        </div>

        <p className="text-text-muted text-sm">
          No pressure, no commitment — just a conversation about what&apos;s
          possible.
        </p>
      </motion.div>
    </section>
  );
}