"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Loader2, CheckCircle2, Mail } from "lucide-react";
import Button from "@/components/ui/Button";
import FloatingField from "@/components/ui/FloatingField";

const EASE = [0.16, 1, 0.3, 1];

export default function ProductWaitlistForm() {
  const [status, setStatus] = useState("idle"); // idle | submitting | success

  // TODO: connect this to a real waitlist backend (e.g. a mailing list
  // provider or a Next.js API route) before going live — currently only
  // simulates success after a short delay.
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => setStatus("success"), 1000);
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-bg-surface to-[#141414] border border-white/5 rounded-xl p-lg">
      <span className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-lime to-electric-yellow" />

      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="flex flex-col items-center text-center py-md"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, ease: EASE, delay: 0.1 }}
            >
              <CheckCircle2 className="w-12 h-12 text-lime mb-sm" strokeWidth={1.5} />
            </motion.div>
            <h3 className="font-heading font-bold text-xl text-text-primary mb-xs">
              You&apos;re On The List!
            </h3>
            <p className="text-text-secondary text-sm">
              We&apos;ll email you the moment StarEleven Hub is ready.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-sm items-stretch"
          >
            <div className="flex-1">
              <FloatingField
                id="waitlist-email"
                name="email"
                type="email"
                label="Your email address"
                icon={Mail}
                required
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={status === "submitting"}
              icon={
                status === "submitting" ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )
              }
              className="shrink-0"
            >
              {status === "submitting" ? "Joining..." : "Join the Waitlist"}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>

      {status === "idle" && (
        <p className="text-text-muted text-xs mt-sm">
          No spam, just one email when it&apos;s ready.
        </p>
      )}
    </div>
  );
}