"use client";

import { useEffect, useState } from "react";
import { Check, Search, FileText, Loader2 } from "lucide-react";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

/**
 * Abstract, on-brand mockups for the Services page — no stock imagery.
 * Each one runs a small looping animation (not just a one-time fade-in)
 * so the visual side feels alive the whole time it's on screen, matching
 * the ambient-motion standard set by Hero and the rest of the site.
 */

const TASKS = [
  "Research 50 leads",
  "Send outreach emails",
  "Qualify new leads",
  "Update CRM records",
];

function AgentTaskListMockup() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    // Cycles through pending -> active -> done for each row, pauses on
    // "all done" for one tick, then resets and runs again.
    const interval = setInterval(() => {
      setActiveIndex((i) => (i + 1) % (TASKS.length + 1));
    }, 1400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-sm">
      {TASKS.map((task, i) => {
        const state = i < activeIndex ? "done" : i === activeIndex ? "active" : "pending";
        return (
          <div key={task} className="flex items-center gap-sm">
            {state === "done" && (
              <span className="w-5 h-5 shrink-0 rounded-full bg-lime flex items-center justify-center transition-all duration-300">
                <Check className="w-3 h-3 text-bg-primary" strokeWidth={3} />
              </span>
            )}
            {state === "active" && (
              <span className="w-5 h-5 shrink-0 rounded-full border-2 border-lime animate-pulse" />
            )}
            {state === "pending" && (
              <span className="w-5 h-5 shrink-0 rounded-full border-2 border-border-subtle" />
            )}
            <span
              className={`text-sm transition-colors duration-300 ${
                state === "done"
                  ? "text-text-muted line-through"
                  : state === "active"
                  ? "text-text-primary font-medium"
                  : "text-text-muted opacity-40"
              }`}
            >
              {task}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function WorkflowNodesMockup() {
  // Straight 4-stage chain reusing the exact same node-cycle keyframes
  // that animate Hero's workflow graphic — same "relay" motion, zero new
  // CSS needed, and it keeps the whole site's ambient motion consistent.
  return (
    <svg viewBox="0 0 320 100" className="w-full h-auto">
      <path d="M30,50 L120,50" stroke="#27272A" strokeWidth="2" fill="none" />
      <path d="M120,50 L210,50" stroke="#27272A" strokeWidth="2" fill="none" />
      <path d="M210,50 L300,50" stroke="#27272A" strokeWidth="2" fill="none" />

      <circle cx="30" cy="50" className="node-cycle node-cycle-1" />
      <text x="30" y="75" textAnchor="middle" fontSize="10" fill="#7F7F76">New Order</text>

      <circle cx="120" cy="50" className="node-cycle node-cycle-2" />
      <text x="120" y="75" textAnchor="middle" fontSize="10" fill="#7F7F76">n8n</text>

      <circle cx="210" cy="50" className="node-cycle node-cycle-3" />
      <text x="210" y="75" textAnchor="middle" fontSize="10" fill="#7F7F76">Slack Alert</text>

      <circle cx="300" cy="50" className="node-cycle node-cycle-4" />
      <text x="300" y="75" textAnchor="middle" fontSize="10" fill="#7F7F76">CRM Updated</text>
    </svg>
  );
}

function ChatBubbleMockup() {
  const [step, setStep] = useState(0); // 0: question only, 1: typing, 2: answered

  useEffect(() => {
    let t1, t2;
    function run() {
      setStep(0);
      t1 = setTimeout(() => setStep(1), 800);
      t2 = setTimeout(() => setStep(2), 2100);
    }
    run();
    const loop = setInterval(run, 5000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearInterval(loop);
    };
  }, []);

  return (
    <div className="space-y-sm min-h-[112px]">
      <div className="flex justify-start">
        <div className="bg-white/5 rounded-lg rounded-bl-none px-sm py-xs text-sm text-text-secondary max-w-[80%]">
          Hi! Do you have this in size M?
        </div>
      </div>
      {step >= 1 && (
        <div className="flex justify-end">
          {step === 1 ? (
            <div className="bg-lime/15 border border-lime/30 rounded-lg rounded-br-none px-sm py-xs inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-lime/70 animate-bounce [animation-delay:0ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-lime/70 animate-bounce [animation-delay:150ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-lime/70 animate-bounce [animation-delay:300ms]" />
            </div>
          ) : (
            <div className="animate-fade-up-1 bg-lime/15 border border-lime/30 rounded-lg rounded-br-none px-sm py-xs text-sm text-lime max-w-[80%]">
              Yes, size M is in stock! Want me to add it to your cart?
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function DocSearchMockup() {
  const [stage, setStage] = useState("thinking"); // thinking | answered

  useEffect(() => {
    function run() {
      setStage("thinking");
      const t = setTimeout(() => setStage("answered"), 1100);
      return t;
    }
    const t1 = run();
    const loop = setInterval(() => {
      clearTimeout(t1);
      run();
    }, 5000);
    return () => {
      clearTimeout(t1);
      clearInterval(loop);
    };
  }, []);

  return (
    <div>
      <div className="flex items-center gap-sm bg-white/5 border border-border-subtle rounded-md px-sm py-xs mb-sm">
        <Search className="w-4 h-4 text-text-muted shrink-0" />
        <span className="text-sm text-text-muted">What&apos;s our refund policy?</span>
      </div>

      {stage === "thinking" ? (
        <div className="flex items-center gap-sm bg-white/5 rounded-md p-sm mb-xs">
          <Loader2 className="w-4 h-4 text-lime animate-spin" />
          <span className="text-sm text-text-muted">Searching knowledge base&hellip;</span>
        </div>
      ) : (
        <div className="animate-fade-up-1 bg-lime/10 border border-lime/20 rounded-md p-sm mb-xs">
          <p className="text-xs text-lime font-semibold mb-1">AI Answer</p>
          <p className="text-sm text-text-secondary leading-relaxed">
            Refunds are processed within 5-7 business days, per section 4.2 of
            your refund policy.
          </p>
        </div>
      )}

      <div className="flex items-center gap-xs text-xs text-text-muted">
        <FileText className="w-3 h-3" />
        Source: refund-policy.pdf
      </div>
    </div>
  );
}

const VISUAL_MAP = {
  "ai-agents": AgentTaskListMockup,
  "workflow-automation": WorkflowNodesMockup,
  "ai-chatbots": ChatBubbleMockup,
  "rag-systems": DocSearchMockup,
};

export default function ServiceVisual({ serviceId }) {
  const Visual = VISUAL_MAP[serviceId] ?? AgentTaskListMockup;
  const { ref, onMouseMove } = useCursorGlow();

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
      className="group relative overflow-hidden h-full flex items-center bg-gradient-to-b from-bg-surface to-[#141414]
        border border-white/5 rounded-xl p-lg transition-all duration-300 ease-brand
        hover:-translate-y-1 hover:border-lime/20 hover:shadow-2xl hover:shadow-black/40"
    >
      <CardGlowLayers />
      <div className="relative z-10 w-full">
        <Visual />
      </div>
    </div>
  );
}