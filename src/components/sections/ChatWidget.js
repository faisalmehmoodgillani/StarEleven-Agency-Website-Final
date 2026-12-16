"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MessageCircle,
  X,
  Send,
  Loader2,
  CheckCircle2,
  User,
  Mail,
  Phone,
} from "lucide-react";
import Button from "@/components/ui/Button";
import FloatingField from "@/components/ui/FloatingField";
import { GOOGLE_SCRIPT_URL } from "@/lib/integrations";

const EASE = [0.16, 1, 0.3, 1];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.target);
    const payload = {
      formType: "chatbot",
      name: formData.get("name"),
      email: formData.get("email"),
      whatsapp: formData.get("whatsapp"),
    };

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(payload),
      });
      setStatus("success");
    } catch (err) {
      console.error("Chatbot lead submission failed:", err);
      setStatus("error");
    }
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.4, ease: EASE, delay: 0.5 }}
        aria-label={open ? "Close chat widget" : "Open chat widget"}
        className="fixed bottom-5 right-5 z-[80] w-14 h-14 rounded-full bg-[#84CC16] text-[#09090B]
          flex items-center justify-center shadow-lg shadow-black/50 transition-transform duration-300 ease-brand
          hover:scale-105 hover:bg-[#A3E635]"
      >
        <span className="absolute inset-0 rounded-full bg-[#84CC16]/40 animate-badge-pulse" />
        <span className="relative">
          {open ? (
            <X className="w-6 h-6" />
          ) : (
            <MessageCircle className="w-6 h-6" />
          )}
        </span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed bottom-24 right-5 z-[80] w-[92vw] max-w-[360px] overflow-hidden
              bg-gradient-to-b from-[#121215] to-[#09090B] border border-zinc-800 rounded-xl shadow-2xl shadow-black/60"
          >
            <span className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#84CC16] to-electric-yellow" />

            <div className="flex items-center gap-sm px-md py-sm border-b border-zinc-800 bg-[#09090B]/90">
              <span className="w-8 h-8 rounded-full bg-[#84CC16]/15 border border-[#84CC16]/30 flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4 text-[#84CC16]" />
              </span>
              <div>
                <p className="text-white text-sm font-heading font-bold leading-none">
                  StarEleven Assistant
                </p>
                <p className="text-zinc-400 text-xs mt-0.5">
                  Typically replies within 24 hours
                </p>
              </div>
            </div>

            <div className="p-md">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="flex flex-col items-center text-center py-lg"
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
                    <p className="text-white font-heading font-bold text-base mb-xs">
                      Thanks — got it!
                    </p>
                    <p className="text-zinc-300 text-sm">
                      We&apos;ll follow up shortly.
                    </p>
                  </motion.div>
                ) : status === "error" ? (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="flex flex-col items-center text-center py-lg"
                  >
                    <p className="text-white font-heading font-bold text-base mb-xs">
                      Something went wrong
                    </p>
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
                  <motion.div
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="bg-zinc-900 border border-zinc-800 rounded-lg rounded-tl-none px-sm py-xs text-sm text-zinc-200 mb-md max-w-[92%]">
                      Hi! Share your details and we&apos;ll help map out your
                      automation needs.
                    </div>

                    <form
                      onSubmit={handleSubmit}
                      className="flex flex-col gap-sm"
                    >
                      <FloatingField
                        id="chat-name"
                        name="name"
                        label="Your Name"
                        icon={User}
                        required
                      />
                      <FloatingField
                        id="chat-email"
                        name="email"
                        type="email"
                        label="Email"
                        icon={Mail}
                        required
                      />
                      <FloatingField
                        id="chat-whatsapp"
                        name="whatsapp"
                        type="tel"
                        label="WhatsApp Number"
                        icon={Phone}
                        required
                      />
                      <Button
                        type="submit"
                        variant="primary"
                        size="md"
                        className="w-full mt-xs"
                        disabled={status === "submitting"}
                        icon={
                          status === "submitting" ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Send className="w-4 h-4" />
                          )
                        }
                      >
                        {status === "submitting" ? "Sending..." : "Send"}
                      </Button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}