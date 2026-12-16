"use client";

import { motion } from "framer-motion";
import { Star, ShieldCheck, Zap, Layers } from "lucide-react";
import Button from "@/components/ui/Button";
import { BOOKING_URL } from "@/lib/integrations";

const EASE = [0.16, 1, 0.3, 1];

const ASSURANCES = [
  { icon: Zap, text: "Free 30-Min Workflow Audit" },
  { icon: Layers, text: "Custom Agents & Isolated Workspaces" },
  { icon: ShieldCheck, text: "Full Ownership & Human Guardrails" },
];

export default function FinalCTA() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative py-2xl md:py-3xl bg-[#09090B] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-30 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_40%,transparent_100%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(132,204,22,0.14)_0%,transparent_62%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative z-10 max-w-container mx-auto px-sm md:px-md"
      >
        <div className="relative overflow-hidden rounded-3xl border border-zinc-800/95 bg-gradient-to-b from-[#16161B] via-[#101014] to-[#09090B] px-md py-2xl sm:px-2xl text-center shadow-[0_32px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(132,204,22,0.1),inset_0_1px_0_rgba(255,255,255,0.08)]">
          {/* Top Electric Lime Light Beam */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#A3E635] to-transparent"
          />

          <div className="inline-flex items-center gap-sm px-4 py-1.5 mb-md border border-[#84CC16]/45 rounded-full bg-[#84CC16]/10 shadow-[0_0_20px_rgba(132,204,22,0.14)]">
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-3.5 h-3.5 fill-[#84CC16] text-[#84CC16]"
                />
              ))}
            </div>
            <span className="text-xs sm:text-sm text-[#A3E635] font-semibold">
              Trusted by growing teams automating daily ops
            </span>
          </div>

          <h2
            id="final-cta-heading"
            className="font-heading font-extrabold uppercase text-3xl sm:text-4xl md:text-5xl text-white max-w-3xl mx-auto mb-md leading-[1.08]"
          >
            Ready To Put Your Business On{" "}
            <span className="text-gradient-lime">Autopilot</span>?
          </h2>

          <p className="text-zinc-300 text-base sm:text-lg max-w-2xl mx-auto mb-lg leading-relaxed">
            Automate lead capture, WhatsApp &amp; email follow-ups, CRM syncs,
            and internal knowledge workflows with custom AI agents engineered
            around how your business runs.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-sm sm:gap-md mb-lg">
            <Button
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="lg"
              className="shadow-[0_0_30px_rgba(132,204,22,0.32)] hover:shadow-[0_0_42px_rgba(132,204,22,0.5)] transition-shadow"
            >
              Book a Free Strategy Call
            </Button>
            <Button href="/services" variant="ghost" size="lg">
              Explore Our Services
            </Button>
          </div>

          {/* 3 Concrete Discovery Assurances */}
          <div className="flex flex-wrap items-center justify-center gap-md sm:gap-xl pt-md border-t border-zinc-800/80 text-xs sm:text-sm text-zinc-300">
            {ASSURANCES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.text} className="inline-flex items-center gap-2">
                  <Icon className="w-4 h-4 text-[#84CC16] shrink-0" />
                  <span>{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}