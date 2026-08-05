"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, Zap, Sparkles, ShieldCheck } from "lucide-react";
import { differentiators } from "@/data/differentiators";

const EASE = [0.16, 1, 0.3, 1];

const ICON_MAP = { Clock, Zap, Sparkles, ShieldCheck };

// Splits a stat string like "24/7", "<5min", "100%", "Full" into a
// static prefix, an animatable leading number (or null if there isn't
// one), and a static suffix — so only the numeric part counts up while
// symbols/units stay put.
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

function StatCard({ item, index, wide }) {
  const Icon = ICON_MAP[item.icon] ?? Sparkles;
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });
  const { prefix, number, suffix } = parseStat(item.stat);
  const count = useCountUp(number, isInView);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: EASE }}
      className={`group relative overflow-hidden bg-gradient-to-b from-bg-surface to-[#141414]
        border border-white/5 rounded-lg p-lg transition-all duration-300 ease-brand
        hover:-translate-y-1 hover:border-lime/30 hover:shadow-xl hover:shadow-black/30
        ${wide ? "md:col-span-2 flex flex-col justify-between" : ""}`}
    >
      <span
        className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-lime to-electric-yellow
          origin-left scale-x-0 transition-transform duration-300 ease-brand group-hover:scale-x-100"
      />

      <div className={wide ? "flex items-start justify-between gap-lg flex-wrap" : ""}>
        <div>
          <div className="w-10 h-10 rounded-md bg-lime/10 flex items-center justify-center mb-md">
            <Icon className="w-5 h-5 text-lime" strokeWidth={1.8} />
          </div>

          <p
            className={`font-heading font-extrabold text-lime leading-none ${
              wide ? "text-5xl" : "text-4xl"
            }`}
          >
            {prefix}
            {number !== null ? count : ""}
            {suffix}
          </p>
          <p className="text-text-secondary text-sm mt-sm">{item.label}</p>
        </div>

        {wide && (
          <p className="text-text-secondary text-sm max-w-sm leading-relaxed mt-sm md:mt-0">
            Every solution we build is engineered around your specific
            workflows — not repackaged automation templates. That&apos;s what
            round-the-clock, custom AI actually looks like in practice.
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="bg-bg-primary py-2xl">
      <div className="max-w-container mx-auto px-sm md:px-md">
        {/* Section header — left-aligned */}
        <div className="mb-xl max-w-2xl">
          <span className="block text-lime text-xs font-heading font-bold uppercase tracking-widest mb-xs">
            Why StarEleven
          </span>
          <h2 className="font-heading font-extrabold uppercase text-4xl text-text-primary mb-sm">
            Built Different From Day One
          </h2>
          <p className="text-text-secondary">
            These are capability commitments we hold ourselves to — not
            vague marketing claims. Here&apos;s exactly what you can expect
            from working with us.
          </p>
        </div>

        {/* Asymmetric grid — first card spans 2 columns and carries a
            short supporting note; the other three stay standard size. */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-md">
          {differentiators.map((item, i) => (
            <StatCard key={item.id} item={item} index={i} wide={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}