"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, HelpCircle, Sparkles } from "lucide-react";
import { serviceFaqs } from "@/data/services";
import Button from "@/components/ui/Button";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";
import { BOOKING_URL } from "@/lib/integrations";

const EASE = [0.16, 1, 0.3, 1];

function AccordionItem({ faq, index, isOpen, onToggle }) {
  const { ref, onMouseMove } = useCursorGlow();
  const stepNumber = String(index + 1).padStart(2, "0");

  return (
    <article
      ref={ref}
      onMouseMove={onMouseMove}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
      className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ease-brand ${
        isOpen
          ? "border-[#84CC16]/50 bg-gradient-to-b from-[#16161B] to-[#0C0C0F] shadow-[0_18px_42px_rgba(0,0,0,0.7),0_0_24px_rgba(132,204,22,0.12)]"
          : "border-zinc-800/90 bg-gradient-to-b from-[#121215] to-[#09090B] hover:border-[#84CC16]/45"
      }`}
    >
      <CardGlowLayers />

      {/* Active Electric Lime Top Beam */}
      {isOpen && (
        <div
          aria-hidden="true"
          className="relative z-20 h-[2px] w-full bg-gradient-to-r from-[#65A30D] via-[#A3E635] to-[#84CC16]"
        />
      )}

      <div className="relative z-10">
        <h3 className="m-0">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            className="w-full flex items-center justify-between gap-md p-md sm:p-lg text-left focus:outline-none"
          >
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
              <span
                className={`shrink-0 rounded-lg border px-2 py-0.5 font-mono text-xs font-semibold transition-colors ${
                  isOpen
                    ? "border-[#84CC16]/45 bg-[#84CC16]/15 text-[#A3E635]"
                    : "border-zinc-800 bg-zinc-900 text-zinc-400"
                }`}
              >
                {stepNumber}
              </span>
              <span
                className={`font-heading text-base sm:text-lg font-bold leading-snug transition-colors duration-300 ease-brand ${
                  isOpen ? "text-[#A3E635]" : "text-white"
                }`}
              >
                {faq.question}
              </span>
            </div>

            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 ease-brand ${
                isOpen
                  ? "border-[#84CC16]/50 bg-[#84CC16]/15 text-[#A3E635]"
                  : "border-zinc-800 bg-zinc-900/90 text-zinc-400"
              }`}
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ease-brand ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </span>
          </button>
        </h3>

        {/* Keep answer in DOM for SEO/AEO/GEO readability while animating height */}
        <div
          className={`grid transition-all duration-300 ease-brand ${
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-75"
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-md sm:px-lg pb-md sm:pb-lg pt-0">
              <div className="border-t border-zinc-800/80 pt-sm">
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function FaqService() {
  const [openId, setOpenId] = useState(serviceFaqs[0]?.id ?? null);
  const { ref: ctaRef, onMouseMove: ctaOnMouseMove } = useCursorGlow();

  const toggle = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: serviceFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      id="services-faq"
      aria-labelledby="services-faq-heading"
      className="relative py-2xl overflow-hidden border-b border-zinc-800/80 bg-[#09090B]"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 10% 100%, rgba(132,204,22,0.08) 0%, transparent 60%), #09090B",
      }}
    >
      {/* Structured FAQPage JSON-LD for Search & AI Answer Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="max-w-container mx-auto px-sm md:px-md"
      >
        <div className="mb-xl max-w-2xl">
          <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
            Services FAQ
          </span>
          <h2
            id="services-faq-heading"
            className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]"
          >
            Implementation, Security &amp;{" "}
            <span className="text-gradient-lime">Ownership</span>
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
            Direct answers on deployment timelines, CRM &amp; WhatsApp
            integrations, data isolation, and system ownership across our AI
            automation services.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.65fr] gap-lg items-start">
          {/* Sticky Left 3D Support Card with Cursor Glow */}
          <div
            ref={ctaRef}
            onMouseMove={ctaOnMouseMove}
            style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
            className="cyber-card-3d group relative lg:sticky lg:top-28 rounded-2xl border border-zinc-800 bg-gradient-to-b from-[#121215] to-[#09090B] p-lg overflow-hidden transition-all duration-300 ease-brand hover:border-[#84CC16]/50 hover:shadow-xl hover:shadow-black/40"
          >
            <CardGlowLayers />

            <div
              aria-hidden="true"
              className="pointer-events-none relative z-20 -mx-lg -mt-lg mb-md h-[2px] bg-gradient-to-r from-[#65A30D] via-[#A3E635] to-[#84CC16]"
            />

            <div className="relative z-10">
              <div className="mb-md inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#84CC16]/35 bg-[#84CC16]/12 text-[#84CC16]">
                <HelpCircle className="w-5 h-5" strokeWidth={1.8} />
              </div>

              <h3 className="font-heading text-2xl font-bold text-white mb-xs leading-snug">
                Need a custom workflow scope?
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed mb-lg">
                Every company uses a different mix of CRMs, messaging channels,
                and internal SOPs. Book a free scope call to map out the exact
                architecture and timeline for your team.
              </p>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-xs">
                <Button
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                  className="w-full justify-center shadow-[0_0_24px_rgba(132,204,22,0.25)]"
                >
                  Book a Free Scope Call
                </Button>
                <Button
                  href="/contact"
                  variant="ghost"
                  size="md"
                  className="w-full justify-center"
                >
                  Ask a Technical Question
                </Button>
              </div>

              <div className="mt-md pt-sm border-t border-zinc-800/80 flex items-center gap-2 text-xs text-zinc-400">
                <Sparkles className="w-3.5 h-3.5 text-[#84CC16] shrink-0" />
                <span>100% custom-engineered to your existing tools</span>
              </div>
            </div>
          </div>

          {/* Right Accordion Stack with Cursor Glow */}
          <div className="space-y-sm">
            {serviceFaqs.map((faq, index) => (
              <AccordionItem
                key={faq.id}
                faq={faq}
                index={index}
                isOpen={openId === faq.id}
                onToggle={() => toggle(faq.id)}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}