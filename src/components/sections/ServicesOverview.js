"use client";

import { motion } from "framer-motion";
import { Bot, Workflow, MessageSquare, Database, ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const EASE = [0.16, 1, 0.3, 1];

// Maps the plain-string icon names in src/data/services.js to actual
// lucide-react components. Add the import above + a line here whenever
// a new service needs an icon that isn't in this list yet.
const ICON_MAP = {
  Bot,
  Workflow,
  MessageSquare,
  Database,
};

function ServiceCard({ service, index }) {
  const Icon = ICON_MAP[service.icon] ?? Bot;
  const { ref, onMouseMove } = useCursorGlow();

  // Index-based zig-zag: every alternate card (by array position, not a
  // hardcoded card number) sits 40px lower on desktop. This keeps the
  // zig-zag rhythm correct automatically if services are added/removed.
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

        {service.tag && (
          <span className="absolute z-10 top-sm right-sm bg-lime text-bg-primary text-xs font-bold rounded-full px-2 py-0.5">
            {service.tag}
          </span>
        )}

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
            {service.title}
          </h3>
          <p className="text-text-secondary text-sm leading-relaxed">
            {service.description}
          </p>

          <a
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1 text-lime text-sm font-medium mt-md"
          >
            Learn more
            <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-brand group-hover:translate-x-1" />
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export default function ServicesOverview() {
  return (
    <section
      className="relative py-2xl overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(132,204,22,0.06) 0%, transparent 60%), #0A0A0A",
      }}
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        {/* Section header — left-aligned */}
        <div className="mb-xl max-w-2xl">
          <span className="block text-lime text-xs font-heading font-bold uppercase tracking-widest mb-xs">
            What We Do
          </span>
          <h2 className="font-heading font-extrabold uppercase text-4xl text-text-primary mb-sm">
            AI Solutions Built For{" "}
            <span className="text-lime">Real Business Impact</span>
          </h2>
          <p className="text-text-secondary">
            From autonomous agents to always-on chatbots, we build the
            automation layer that lets your business run itself — without
            adding headcount.
          </p>
        </div>

        {/* Staggered card grid — wraps cleanly for any service count,
            doesn't force equal rows (CSS grid handles a partial last
            row on its own). */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}