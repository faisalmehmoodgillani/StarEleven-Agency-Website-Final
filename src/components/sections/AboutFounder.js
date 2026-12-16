"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export default function AboutFounder() {
  return (
    <section
      id="founder"
      className="relative overflow-hidden py-2xl border-b border-zinc-800/80 bg-[#09090B]"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 85% 30%, rgba(132,204,22,0.08) 0%, transparent 60%), #09090B",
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
          <span className="block text-[#A3E635] text-xs font-heading font-bold uppercase tracking-widest mb-xs">
            Who&apos;s Behind It
          </span>
          <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white">
            Meet The <span className="text-[#84CC16]">Founder</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-lg lg:gap-2xl items-center rounded-2xl border border-zinc-800 bg-gradient-to-b from-[#121215] to-[#09090B] p-lg">
          <div className="relative w-36 h-36 sm:w-40 sm:h-40 mx-auto lg:mx-0 shrink-0">
            <span className="absolute inset-0 rounded-full bg-[#84CC16]/15 blur-xl" />
            <span className="absolute inset-0 rounded-full border border-[#84CC16]/40" />
            <span className="absolute inset-2 rounded-full bg-[#09090B] border border-zinc-800 flex items-center justify-center">
              <span className="font-heading font-extrabold text-4xl text-[#84CC16]">
                FM
              </span>
            </span>
          </div>

          <div>
            <h3 className="text-white font-heading font-extrabold text-2xl">
              Faisal Mehmood
            </h3>
            <p className="text-[#A3E635] text-sm font-semibold mb-md">
              Founder, StarEleven
            </p>

            <p className="text-zinc-300 text-base leading-relaxed mb-md max-w-2xl">
              Faisal Mehmood founded StarEleven to help growing businesses and
              agencies deploy tailored AI agents, workflow automations, and
              knowledge systems designed around real day-to-day operations.
            </p>

            <blockquote className="text-zinc-200 italic text-base sm:text-lg leading-relaxed border-l-2 border-[#84CC16] pl-md max-w-2xl">
              &ldquo;Businesses shouldn&apos;t have to choose between
              practical automation and systems that actually fit how their team
              works.&rdquo;
            </blockquote>
          </div>
        </div>
      </motion.div>
    </section>
  );
}