"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Layers, ShieldCheck, Cpu, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { BOOKING_URL } from "@/lib/integrations";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const EASE = [0.16, 1, 0.3, 1];

const HIGHLIGHTS = [
  {
    icon: Layers,
    title: "Isolated Client Workspaces",
    description:
      "Separate client context, memory, and workflows cleanly so teams and agencies can operate multiple environments without data overlap.",
  },
  {
    icon: Cpu,
    title: "Multi-Model & Tool Routing",
    description:
      "Route tasks across models and connected tools for lead qualification, research, scheduling, and automated follow-ups.",
  },
  {
    icon: ShieldCheck,
    title: "Human Approval Guardrails",
    description:
      "Keep review checkpoints on outward actions while automating repetitive research, updates, and daily operational steps.",
  },
];

export default function ProductSpotlight() {
  const { ref, onMouseMove } = useCursorGlow();

  return (
    <section
      id="product-spotlight"
      className="relative py-2xl overflow-hidden border-b border-zinc-800/80 bg-[#09090B]"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(132,204,22,0.08) 0%, transparent 60%), #09090B",
      }}
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="grid lg:grid-cols-2 gap-xl items-center">
          <div>
            <span className="block text-[#A3E635] text-xs font-heading font-bold uppercase tracking-widest mb-xs">
              AI Workforce Platform
            </span>
            <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]">
              StarEleven AI{" "}
              <span className="text-[#84CC16]">Workforce OS</span>
            </h2>
            <p className="text-zinc-300 text-base leading-relaxed mb-lg">
              StarEleven AI Workforce OS lets businesses and agencies deploy
              structured AI agents, tool integrations, and repeatable workflows
              with clear visibility, flexible API key options, and human
              oversight.
            </p>

            <div className="flex flex-wrap items-center gap-sm">
              <Button
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
              >
                Book a Live Demo
              </Button>
              <Link
                href="/product"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#121215] px-4 py-2.5 text-sm font-semibold text-[#A3E635] hover:border-[#84CC16] transition-colors"
              >
                Explore Product Details
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <motion.div
            ref={ref}
            onMouseMove={onMouseMove}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
            className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-b from-[#121215] to-[#09090B] p-lg shadow-[0_22px_50px_rgba(0,0,0,0.65)]"
          >
            <CardGlowLayers />

            <div className="relative z-10 space-y-md">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-sm rounded-xl border border-zinc-800/90 bg-[#09090B]/90 p-md transition-colors hover:border-[#84CC16]/40"
                  >
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#84CC16]/10 border border-[#84CC16]/25 text-[#84CC16]">
                      <Icon className="w-5 h-5" strokeWidth={1.8} />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-zinc-300">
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