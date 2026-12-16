"use client";

import { motion } from "framer-motion";
import { LayoutDashboard, BarChart3, Rocket, ShieldCheck } from "lucide-react";
import { productFeatures } from "@/data/productFeatures";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const EASE = [0.16, 1, 0.3, 1];
const ICON_MAP = { LayoutDashboard, BarChart3, Rocket, ShieldCheck };

function FeatureCard({ item, index }) {
  const Icon = ICON_MAP[item.icon] ?? Rocket;
  const { ref, onMouseMove } = useCursorGlow();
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
        className="group relative h-full overflow-hidden bg-gradient-to-b from-[#121215] to-[#09090B]
          border border-zinc-800 rounded-xl p-lg transition-all duration-300 ease-brand
          hover:-translate-y-2 hover:border-[#84CC16]/50 hover:shadow-[0_22px_50px_rgba(0,0,0,0.65)]"
      >
        <CardGlowLayers />
        <div className="relative z-10">
          <div
            className="w-12 h-12 rounded-lg bg-[#84CC16]/10 border border-[#84CC16]/30 flex items-center justify-center mb-md
              shadow-[0_0_0_rgba(132,204,22,0)] transition-shadow duration-300 ease-brand
              group-hover:shadow-[0_0_22px_rgba(132,204,22,0.35)]"
          >
            <Icon
              className="w-6 h-6 text-[#84CC16] transition-transform duration-300 ease-brand group-hover:rotate-[5deg]"
              strokeWidth={1.8}
            />
          </div>
          <h3 className="font-heading text-lg font-bold text-white mb-xs">
            {item.title}
          </h3>
          <p className="text-zinc-300 text-sm leading-relaxed">
            {item.description}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProductFeatures() {
  return (
    <section
      id="product-features"
      className="relative py-2xl overflow-hidden border-b border-zinc-800/80 bg-[#09090B]"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(132,204,22,0.08) 0%, transparent 60%), #09090B",
      }}
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="mb-xl max-w-2xl">
          <span className="block text-[#A3E635] text-xs font-heading font-bold uppercase tracking-widest mb-xs">
            Platform Capabilities
          </span>
          <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white">
            Built To Give You <span className="text-[#84CC16]">Full Control</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
          {productFeatures.map((item, i) => (
            <FeatureCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}