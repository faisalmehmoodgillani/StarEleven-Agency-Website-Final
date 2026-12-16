"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/faqs";
import Button from "@/components/ui/Button";

const EASE = [0.16, 1, 0.3, 1];

function AccordionItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border-b border-zinc-800 py-md">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-md text-left"
      >
        <span
          className={`font-heading text-lg font-semibold transition-colors duration-300 ease-brand ${
            isOpen ? "text-[#A3E635]" : "text-white"
          }`}
        >
          {faq.question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-[#84CC16] shrink-0 transition-transform duration-300 ease-brand ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Keep answer in the DOM for SEO/AEO/GEO readability while animating height */}
      <div
        className={`grid transition-all duration-300 ease-brand ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-70"
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-zinc-300 text-base leading-relaxed pt-sm pb-xs">
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null);

  const toggle = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative py-2xl overflow-hidden border-b border-zinc-800/80 bg-[#09090B]"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 10% 100%, rgba(132,204,22,0.08) 0%, transparent 60%), #09090B",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="max-w-container mx-auto px-sm md:px-md"
      >
        <div className="mb-xl max-w-2xl">
          <span className="block text-[#A3E635] text-xs font-heading font-bold uppercase tracking-widest mb-xs">
            Got Questions?
          </span>
          <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm">
            Frequently Asked <span className="text-[#84CC16]">Questions</span>
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
            Direct answers on how StarEleven builds AI agents, automates
            workflows, protects business data, and launches projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-lg">
          <div className="lg:sticky lg:top-32 lg:self-start rounded-2xl border border-zinc-800 bg-[#121215] p-lg">
            <h3 className="font-heading text-2xl font-bold text-white mb-sm">
              Still have questions?
            </h3>
            <p className="text-zinc-300 text-sm leading-relaxed mb-md">
              Every operation has unique tools and workflows. Book a call or
              message us to map out the exact automation scope for your team.
            </p>
            <Button href="/contact" variant="ghost" size="md">
              Book a Free Call
            </Button>
          </div>

          <div>
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                faq={faq}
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