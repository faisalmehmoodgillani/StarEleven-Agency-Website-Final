"use client";

import { motion } from "framer-motion";
import { Bot, Workflow, MessageSquare, Database } from "lucide-react";
import Button from "@/components/ui/Button";
import ServiceVisual from "@/components/sections/ServiceVisual";

const EASE = [0.16, 1, 0.3, 1];

const ICON_MAP = { Bot, Workflow, MessageSquare, Database };

export default function ServiceDetailSection({ service, index }) {
  const Icon = ICON_MAP[service.icon] ?? Bot;
  const isOdd = index % 2 === 1;
  const bgClass = index % 2 === 0 ? "bg-bg-primary" : "bg-bg-secondary";

  return (
    <section className={`${bgClass} py-2xl`}>
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div
          className={`grid grid-cols-1 gap-xl lg:gap-2xl items-center
            ${isOdd ? "lg:grid-cols-[1fr_1.4fr]" : "lg:grid-cols-[1.4fr_1fr]"}`}
        >
          {/* Text side — order swaps on alternate services so the visual
              actually moves sides, not just the text growing/shrinking */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: EASE }}
            className={isOdd ? "lg:order-2" : ""}
          >
            <div className="w-12 h-12 rounded-md bg-lime/10 flex items-center justify-center mb-md">
              <Icon className="w-6 h-6 text-lime" strokeWidth={1.8} />
            </div>

            <h2 className="font-heading font-extrabold uppercase text-3xl text-text-primary mb-sm">
              {service.title}
            </h2>
            <p className="text-text-secondary text-base leading-relaxed mb-md">
              {service.description}
            </p>

            {/* Use cases */}
            <ul className="space-y-xs mb-md">
              {service.useCases.map((useCase) => (
                <li key={useCase} className="flex items-start gap-sm text-sm text-text-secondary">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime shrink-0" />
                  {useCase}
                </li>
              ))}
            </ul>

            {/* Benefits as pill tags */}
            <div className="flex flex-wrap gap-xs mb-lg">
              {service.benefits.map((benefit) => (
                <span
                  key={benefit}
                  className="text-xs text-text-secondary border border-border-subtle rounded-full px-sm py-1"
                >
                  {benefit}
                </span>
              ))}
            </div>

            <Button href="/contact" variant="primary" size="md">
              {service.ctaText}
            </Button>
          </motion.div>

          {/* Visual side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            className={isOdd ? "lg:order-1" : ""}
          >
            <ServiceVisual serviceId={service.id} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
