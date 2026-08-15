"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Loader2,
  CheckCircle2,
  User,
  Mail,
  Building2,
  MessageSquare,
  Layers,
  ChevronDown,
} from "lucide-react";
import Button from "@/components/ui/Button";
import FloatingField from "@/components/ui/FloatingField";
import { GOOGLE_SCRIPT_URL } from "@/lib/integrations";

const EASE = [0.16, 1, 0.3, 1];

const SERVICE_OPTIONS = [
  "AI Agents",
  "Workflow Automation",
  "AI Chatbots",
  "RAG Systems & Knowledge Bases",
  "Not Sure Yet",
];

// Staggers each field in on first view, instead of the whole card
// fading up as one flat block.
const fieldVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
};

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.target);
    const payload = {
      formType: "contact",
      name: formData.get("name"),
      email: formData.get("email"),
      company: formData.get("company"),
      service: formData.get("service"),
      message: formData.get("message"),
    };

    try {
      // Apps Script Web Apps don't send CORS headers back, so this uses
      // mode: "no-cors" — we can't read the response, but the request
      // still reaches the script and runs (saves to Sheet + emails you).
      // Success here means "the request was sent", not "confirmed
      // processed" — genuine network failures (offline, blocked) still
      // throw and fall into the catch below.
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(payload),
      });
      setStatus("success");
    } catch (err) {
      console.error("Contact form submission failed:", err);
      setStatus("error");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="relative overflow-hidden bg-gradient-to-b from-bg-surface to-[#141414]
        border border-white/5 rounded-xl p-lg"
    >
      {/* static top accent — always on, this card doesn't get a hover
          moment since the visitor is actively filling it in */}
      <span className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-lime to-electric-yellow" />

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
            <div className="relative mb-md">
              <motion.span
                initial={{ scale: 0.6, opacity: 0.6 }}
                animate={{ scale: 1.6, opacity: 0 }}
                transition={{ duration: 1.2, ease: "easeOut", repeat: 1 }}
                className="absolute inset-0 rounded-full bg-lime/30"
              />
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4, ease: EASE, delay: 0.1 }}
                className="relative"
              >
                <CheckCircle2 className="w-16 h-16 text-lime" strokeWidth={1.5} />
              </motion.div>
            </div>
            <h3 className="font-heading font-extrabold text-2xl text-text-primary mb-xs">
              Message Sent!
            </h3>
            <p className="text-text-secondary text-base mb-md">
              We&apos;ll get back to you within 24 hours.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="text-lime text-sm font-medium hover:text-lime-hover transition-colors"
            >
              Send another message
            </button>
          </motion.div>
        ) : status === "error" ? (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="flex flex-col items-center text-center py-2xl"
          >
            <h3 className="font-heading font-extrabold text-2xl text-text-primary mb-xs">
              Something Went Wrong
            </h3>
            <p className="text-text-secondary text-base mb-md">
              Your message didn&apos;t send — please try again, or reach us
              directly on WhatsApp.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="text-lime text-sm font-medium hover:text-lime-hover transition-colors"
            >
              Try again
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
            variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-md"
          >
            <motion.div variants={fieldVariants} transition={{ duration: 0.4, ease: EASE }}>
              <FloatingField id="name" name="name" label="Full Name" icon={User} required />
            </motion.div>

            <motion.div variants={fieldVariants} transition={{ duration: 0.4, ease: EASE }}>
              <FloatingField id="email" name="email" type="email" label="Email" icon={Mail} required />
            </motion.div>

            <motion.div variants={fieldVariants} transition={{ duration: 0.4, ease: EASE }}>
              <FloatingField id="company" name="company" label="Company Name" icon={Building2} />
            </motion.div>

            {/* Native select — floating labels are unreliable on <select>
                across browsers, so this uses a simple static label instead,
                kept visually consistent with the floated labels above it. */}
            <motion.div variants={fieldVariants} transition={{ duration: 0.4, ease: EASE }}>
              <label htmlFor="service" className="block text-xs text-text-secondary mb-xs">
                Service Interested In
              </label>
              <div className="relative">
                <Layers className="pointer-events-none absolute left-sm top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <select
                  id="service"
                  name="service"
                  defaultValue=""
                  className="w-full appearance-none bg-white/5 border border-border-subtle rounded-md pl-[2.6rem] pr-lg py-sm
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
                <ChevronDown className="pointer-events-none absolute right-sm top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              </div>
            </motion.div>

            <motion.div variants={fieldVariants} transition={{ duration: 0.4, ease: EASE }}>
              <FloatingField
                id="message"
                name="message"
                as="textarea"
                rows={4}
                icon={MessageSquare}
                label="Tell us about your business and what you're looking to automate"
                required
              />
            </motion.div>

            <motion.div variants={fieldVariants} transition={{ duration: 0.4, ease: EASE }}>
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
            </motion.div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}