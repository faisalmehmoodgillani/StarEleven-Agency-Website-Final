"use client";

import { motion } from "framer-motion";
import { process } from "@/data/process";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const EASE = [0.16, 1, 0.3, 1];

function StepCard({ step, index }) {
  const { ref, onMouseMove } = useCursorGlow();

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: EASE }}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
      className="group relative overflow-hidden flex items-start gap-md bg-gradient-to-b from-[#121215] to-[#09090B]
        border border-zinc-800 rounded-xl p-lg transition-all duration-300 ease-brand
        hover:-translate-y-1 hover:border-[#84CC16]/50 hover:shadow-[0_20px_45px_rgba(0,0,0,0.65)]"
    >
      <CardGlowLayers />

      <div
        className="relative z-10 shrink-0 w-16 h-16 rounded-lg bg-[#09090B] border border-zinc-800
          flex items-center justify-center transition-colors duration-300 ease-brand group-hover:border-[#84CC16]/60"
      >
        <span className="font-heading font-extrabold text-2xl text-[#84CC16]">
          {step.number}
        </span>
      </div>

      <div className="relative z-10 pt-1">
        <h3 className="font-heading text-xl font-bold text-white mb-xs">
          {step.title}
        </h3>
        <p className="text-zinc-300 text-sm leading-relaxed">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function HowItWorks() {
  return (
    <section
      id="process"
      className="relative py-2xl overflow-hidden border-b border-zinc-800/80"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 90% 0%, rgba(132,204,22,0.08) 0%, transparent 60%), #09090B",
      }}
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="mb-xl max-w-2xl">
          <span className="block text-[#A3E635] text-xs font-heading font-bold uppercase tracking-widest mb-xs">
            Implementation Process
          </span>
          <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm">
            How AI Automation <span className="text-[#84CC16]">Works</span>
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
            StarEleven audits your current workflows, builds custom agents and
            integrations, tests reliability, and deploys production automation
            with clear milestones from day one.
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