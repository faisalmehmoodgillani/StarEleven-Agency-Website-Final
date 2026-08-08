"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

/* PLACEHOLDER CONTENT — swap in a real headshot, exact title, and
   personalized bio/quote copy once ready; initials-based avatar and
   generic mission-aligned bio are used for now. */
export default function AboutFounder() {
  return (
    <section
      className="relative overflow-hidden py-2xl"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 85% 30%, rgba(132,204,22,0.07) 0%, transparent 60%), #111111",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative z-10 max-w-container mx-auto px-sm md:px-md"
      >
        <div className="mb-xl max-w-2xl">
          <span className="block text-lime text-xs font-heading font-bold uppercase tracking-widest mb-xs">
            Who&apos;s Behind It
          </span>
          <h2 className="font-heading font-extrabold uppercase text-4xl text-text-primary">
            Meet The <span className="text-lime">Founder</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-lg lg:gap-2xl items-center">
          {/* Avatar spotlight — glow ring behind an initials badge,
              standing in for a headshot until one is ready */}
          <div className="relative w-40 h-40 mx-auto lg:mx-0 shrink-0">
            <span className="absolute inset-0 rounded-full bg-lime/10 blur-xl" />
            <span className="absolute inset-0 rounded-full border border-lime/25" />
            <span className="absolute inset-2 rounded-full bg-gradient-to-b from-bg-surface to-[#141414] border border-white/5 flex items-center justify-center">
              <span className="font-heading font-extrabold text-4xl text-lime">
                F
              </span>
            </span>
          </div>

          <div>
            <p className="text-text-primary font-heading font-extrabold text-2xl">
              Faisal Mehmood
            </p>
            <p className="text-lime text-sm font-medium mb-md">
              Founder, StarEleven
            </p>

            <p className="text-text-secondary text-base leading-relaxed mb-md max-w-2xl">
              Faisal Mehmood founded StarEleven to give growing businesses direct,
              hands-on access to AI automation — the kind of attention and
              customization usually reserved for companies with much bigger
              budgets.
            </p>

            <p className="text-text-secondary italic text-lg leading-relaxed border-l-2 border-lime/40 pl-md max-w-2xl">
              &ldquo;I started StarEleven because businesses shouldn&apos;t
              have to choose between AI that&apos;s affordable and AI that
              actually fits how they work.&rdquo;
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}