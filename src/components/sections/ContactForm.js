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
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";
import { GOOGLE_SCRIPT_URL } from "@/lib/integrations";

const EASE = [0.16, 1, 0.3, 1];

const SERVICE_OPTIONS = [
  "AI Agents",
  "Workflow Automation",
  "AI Chatbots",
  "RAG Systems & Knowledge Bases",
  "Not Sure Yet",
];

const fieldVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
};

export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const { ref, onMouseMove } = useCursorGlow();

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
      ref={ref}
      onMouseMove={onMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: EASE }}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
      className="group relative overflow-hidden bg-gradient-to-b from-[#121215] to-[#09090B]
        border border-zinc-800 rounded-xl p-lg transition-all duration-300 ease-brand
        hover:border-[#84CC16]/50 hover:shadow-xl hover:shadow-black/40"
    >
      <CardGlowLayers />
      <span className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#84CC16] to-electric-yellow z-20" />

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div
              key="success"
              role="status"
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
                  className="absolute inset-0 rounded-full bg-[#84CC16]/30"
                />
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.4, ease: EASE, delay: 0.1 }}
                  className="relative"
                >
                  <CheckCircle2
                    className="w-16 h-16 text-[#84CC16]"
                    strokeWidth={1.5}
                  />
                </motion.div>
              </div>
              <h3 className="font-heading font-extrabold text-2xl text-white mb-xs">
                Message Sent!
              </h3>
              <p className="text-zinc-300 text-base mb-md">
                We&apos;ll get back to you within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="text-[#A3E635] text-sm font-medium hover:underline transition-colors"
              >
                Send another message
              </button>
            </motion.div>
          ) : status === "error" ? (
            <motion.div
              key="error"
              role="alert"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="flex flex-col items-center text-center py-2xl"
            >
              <h3 className="font-heading font-extrabold text-2xl text-white mb-xs">
                Something Went Wrong
              </h3>
              <p className="text-zinc-300 text-base mb-md">
                Your message didn&apos;t send — please try again, or reach us
                directly on WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="text-[#A3E635] text-sm font-medium hover:underline transition-colors"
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
              <motion.div
                variants={fieldVariants}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <FloatingField
                  id="name"
                  name="name"
                  label="Full Name"
                  icon={User}
                  required
                />
              </motion.div>

              <motion.div
                variants={fieldVariants}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <FloatingField
                  id="email"
                  name="email"
                  type="email"
                  label="Email"
                  icon={Mail}
                  required
                />
              </motion.div>

              <motion.div
                variants={fieldVariants}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <FloatingField
                  id="company"
                  name="company"
                  label="Company Name"
                  icon={Building2}
                />
              </motion.div>

              <motion.div
                variants={fieldVariants}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <label
                  htmlFor="service"
                  className="block text-xs text-zinc-300 mb-xs"
                >
                  Service Interested In
                </label>
                <div className="relative">
                  <Layers className="pointer-events-none absolute left-sm top-1/2 -translate-y-1/2 w-4 h-4 text-[#84CC16]" />
                  <select
                    id="service"
                    name="service"
                    defaultValue=""
                    className="w-full appearance-none bg-[#09090B] border border-zinc-800 rounded-md pl-[2.6rem] pr-lg py-sm
                      text-white transition-all duration-[250ms] ease-brand
                      focus:outline-none focus:border-[#84CC16] focus:shadow-[0_0_0_3px_rgba(132,204,22,0.15)]"
                  >
                    <option value="" disabled className="bg-[#09090B]">
                      Select a service
                    </option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#09090B]">
                        {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-sm top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                </div>
              </motion.div>

              <motion.div
                variants={fieldVariants}
                transition={{ duration: 0.4, ease: EASE }}
              >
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

              <motion.div
                variants={fieldVariants}
                transition={{ duration: 0.4, ease: EASE }}
              >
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
      </div>
    </motion.div>
  );
}