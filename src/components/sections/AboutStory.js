"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export default function AboutStory() {
  return (
    <section
      id="our-story"
      className="relative overflow-hidden py-2xl border-b border-zinc-800/80 bg-[#09090B]"
      style={{
        background:
          "radial-gradient(ellipse 60% 50% at 10% 20%, rgba(132,204,22,0.08) 0%, transparent 60%), #09090B",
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
            <span
              className="pointer-events-none absolute -top-6 -left-2 font-heading font-extrabold text-[7rem] leading-none text-white/[0.03] select-none"
              aria-hidden="true"
            >
              01
            </span>
            <span className="relative block text-[#A3E635] text-xs font-heading font-bold uppercase tracking-widest mb-xs">
              Our Story
            </span>
            <h2 className="relative font-heading font-extrabold uppercase text-3xl text-white">
              Why We <span className="text-[#84CC16]">Started</span>
            </h2>
          </div>

          <div>
            <p className="font-heading text-2xl md:text-3xl font-bold text-white leading-snug mb-lg border-l-4 border-[#84CC16] pl-md">
              Most &ldquo;AI automation&rdquo; sold to growing businesses is
              either{" "}
              <span className="text-[#84CC16]">
                overpriced enterprise software
              </span>{" "}
              or a generic template wearing an AI label.
            </p>

            <div className="space-y-md">
              <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
                StarEleven builds custom AI agents, workflow automation,
                chatbots, and RAG knowledge bases around how each business
                actually operates—so teams save time without forcing rigid
                templates onto their workflows.
              </p>
              <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
                Our goal is practical execution: automate repetitive
                coordination, lead handling, and knowledge retrieval so teams
                can focus on high-value work and sustainable growth.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}