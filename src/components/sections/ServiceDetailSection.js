"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bot,
  Workflow,
  MessageSquare,
  Database,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Button from "@/components/ui/Button";
import ServiceVisual from "@/components/sections/ServiceVisual";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";
import { BOOKING_URL } from "@/lib/integrations";

const EASE = [0.16, 1, 0.3, 1];

const ICON_MAP = { Bot, Workflow, MessageSquare, Database };

export default function ServiceDetailSection({ service, index }) {
  const { ref, onMouseMove } = useCursorGlow();
  const Icon = ICON_MAP[service.icon] ?? Bot;
  const isOdd = index % 2 === 1;
  const bgClass = index % 2 === 0 ? "bg-[#09090B]" : "bg-[#0C0C0F]";
  const stepNumber = String(index + 1).padStart(2, "0");

  return (
    <section
      id={service.id}
      aria-labelledby={`${service.id}-heading`}
      className={`relative ${bgClass} py-2xl border-b border-zinc-800/80 overflow-hidden`}
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div
          className={`grid grid-cols-1 gap-xl lg:gap-2xl items-center ${
            isOdd ? "lg:grid-cols-[1fr_1.3fr]" : "lg:grid-cols-[1.3fr_1fr]"
          }`}
        >
          {/* Narrative & Engineering Specs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE }}
            className={isOdd ? "lg:order-2" : ""}
          >
            <div className="flex flex-wrap items-center gap-2.5 mb-md">
              <div className="w-11 h-11 rounded-xl bg-[#84CC16]/12 border border-[#84CC16]/35 flex items-center justify-center shadow-[0_0_20px_rgba(132,204,22,0.14)]">
                <Icon className="w-5 h-5 text-[#84CC16]" strokeWidth={1.8} />
              </div>

              <span className="rounded-lg border border-zinc-800 bg-[#121215] px-2.5 py-1 font-mono text-xs font-bold text-[#A3E635]">
                {stepNumber}
              </span>

              {service.badge && (
                <span className="rounded-full border border-[#84CC16]/35 bg-[#84CC16]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A3E635]">
                  {service.badge}
                </span>
              )}

              {service.tag && (
                <span className="rounded-full bg-[#84CC16] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#09090B]">
                  {service.tag}
                </span>
              )}
            </div>

            <h2
              id={`${service.id}-heading`}
              className="font-heading font-extrabold uppercase text-2xl sm:text-3xl lg:text-4xl text-[#A3E635] mb-sm leading-[1.1]"
            >
              {service.title}
            </h2>

            <p className="text-zinc-300 text-base leading-relaxed mb-md">
              {service.description}
            </p>

            {/* Concrete Use-Cases */}
            <ul className="space-y-2 mb-md">
              {service.useCases.map((useCase) => (
                <li
                  key={useCase}
                  className="flex items-start gap-2.5 text-sm text-zinc-200"
                >
                  <CheckCircle2 className="mt-0.5 w-4 h-4 text-[#84CC16] shrink-0" />
                  <span>{useCase}</span>
                </li>
              ))}
            </ul>

            {/* Benefit & Tech Stack Pills */}
            <div className="flex flex-wrap gap-2 mb-lg">
              {service.benefits.map((benefit) => (
                <span
                  key={benefit}
                  className="text-xs font-medium text-zinc-200 bg-[#121215] border border-zinc-800 rounded-full px-3 py-1"
                >
                  {benefit}
                </span>
              ))}
              {service.stack?.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] text-[#A3E635] bg-[#84CC16]/10 border border-[#84CC16]/30 rounded-full px-2.5 py-1"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-sm">
              <Button
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
                className="shadow-[0_0_24px_rgba(132,204,22,0.25)]"
              >
                {service.ctaText}
              </Button>

              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-[#121215] px-4 py-2.5 text-sm font-semibold text-zinc-200 hover:border-[#84CC16]/50 hover:text-[#A3E635] transition-colors"
              >
                <span>View Architecture</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* 3D Live Interactive Console with Cursor Glow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            className={isOdd ? "lg:order-1" : ""}
          >
            <div
              ref={ref}
              onMouseMove={onMouseMove}
              style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
              className="group relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-gradient-to-b from-[#121215] to-[#09090B] p-1 transition-all duration-300 ease-brand hover:border-[#84CC16]/45 hover:shadow-[0_18px_42px_rgba(0,0,0,0.7),0_0_24px_rgba(132,204,22,0.12)]"
            >
              <CardGlowLayers />
              <div className="relative z-10">
                <ServiceVisual serviceId={service.id} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}