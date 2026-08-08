"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export default function AboutStory() {
  return (
    <section
      className="relative overflow-hidden py-2xl"
      style={{
        background:
          "radial-gradient(ellipse 60% 50% at 10% 20%, rgba(132,204,22,0.05) 0%, transparent 60%), #111111",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative z-10 max-w-container mx-auto px-sm md:px-md"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-xl lg:gap-2xl">
          <div className="relative lg:sticky lg:top-32 self-start">
            {/* decorative oversized numeral — editorial-feature detail */}
            <span
              className="pointer-events-none absolute -top-6 -left-2 font-heading font-extrabold text-[7rem] leading-none text-white/[0.03] select-none"
              aria-hidden="true"
            >
              01
            </span>
            <span className="relative block text-lime text-xs font-heading font-bold uppercase tracking-widest mb-xs">
              Our Story
            </span>
            <h2 className="relative font-heading font-extrabold uppercase text-3xl text-text-primary">
              Why We <span className="text-lime">Started</span>
            </h2>
          </div>

          <div>
            {/* pull-quote — the section's visual anchor */}
            <p className="font-heading text-2xl md:text-3xl font-bold text-text-primary leading-snug mb-lg border-l-4 border-lime pl-md">
              Most &ldquo;AI automation&rdquo; sold to growing businesses is
              either <span className="text-lime">overpriced enterprise software</span>{" "}
              or a generic template wearing an AI label.
            </p>

            <div className="space-y-md">
              <p className="text-text-secondary text-lg leading-relaxed">
                We believe automation should be built around how your
                business actually runs — not the other way around. That
                means sitting down to understand your specific processes
                first, then building AI agents, WhatsApp chatbots, and
                RAG-based AI knowledge bases that fit into how your team
                already works.
              </p>
              <p className="text-text-secondary text-lg leading-relaxed">
                Our mission is straightforward: help growing businesses save
                hours every week and scale operations without adding
                headcount — by building AI automation that&apos;s practical
                first, impressive second.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}