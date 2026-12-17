"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Cpu, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";
import { BOOKING_URL } from "@/lib/integrations";

const EASE = [0.16, 1, 0.3, 1];

export default function ProductBridgeCard({ saasModule, serviceTitle }) {
  const { ref, onMouseMove } = useCursorGlow();

  if (!saasModule) return null;

  const hasDash = saasModule.headline?.includes("—");
  const [firstPart, secondPart] = hasDash
    ? saasModule.headline.split("—")
    : [saasModule.headline, ""];

  return (
    <section
      aria-labelledby="saas-bridge-heading"
      className="relative py-2xl bg-[#0C0C0F] border-b border-zinc-800/80 overflow-hidden"
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <motion.div
          ref={ref}
          onMouseMove={onMouseMove}
          style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="group relative overflow-hidden rounded-3xl border border-[#84CC16]/35 bg-gradient-to-br from-[#141A10] via-[#121215] to-[#09090B] p-lg sm:p-xl shadow-[0_24px_60px_rgba(0,0,0,0.75)] transition-all duration-300 ease-brand hover:border-[#84CC16]/55"
        >
          <CardGlowLayers />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-lg items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/45 bg-[#84CC16]/12 px-3 py-1 mb-sm">
                <Cpu className="w-3.5 h-3.5 text-[#84CC16]" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#A3E635]">
                  {saasModule.moduleName} • {saasModule.status}
                </span>
              </div>

              <h2
                id="saas-bridge-heading"
                className="font-heading font-extrabold uppercase text-2xl sm:text-3xl text-white mb-xs leading-[1.12]"
              >
                {hasDash ? (
                  <>
                    {firstPart.trim()} —{" "}
                    <span className="text-gradient-lime">
                      {secondPart.trim()}
                    </span>
                  </>
                ) : (
                  saasModule.headline
                )}
              </h2>

              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-md max-w-2xl">
                {saasModule.summary}
              </p>

              <div className="flex flex-wrap gap-2">
                {saasModule.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-[#09090B]/90 px-3 py-1.5 text-xs font-medium text-zinc-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#84CC16]" />
                    <span>{cap}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-800/90 bg-[#09090B]/90 p-md sm:p-lg flex flex-col justify-between gap-md">
              <div>
                <div className="flex items-center gap-1.5 font-mono text-xs text-[#A3E635] mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Done-For-You or Self-Serve Platform</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  Let StarEleven engineer your {serviceTitle} system end-to-end,
                  or explore our multi-tenant AI Workforce OS to operate agents
                  across your team.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-xs">
                <Link
                  href={saasModule.productHref || "/product"}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#84CC16] px-4 py-2.5 text-sm font-bold text-[#09090B] hover:bg-[#A3E635] transition-colors shadow-[0_0_24px_rgba(132,204,22,0.25)]"
                >
                  <span>Explore StarEleven Platform</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Button
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                  size="md"
                  className="w-full justify-center"
                >
                  Book Custom Build Call
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}