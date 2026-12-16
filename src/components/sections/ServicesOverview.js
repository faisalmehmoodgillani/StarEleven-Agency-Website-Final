"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Bot, Workflow, MessageSquare, Database, ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const EASE = [0.16, 1, 0.3, 1];

const ICON_MAP = {
  Bot,
  Workflow,
  MessageSquare,
  Database,
};

function ServiceCard({ service, index }) {
  const Icon = ICON_MAP[service.icon] ?? Bot;
  const { ref, onMouseMove } = useCursorGlow();
  const zigzagClass = index % 2 === 0 ? "lg:translate-y-lg" : "";
  const stepNumber = String(index + 1).padStart(2, "0");

  return (
    <div className={zigzagClass}>
      <motion.article
        ref={ref}
        onMouseMove={onMouseMove}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, delay: index * 0.09, ease: EASE }}
        style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
        className="cyber-card-3d group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-lg"
      >
        <CardGlowLayers />

        {/* Top Specular Edge Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#84CC16]/45 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
        />

        {service.tag && (
          <span className="absolute z-10 top-4 right-4 rounded-full bg-[#84CC16] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#09090B] shadow-[0_0_16px_rgba(132,204,22,0.45)]">
            {service.tag}
          </span>
        )}

        <div className="relative z-10">
          <div className="mb-md flex items-center justify-between">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#84CC16]/30 bg-[#84CC16]/10
                shadow-[0_0_0_rgba(132,204,22,0)] transition-all duration-300 ease-brand
                group-hover:border-[#84CC16] group-hover:bg-[#84CC16] group-hover:shadow-[0_0_24px_rgba(132,204,22,0.4)]"
            >
              <Icon
                className="h-6 w-6 text-[#84CC16] transition-all duration-300 ease-brand group-hover:rotate-[5deg] group-hover:text-[#09090B]"
                strokeWidth={1.8}
              />
            </div>

            {!service.tag && (
              <span className="font-mono text-xs font-semibold tracking-widest text-zinc-500 group-hover:text-[#A3E635] transition-colors">
                {stepNumber}
              </span>
            )}
          </div>

          <h3 className="font-heading text-xl font-bold text-white mb-xs leading-snug">
            {service.title}
          </h3>
          <p className="text-zinc-300 text-sm leading-relaxed">
            {service.description}
          </p>
        </div>

        <div className="relative z-10 mt-lg pt-sm border-t border-zinc-800/80">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-[#A3E635] text-sm font-semibold hover:text-white transition-colors"
          >
            <span>Explore {service.title}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-brand group-hover:translate-x-1" />
          </Link>
        </div>
      </motion.article>
    </div>
  );
}

export default function ServicesOverview() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative py-2xl lg:pb-3xl overflow-hidden border-b border-zinc-800/80"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(132,204,22,0.08) 0%, transparent 60%), #09090B",
      }}
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-md mb-xl">
          <div className="max-w-2xl">
            <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
              Core Capabilities
            </span>
            <h2
              id="services-heading"
              className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]"
            >
              AI Automation Services For{" "}
              <span className="text-gradient-lime">Measurable Growth</span>
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              StarEleven engineers custom AI agents, n8n &amp; LangGraph
              workflows, 24/7 WhatsApp &amp; web chatbots, and private RAG
              knowledge bases built to automate sales, support, and internal
              operations.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 self-start lg:self-end rounded-xl border border-zinc-800 bg-[#121215] px-4 py-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-zinc-200 hover:border-[#84CC16]/50 hover:text-[#A3E635] transition-colors"
          >
            <span>View Full Architecture</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#84CC16]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}