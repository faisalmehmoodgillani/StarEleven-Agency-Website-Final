"use client";

import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, Rocket, Sparkles, ShieldCheck } from "lucide-react";
import { differentiators } from "@/data/differentiators";
import { useCursorGlow } from "@/components/ui/useCursorGlow";

const EASE = [0.16, 1, 0.3, 1];

const ICON_MAP = { Clock, Rocket, Sparkles, ShieldCheck };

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

// No card, no border — just an icon, a big count-up number, and a label,
// separated from its neighbours by a hairline divider. This is the
// "editorial stats band" pattern (Stripe/Linear-style), deliberately
// different from the bordered card grid used in Services above it.
function StatItem({ item, index }) {
  const { ref } = useCursorGlow();
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const { prefix, number, suffix } = parseStat(item.stat);
  const count = useCountUp(number, isInView);
  const Icon = ICON_MAP[item.icon] ?? Sparkles;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12, ease: EASE }}
      className="group flex-1 py-md sm:py-0 sm:px-lg first:pt-0 border-t sm:border-t-0 sm:border-l
        border-border-subtle/50 first:border-l-0 first:sm:pl-0 transition-colors duration-300"
    >
      <Icon
        className="w-5 h-5 text-lime/70 mb-sm transition-colors duration-300 group-hover:text-lime"
        strokeWidth={1.8}
      />
      <p className="font-heading font-extrabold text-4xl lg:text-5xl text-lime leading-none tabular-nums">
        {prefix}
        {number !== null ? count : ""}
        {suffix}
      </p>
      <p className="text-text-secondary text-sm mt-sm leading-snug">{item.label}</p>
    </motion.div>
  );
}

export default function WhyChooseUs() {
  return (
    <section
      className="relative py-2xl overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 15% 0%, rgba(132,204,22,0.06) 0%, transparent 60%), #0A0A0A",
      }}
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        {/* Section header — left-aligned */}
        <div className="mb-2xl max-w-2xl">
          <span className="block text-lime text-xs font-heading font-bold uppercase tracking-widest mb-xs">
            Why StarEleven
          </span>
          <h2 className="font-heading font-extrabold uppercase text-4xl text-text-primary mb-sm">
            Built <span className="text-lime">Different</span> From Day One
          </h2>
          <p className="text-text-secondary">
            These are capability commitments we hold ourselves to — not
            vague marketing claims. Here&apos;s exactly what you can expect
            from working with us.
          </p>
        </div>

        {/* Philosophy statement + stat band, side by side on desktop */}
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-xl lg:gap-2xl items-start">
          <p className="font-heading text-2xl lg:text-3xl font-bold text-text-primary leading-snug">
            Every solution we build is{" "}
            <span className="text-lime">engineered around your specific workflows</span>{" "}
            — not repackaged automation templates.
          </p>

          <div className="flex flex-col sm:flex-row gap-md sm:gap-0">
            {differentiators.map((item, i) => (
              <StatItem key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}