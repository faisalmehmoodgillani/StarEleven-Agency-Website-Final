"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Globe2, MapPin, ArrowRight } from "lucide-react";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const EASE = [0.16, 1, 0.3, 1];

const HUBS = [
  {
    region: "United States",
    badge: "US B2B & Agencies",
    title: "AI Automation Agency for US Businesses",
    description:
      "Custom AI agents, workflow automation, private RAG knowledge bases, and multi-tenant AI workflows engineered for US teams across time zones.",
    href: "/ai-automation-agency-usa",
    cta: "View US Automation Hub",
    icon: Globe2,
  },
  {
    region: "Pakistan",
    badge: "Pakistan & Regional",
    title: "AI Automation Agency in Pakistan",
    description:
      "WhatsApp sales and support automation, lead follow-ups, order workflows, and AI agent systems serving businesses across Pakistan and global markets.",
    href: "/ai-automation-agency-pakistan",
    cta: "View Pakistan Automation Hub",
    icon: MapPin,
  },
];

function HubCard({ hub, index }) {
  const Icon = hub.icon;
  const { ref, onMouseMove } = useCursorGlow();

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: EASE }}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-b from-[#121215] to-[#09090B] p-lg transition-all duration-300 ease-brand hover:-translate-y-1 hover:border-[#84CC16]/50 hover:shadow-[0_22px_50px_rgba(0,0,0,0.65)]"
    >
      <CardGlowLayers />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-md">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#84CC16]/10 border border-[#84CC16]/25 text-[#84CC16]">
            <Icon className="w-5 h-5" strokeWidth={1.8} />
          </div>
          <span className="rounded-full border border-[#84CC16]/40 bg-[#84CC16]/10 px-3 py-1 text-xs font-semibold text-[#A3E635]">
            {hub.badge}
          </span>
        </div>

        <h3 className="font-heading text-xl font-bold text-white mb-xs">
          {hub.title}
        </h3>
        <p className="text-sm leading-relaxed text-zinc-300">
          {hub.description}
        </p>
      </div>

      <div className="relative z-10 mt-lg pt-md border-t border-zinc-800/80">
        <Link
          href={hub.href}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A3E635] hover:underline"
        >
          {hub.cta}
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
}

export default function RegionalHubs() {
  return (
    <section
      id="regional-hubs"
      className="relative py-2xl overflow-hidden border-b border-zinc-800/80 bg-[#09090B]"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 85% 0%, rgba(132,204,22,0.08) 0%, transparent 60%), #09090B",
      }}
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="mb-xl max-w-2xl">
          <span className="block text-[#A3E635] text-xs font-heading font-bold uppercase tracking-widest mb-xs">
            Regional Hubs
          </span>
          <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm">
            Serving <span className="text-[#84CC16]">USA &amp; Pakistan</span>{" "}
            Teams
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
            Dedicated regional pages for US businesses and Pakistani companies
            looking for custom AI agents, WhatsApp automation, and workflow
            engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          {HUBS.map((hub, i) => (
            <HubCard key={hub.region} hub={hub} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}