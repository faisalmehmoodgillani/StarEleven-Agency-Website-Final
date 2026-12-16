"use client";

import { motion } from "framer-motion";
import { process } from "@/data/process";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const EASE = [0.16, 1, 0.3, 1];

function StepCard({ step, index }) {
  const { ref, onMouseMove } = useCursorGlow();

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: EASE }}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
      className="cyber-card-3d group relative overflow-hidden flex items-start gap-md rounded-2xl p-lg"
    >
      <CardGlowLayers />

      {/* Top Specular Edge Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#84CC16]/45 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
      />

      {/* 3D Step Number Tile */}
      <div
        className="relative z-10 shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-b from-[#18181B] to-[#09090B] border border-zinc-800
          flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]
          transition-all duration-300 ease-brand group-hover:border-[#84CC16]/60 group-hover:shadow-[0_0_22px_rgba(132,204,22,0.22)]"
      >
        <span className="font-heading font-extrabold text-xl sm:text-2xl text-[#84CC16] group-hover:text-[#A3E635] transition-colors">
          {step.number}
        </span>
      </div>

      <div className="relative z-10 min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400 group-hover:text-[#A3E635] transition-colors">
            Phase {step.number}
          </span>
        </div>

        <h3 className="font-heading text-xl font-bold text-white mb-xs leading-snug">
          {step.title}
        </h3>
        <p className="text-zinc-300 text-sm leading-relaxed">
          {step.description}
        </p>
      </div>
    </motion.article>
  );
}

export default function HowItWorks() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative py-2xl overflow-hidden border-b border-zinc-800/80"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 90% 0%, rgba(132,204,22,0.08) 0%, transparent 60%), #09090B",
      }}
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="mb-xl max-w-2xl">
          <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
            Implementation Process
          </span>
          <h2
            id="process-heading"
            className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]"
          >
            How AI Automation <span className="text-gradient-lime">Works</span>
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
            StarEleven audits your current workflows, engineers custom agents
            and API integrations, validates reliability under real edge cases,
            and launches production automation with clear milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          {process.map((step, i) => (
            <StepCard key={step.id} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}