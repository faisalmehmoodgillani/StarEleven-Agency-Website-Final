"use client";

import { motion } from "framer-motion";
import { Sparkles, Target, Users } from "lucide-react";
import { values } from "@/data/values";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const EASE = [0.16, 1, 0.3, 1];

const ICON_MAP = { Sparkles, Target, Users };

function ValueCard({ item, index }) {
  const Icon = ICON_MAP[item.icon] ?? Sparkles;
  const { ref, onMouseMove } = useCursorGlow();
  // Same index-based zig-zag as ServicesOverview — every alternate card
  // sits 40px lower on desktop, keeping the pattern consistent site-wide.
  const zigzagClass = index % 2 === 0 ? "lg:translate-y-lg" : "";

  return (
    <div className={zigzagClass}>
      <motion.div
        ref={ref}
        onMouseMove={onMouseMove}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: index * 0.1, ease: EASE }}
        style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
        className="group relative h-full overflow-hidden bg-gradient-to-b from-bg-surface to-[#141414]
          border border-white/5 rounded-lg p-lg transition-all duration-300 ease-brand
          hover:-translate-y-2 hover:border-lime/20 hover:shadow-2xl hover:shadow-black/40"
      >
        <CardGlowLayers />

        <div className="relative z-10">
          <div
            className="w-12 h-12 rounded-md bg-lime/10 flex items-center justify-center mb-md
              shadow-[0_0_0_rgba(132,204,22,0)] transition-shadow duration-300 ease-brand
              group-hover:shadow-[0_0_22px_rgba(132,204,22,0.4)]"
          >
            <Icon
              className="w-6 h-6 text-lime transition-transform duration-300 ease-brand group-hover:rotate-[5deg]"
              strokeWidth={1.8}
            />
          </div>

          <h3 className="font-heading text-xl font-bold text-text-primary mb-xs">
            {item.title}
          </h3>
          <p className="text-text-secondary text-sm leading-relaxed">
            {item.description}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function ValuesGrid() {
  return (
    <section
      className="relative py-2xl overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(132,204,22,0.06) 0%, transparent 60%), #0A0A0A",
      }}
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="mb-xl max-w-2xl">
          <span className="block text-lime text-xs font-heading font-bold uppercase tracking-widest mb-xs">
            What Drives Us
          </span>
          <h2 className="font-heading font-extrabold uppercase text-4xl text-text-primary">
            Our <span className="text-lime">Approach</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
          {values.map((item, i) => (
            <ValueCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}