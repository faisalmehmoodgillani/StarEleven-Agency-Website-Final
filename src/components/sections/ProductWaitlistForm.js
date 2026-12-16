"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Loader2, CheckCircle2, Mail } from "lucide-react";
import Button from "@/components/ui/Button";
import FloatingField from "@/components/ui/FloatingField";
import { GOOGLE_SCRIPT_URL } from "@/lib/integrations";

const EASE = [0.16, 1, 0.3, 1];

export default function ProductWaitlistForm() {
  const [status, setStatus] = useState("idle");
  const [consented, setConsented] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!consented) return;
    setStatus("submitting");

    const formData = new FormData(e.target);
    if (formData.get("company_website")) {
      setStatus("success");
      return;
    }

    const payload = {
      formType: "waitlist",
      email: formData.get("email"),
    };

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(payload),
      });
      setStatus("success");
    } catch (err) {
      console.error("Waitlist submission failed:", err);
      setStatus("error");
    }
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#121215] to-[#09090B] border border-zinc-800 rounded-xl p-lg">
      <span className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#84CC16] to-electric-yellow" />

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
              <CheckCircle2
                className="w-12 h-12 text-[#84CC16] mb-sm"
                strokeWidth={1.5}
              />
            </motion.div>
            <h3 className="font-heading font-bold text-xl text-white mb-xs">
              You&apos;re On The List!
            </h3>
            <p className="text-zinc-300 text-sm">
              We&apos;ll email you with updates and early access details.
            </p>
          </motion.div>
        ) : status === "error" ? (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="flex flex-col items-center text-center py-md"
          >
            <h3 className="font-heading font-bold text-xl text-white mb-xs">
              Something Went Wrong
            </h3>
            <p className="text-zinc-300 text-sm mb-sm">
              Please try again in a moment.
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
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-sm"
          >
            <input
              type="text"
              name="company_website"
              tabIndex={-1}
              autoComplete="off"
              className="absolute -left-[9999px] w-px h-px opacity-0"
              aria-hidden="true"
            />

            <div className="flex flex-col sm:flex-row gap-sm items-stretch">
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
                disabled={status === "submitting" || !consented}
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
            </div>

            <label className="flex items-start gap-xs text-zinc-400 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={consented}
                onChange={(e) => setConsented(e.target.checked)}
                required
                className="mt-0.5 accent-[#84CC16]"
              />
              <span>
                I agree to receive email updates about StarEleven. See our{" "}
                <Link
                  href="/privacy"
                  className="text-[#A3E635] underline hover:text-[#84CC16]"
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}