"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Loader2, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import FloatingField from "@/components/ui/FloatingField";

const EASE = [0.16, 1, 0.3, 1];

const SERVICE_OPTIONS = [
  "AI Agents",
  "Workflow Automation",
  "AI Chatbots",
  "RAG Systems & Knowledge Bases",
  "Not Sure Yet",
];

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | submitting | success

  // TODO: connect this form to a real backend/email service (e.g.
  // Formspree, or a Next.js API route) before going live — currently
  // only simulates success after a short delay.
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="bg-bg-surface border border-border-subtle rounded-xl p-lg"
    >
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="flex flex-col items-center text-center py-2xl"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, ease: EASE, delay: 0.1 }}
            >
              <CheckCircle2 className="w-16 h-16 text-lime mb-md" strokeWidth={1.5} />
            </motion.div>
            <h3 className="font-heading font-extrabold text-2xl text-text-primary mb-xs">
              Message Sent!
            </h3>
            <p className="text-text-secondary text-base">
              We&apos;ll get back to you within 24 hours.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-md"
          >
            <FloatingField id="name" name="name" label="Full Name" required />
            <FloatingField id="email" name="email" type="email" label="Email" required />
            <FloatingField id="company" name="company" label="Company Name" />

            {/* Native select — floating labels are unreliable on <select>
                across browsers, so this uses a simple static label instead,
                kept visually consistent with the floated labels above it. */}
            <div>
              <label
                htmlFor="service"
                className="block text-xs text-text-secondary mb-xs"
              >
                Service Interested In
              </label>
              <select
                id="service"
                name="service"
                defaultValue=""
                className="w-full bg-white/5 border border-border-subtle rounded-md px-sm py-sm
                  text-text-primary transition-all duration-[250ms] ease-brand
                  focus:outline-none focus:border-lime focus:shadow-[0_0_0_3px_rgba(132,204,22,0.15)]"
              >
                <option value="" disabled className="bg-bg-surface">
                  Select a service
                </option>
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-bg-surface">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <FloatingField
              id="message"
              name="message"
              as="textarea"
              rows={4}
              label="Tell us about your business and what you're looking to automate"
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-xs"
              disabled={status === "submitting"}
              icon={
                status === "submitting" ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )
              }
            >
              {status === "submitting" ? "Sending..." : "Send Message"}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
