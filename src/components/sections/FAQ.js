"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/faqs";
import Button from "@/components/ui/Button";

const EASE = [0.16, 1, 0.3, 1];

function AccordionItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border-b border-border-subtle py-md">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-md text-left"
      >
        <span
          className={`font-heading text-lg font-semibold transition-colors duration-300 ease-brand ${
            isOpen ? "text-lime" : "text-text-primary"
          }`}
        >
          {faq.question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-lime shrink-0 transition-transform duration-300 ease-brand ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="text-text-secondary text-base leading-relaxed pt-sm pb-xs">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  // Accordion behaviour — only one item open at a time. First item open
  // by default so the section doesn't look empty on load.
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null);

  const toggle = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      className="relative py-2xl overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 10% 100%, rgba(132,204,22,0.06) 0%, transparent 60%), #0A0A0A",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="max-w-container mx-auto px-sm md:px-md"
      >
        {/* Section header — left-aligned */}
        <div className="mb-xl max-w-2xl">
          <span className="block text-lime text-xs font-heading font-bold uppercase tracking-widest mb-xs">
            Got Questions?
          </span>
          <h2 className="font-heading font-extrabold uppercase text-4xl text-text-primary mb-sm">
            Frequently Asked <span className="text-lime">Questions</span>
          </h2>
          <p className="text-text-secondary">
            The things most people ask before booking a call — answered
            honestly, no sales spin.
          </p>
        </div>

        {/* Asymmetric layout: sticky reassurance panel + accordion list.
            Deliberately not a centered FAQ block. */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-lg">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h3 className="font-heading text-2xl font-bold text-text-primary mb-sm">
              Still have questions?
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed mb-md">
              Every business is different — if your question isn&apos;t
              covered here, the fastest way to get a real answer is a
              short call, not another web form.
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