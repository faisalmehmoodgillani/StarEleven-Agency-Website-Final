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
      className="group relative overflow-hidden flex items-start gap-md bg-gradient-to-b from-bg-surface to-[#141414]
        border border-white/5 rounded-lg p-lg transition-all duration-300 ease-brand
        hover:-translate-y-1 hover:border-lime/20 hover:shadow-2xl hover:shadow-black/40"
    >
      <CardGlowLayers />

      {/* chunky number tile */}
      <div
        className="relative z-10 shrink-0 w-16 h-16 rounded-md bg-bg-primary border border-border-subtle
          flex items-center justify-center transition-colors duration-300 ease-brand group-hover:border-lime/40"
      >
        <span className="font-heading font-extrabold text-2xl text-lime">
          {step.number}
        </span>
      </div>

      <div className="relative z-10 pt-1">
        <h3 className="font-heading text-xl font-bold text-text-primary mb-xs">
          {step.title}
        </h3>
        <p className="text-text-secondary text-sm leading-relaxed">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function HowItWorks() {
  return (
    <section
      className="relative py-2xl overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 90% 0%, rgba(132,204,22,0.06) 0%, transparent 60%), #111111",
      }}
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="mb-xl max-w-2xl">
          <span className="block text-lime text-xs font-heading font-bold uppercase tracking-widest mb-xs">
            Our Process
          </span>
          <h2 className="font-heading font-extrabold uppercase text-4xl text-text-primary mb-sm">
            How It <span className="text-lime">Works</span>
          </h2>
          <p className="text-text-secondary">
            From first call to launch — a straightforward process, no
            guesswork about what happens next.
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