"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { contactFaqs } from "@/data/contact";

const EASE = [0.16, 1, 0.3, 1];

export default function FaqContact() {
  const [openId, setOpenId] = useState(contactFaqs[0]?.id ?? null);

  const toggle = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: contactFaqs.map((item) => ({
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
      id="contact-faq"
      aria-labelledby="contact-faq-heading"
      className="relative py-2xl bg-[#0C0C0F] border-b border-zinc-800/80"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="max-w-4xl mx-auto px-sm md:px-md"
      >
        <div className="mb-xl text-center">
          <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
            Before You Reach Out
          </span>
          <h2
            id="contact-faq-heading"
            className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white leading-[1.1]"
          >
            Common Contact <span className="text-gradient-lime">Questions</span>
          </h2>
        </div>

        <div className="space-y-sm">
          {contactFaqs.map((faq, index) => {
            const isOpen = openId === faq.id;
            const stepNumber = String(index + 1).padStart(2, "0");

            return (
              <article
                key={faq.id}
                className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ease-brand ${
                  isOpen
                    ? "border-[#84CC16]/50 bg-gradient-to-b from-[#16161B] to-[#0C0C0F]"
                    : "border-zinc-800/90 bg-gradient-to-b from-[#121215] to-[#09090B] hover:border-zinc-700"
                }`}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    onClick={() => toggle(faq.id)}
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
                        className={`font-heading text-base sm:text-lg font-bold leading-snug ${
                          isOpen ? "text-[#A3E635]" : "text-white"
                        }`}
                      >
                        {faq.question}
                      </span>
                    </div>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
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

                <div
                  className={`grid transition-all duration-300 ease-brand ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-75"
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
              </article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}