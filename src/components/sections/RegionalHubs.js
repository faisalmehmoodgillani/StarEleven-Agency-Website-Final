"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Globe2, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const EASE = [0.16, 1, 0.3, 1];

const HUBS = [
  {
    region: "United States",
    badge: "US B2B & Agencies",
    timezone: "EST / CST / PST Aligned",
    title: "AI Automation Agency for US Businesses",
    description:
      "Custom AI agents, n8n and LangGraph workflow pipelines, private RAG knowledge bases, and multi-tenant AI workspaces engineered for US B2B companies and agencies.",
    highlights: [
      "CRM, Slack, HubSpot & Calendar agent integrations",
      "Isolated multi-tenant workspaces & BYOK API vaults",
    ],
    href: "/ai-automation-agency-usa",
    cta: "Explore US Automation Hub",
    icon: Globe2,
  },
  {
    region: "Pakistan",
    badge: "Pakistan & Regional",
    timezone: "PKT & GCC Coverage",
    title: "AI Automation Agency in Pakistan",
    description:
      "24/7 WhatsApp sales and support agents, instant lead qualification, automated order workflows, and custom AI systems built for fast-scaling Pakistani and regional teams.",
    highlights: [
      "Automated WhatsApp & web lead capture in seconds",
      "End-to-end order, booking & follow-up orchestration",
    ],
    href: "/ai-automation-agency-pakistan",
    cta: "Explore Pakistan Automation Hub",
    icon: MapPin,
  },
];

function HubCard({ hub, index }) {
  const Icon = hub.icon;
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
      className="cyber-card-3d group relative flex flex-col justify-between overflow-hidden rounded-2xl p-lg"
    >
      <CardGlowLayers />

      {/* Top Specular Edge Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#84CC16]/50 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
      />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-md">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#84CC16]/12 border border-[#84CC16]/30 text-[#84CC16] transition-colors duration-300 group-hover:bg-[#84CC16] group-hover:text-[#09090B]">
            <Icon className="w-5 h-5" strokeWidth={1.8} />
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              {hub.timezone}
            </span>
            <span className="rounded-full border border-[#84CC16]/40 bg-[#84CC16]/10 px-3 py-1 text-xs font-semibold text-[#A3E635]">
              {hub.badge}
            </span>
          </div>
        </div>

        <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-xs leading-snug">
          {hub.title}
        </h3>
        <p className="text-sm leading-relaxed text-zinc-300 mb-md">
          {hub.description}
        </p>

        <ul className="space-y-1.5">
          {hub.highlights.map((point) => (
            <li
              key={point}
              className="flex items-center gap-2 text-xs sm:text-[13px] text-zinc-200"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#84CC16]" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-lg pt-md border-t border-zinc-800/80">
        <Link
          href={hub.href}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A3E635] hover:text-white transition-colors"
        >
          <span>{hub.cta}</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.article>
  );
}

export default function RegionalHubs() {
  return (
    <section
      id="regional-hubs"
      aria-labelledby="regional-hubs-heading"
      className="relative py-2xl overflow-hidden border-b border-zinc-800/80 bg-[#09090B]"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 85% 0%, rgba(132,204,22,0.08) 0%, transparent 60%), #09090B",
      }}
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="mb-xl max-w-2xl">
          <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
            Global Delivery &amp; Regional Hubs
          </span>
          <h2
            id="regional-hubs-heading"
            className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]"
          >
            Serving <span className="text-gradient-lime">USA &amp; Pakistan</span>{" "}
            Teams
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
            Dedicated delivery hubs for US enterprises and Pakistani businesses
            deploying custom AI agents, WhatsApp automation, and reliable API
            workflows across time zones.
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