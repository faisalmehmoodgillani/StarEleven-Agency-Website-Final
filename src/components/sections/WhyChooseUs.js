"use client";

import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, Rocket, Sparkles, ShieldCheck } from "lucide-react";
import { differentiators } from "@/data/differentiators";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const EASE = [0.16, 1, 0.3, 1];

const ICON_MAP = { Clock, Rocket, Sparkles, ShieldCheck };

function parseStat(stat) {
  const match = stat.match(/\d+/);
  if (!match) return { prefix: stat, number: null, suffix: "" };
  return {
    prefix: stat.slice(0, match.index),
    number: parseInt(match[0], 10),
    suffix: stat.slice(match.index + match[0].length),
  };
}

function useCountUp(target, active, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active || target == null) return;
    let start;
    let raf;
    const step = (ts) => {
      if (start === undefined) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setValue(Math.round(progress * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return value;
}

function StatItem({ item, index }) {
  const { ref, onMouseMove } = useCursorGlow();
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const { prefix, number, suffix } = parseStat(item.stat);
  const count = useCountUp(number, isInView);
  const Icon = ICON_MAP[item.icon] ?? Sparkles;

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMouseMove}
      initial={{ opacity: 0, y: 18 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: EASE }}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
      className="cyber-card-3d group relative overflow-hidden rounded-2xl p-md sm:p-lg"
    >
      <CardGlowLayers />

      {/* Top Specular Edge Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#84CC16]/50 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
      />

      <div className="relative z-10">
        <div className="mb-md flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#84CC16]/30 bg-[#84CC16]/12 text-[#84CC16] transition-colors duration-300 group-hover:bg-[#84CC16] group-hover:text-[#09090B]">
            <Icon className="w-5 h-5" strokeWidth={1.8} />
          </div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-500 group-hover:text-[#A3E635] transition-colors">
            0{index + 1}
          </span>
        </div>

        <p className="font-heading font-extrabold text-3xl sm:text-4xl text-gradient-lime leading-none tabular-nums">
          {prefix}
          {number !== null ? count : ""}
          {suffix}
        </p>

        <h3 className="font-heading font-bold text-sm sm:text-base text-white mt-sm leading-snug">
          {item.label}
        </h3>
      </div>
    </motion.article>
  );
}

export default function WhyChooseUs() {
  return (
    <section
      id="why-stareleven"
      aria-labelledby="why-stareleven-heading"
      className="relative py-2xl overflow-hidden border-b border-zinc-800/80 bg-[#09090B]"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 15% 0%, rgba(132,204,22,0.08) 0%, transparent 60%), #09090B",
      }}
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="grid lg:grid-cols-12 gap-xl items-start mb-xl">
          <div className="lg:col-span-6">
            <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
              Why StarEleven
            </span>
            <h2
              id="why-stareleven-heading"
              className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]"
            >
              Built <span className="text-gradient-lime">Different</span> From
              Day One
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              StarEleven engineers custom AI agents, isolated multi-tenant
              workspaces, and reliable API integrations around how your
              operations actually run—rather than forcing rigid, one-size-fits-all
              templates[cite: 10, 11].
            </p>
          </div>

          <div className="lg:col-span-6 lg:pt-md">
            <div className="rounded-2xl border border-zinc-800/90 bg-gradient-to-b from-[#141418] to-[#0B0B0E] p-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <p className="font-heading text-xl sm:text-2xl font-bold text-white leading-snug">
                Every workflow we deploy is{" "}
                <span className="text-[#A3E635]">
                  custom-architected around your stack, data boundaries, and
                  approval rules
                </span>{" "}
                — so your team gets measurable output from week one[cite: 10].
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
          {differentiators.map((item, i) => (
            <StatItem key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}