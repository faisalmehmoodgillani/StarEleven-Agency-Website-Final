"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Layers, ShieldCheck, Cpu, ArrowRight, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { BOOKING_URL } from "@/lib/integrations";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const EASE = [0.16, 1, 0.3, 1];

const HIGHLIGHTS = [
  {
    icon: Layers,
    badge: "Tenant Isolation",
    title: "100% Isolated Client Workspaces",
    description:
      "Separate client memory, documents, and workflows cleanly so teams and agencies can run multiple brands from one login without data overlap.",
  },
  {
    icon: Cpu,
    badge: "Zero Lock-In",
    title: "Multi-Model & Tool Routing (BYOK or Managed)",
    description:
      "Route tasks across Groq, Gemini, OpenAI, and Claude with connected CRM, calendar, and web tools—using your own encrypted keys or a managed plan.",
  },
  {
    icon: ShieldCheck,
    badge: "HITL Safety",
    title: "Human Approval Guardrails",
    description:
      "Keep one-click manager approvals on outward emails, bookings, and critical actions while automating repetitive research and CRM updates.",
  },
];

const QUICK_PROOFS = [
  "Role-Based Team Access (Owner & Operator)",
  "AES-256 Encrypted API Key Vault",
  "Industry-Ready Agent & Skill Presets",
];

export default function ProductSpotlight() {
  const { ref, onMouseMove } = useCursorGlow();

  return (
    <section
      id="product-spotlight"
      aria-labelledby="workforce-os-heading"
      className="relative py-2xl overflow-hidden border-b border-zinc-800/80 bg-[#09090B]"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(132,204,22,0.08) 0%, transparent 60%), #09090B",
      }}
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="grid lg:grid-cols-12 gap-xl items-center">
          {/* Left Column (5 cols): Executive Positioning & CTAs */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/35 bg-[#84CC16]/10 px-3 py-1 mb-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#84CC16]" />
              <span className="text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-widest">
                Proprietary SaaS Platform
              </span>
            </div>

            <h2
              id="workforce-os-heading"
              className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]"
            >
              StarEleven AI{" "}
              <span className="text-gradient-lime">Workforce OS</span>
            </h2>

            <p className="text-zinc-300 text-base leading-relaxed mb-md">
              Built for businesses and agencies that want more than a basic chat
              box. Deploy isolated AI workspaces, connect real business tools,
              and supervise autonomous agents with full visibility and human
              control.
            </p>

            <ul className="space-y-2 mb-lg">
              {QUICK_PROOFS.map((proof) => (
                <li
                  key={proof}
                  className="flex items-center gap-2.5 text-sm text-zinc-200"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#84CC16]" />
                  <span>{proof}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-sm">
              <Button
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
                className="shadow-[0_0_24px_rgba(132,204,22,0.28)] hover:shadow-[0_0_34px_rgba(132,204,22,0.45)] transition-shadow"
              >
                Book a Live Demo
              </Button>
              <Link
                href="/product"
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-[#121215] px-4 py-2.5 text-sm font-semibold text-[#A3E635] hover:border-[#84CC16] hover:bg-zinc-900 transition-all"
              >
                <span>Explore Product Details</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column (7 cols): 3D Cyber-Obsidian Architecture Console */}
          <motion.div
            ref={ref}
            onMouseMove={onMouseMove}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
            className="lg:col-span-7 group relative overflow-hidden rounded-2xl border border-zinc-800/95 bg-gradient-to-b from-[#151519] via-[#101013] to-[#09090B] shadow-[0_28px_70px_rgba(0,0,0,0.8),0_0_32px_rgba(132,204,22,0.08),inset_0_1px_0_rgba(255,255,255,0.07)]"
          >
            <CardGlowLayers />

            {/* Top Electric Lime Light Beam */}
            <div className="h-[3px] w-full bg-gradient-to-r from-[#65A30D] via-[#A3E635] to-[#84CC16]" />

            {/* Console Header Bar */}
            <div className="relative z-10 flex items-center justify-between px-md py-3 border-b border-zinc-800/90 bg-[#0C0C0F]/95">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#84CC16] shadow-[0_0_8px_#84CC16]" />
                <span className="font-mono text-xs font-semibold text-zinc-300 tracking-wide">
                  Workforce OS • Multi-Tenant Architecture
                </span>
              </div>
              <span className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#A3E635]">
                Enterprise Ready
              </span>
            </div>

            {/* 3D Highlight Modules */}
            <div className="relative z-10 p-md sm:p-lg space-y-sm sm:space-y-md">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group/item flex items-start gap-sm rounded-xl border border-zinc-800/90 bg-[#0B0B0E]/95 p-md shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#84CC16]/45 hover:shadow-[0_12px_28px_rgba(0,0,0,0.5)]"
                  >
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#84CC16]/12 border border-[#84CC16]/30 text-[#84CC16] transition-colors group-hover/item:bg-[#84CC16] group-hover/item:text-[#09090B]">
                      <Icon className="w-5 h-5" strokeWidth={1.8} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-heading text-base font-bold text-white">
                          {item.title}
                        </h3>
                        <span className="rounded-full border border-zinc-800 bg-zinc-900/90 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400 group-hover/item:border-[#84CC16]/35 group-hover/item:text-[#A3E635] transition-colors">
                          {item.badge}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-zinc-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}