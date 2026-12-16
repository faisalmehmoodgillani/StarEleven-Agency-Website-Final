"use client";

import { useEffect, useState } from "react";
import { Check, Search, FileText, Loader2 } from "lucide-react";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const TASKS = [
  "Research target leads & company fit",
  "Draft personalized outreach brief",
  "Qualify incoming prospect replies",
  "Sync verified record to CRM pipeline",
];

function AgentTaskListMockup() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((i) => (i + 1) % (TASKS.length + 1));
    }, 1400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-3">
      {TASKS.map((task, i) => {
        const state =
          i < activeIndex ? "done" : i === activeIndex ? "active" : "pending";
        return (
          <div
            key={task}
            className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 transition-all duration-300 ${
              state === "active"
                ? "border-[#84CC16]/45 bg-[#84CC16]/10"
                : "border-zinc-800/80 bg-[#0B0B0E]/90"
            }`}
          >
            {state === "done" && (
              <span className="w-5 h-5 shrink-0 rounded-full bg-[#84CC16] flex items-center justify-center shadow-[0_0_12px_rgba(132,204,22,0.5)]">
                <Check className="w-3 h-3 text-[#09090B]" strokeWidth={3} />
              </span>
            )}
            {state === "active" && (
              <span className="w-5 h-5 shrink-0 rounded-full border-2 border-[#84CC16] animate-pulse" />
            )}
            {state === "pending" && (
              <span className="w-5 h-5 shrink-0 rounded-full border-2 border-zinc-700" />
            )}
            <span
              className={`text-xs sm:text-sm transition-colors duration-300 ${
                state === "done"
                  ? "text-zinc-500 line-through"
                  : state === "active"
                  ? "text-white font-semibold"
                  : "text-zinc-400"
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
  return (
    <div className="py-2">
      <svg
        viewBox="0 0 320 105"
        className="w-full h-auto"
        role="img"
        aria-label="Automated pipeline from Trigger to Workflow, Notify, and Update CRM"
      >
        <path
          d="M30,48 L120,48"
          stroke="#27272A"
          strokeWidth="2.2"
          strokeDasharray="4 3"
          fill="none"
        />
        <path
          d="M120,48 L210,48"
          stroke="#27272A"
          strokeWidth="2.2"
          strokeDasharray="4 3"
          fill="none"
        />
        <path
          d="M210,48 L295,48"
          stroke="#27272A"
          strokeWidth="2.2"
          strokeDasharray="4 3"
          fill="none"
        />

        <circle cx="30" cy="48" className="node-cycle node-cycle-1" />
        <text x="30" y="78" textAnchor="middle" fontSize="10" fontWeight="600" fill="#D4D4D8">
          Trigger
        </text>

        <circle cx="120" cy="48" className="node-cycle node-cycle-2" />
        <text x="120" y="78" textAnchor="middle" fontSize="10" fontWeight="600" fill="#A3E635">
          n8n + AI
        </text>

        <circle cx="210" cy="48" className="node-cycle node-cycle-3" />
        <text x="210" y="78" textAnchor="middle" fontSize="10" fontWeight="600" fill="#D4D4D8">
          Slack Alert
        </text>

        <circle cx="295" cy="48" className="node-cycle node-cycle-4" />
        <text x="295" y="78" textAnchor="middle" fontSize="10" fontWeight="600" fill="#D4D4D8">
          CRM Sync
        </text>
      </svg>
    </div>
  );
}

function ChatBubbleMockup() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    let t1;
    let t2;
    function run() {
      setStep(0);
      t1 = setTimeout(() => setStep(1), 800);
      t2 = setTimeout(() => setStep(2), 2000);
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
    <div className="space-y-3 min-h-[124px] flex flex-col justify-center">
      <div className="flex justify-start">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl rounded-bl-none px-3.5 py-2.5 text-xs sm:text-sm text-zinc-200 max-w-[85%]">
          Hi! Can I check pricing and book a demo slot today?
        </div>
      </div>
      {step >= 1 && (
        <div className="flex justify-end">
          {step === 1 ? (
            <div className="bg-[#84CC16]/15 border border-[#84CC16]/35 rounded-2xl rounded-br-none px-3.5 py-2.5 inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] animate-bounce [animation-delay:0ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] animate-bounce [animation-delay:150ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] animate-bounce [animation-delay:300ms]" />
            </div>
          ) : (
            <div className="animate-fade-up-1 bg-[#84CC16]/15 border border-[#84CC16]/45 rounded-2xl rounded-br-none px-3.5 py-2.5 text-xs sm:text-sm text-[#A3E635] max-w-[85%]">
              Yes! Slots are open at 2:00 PM and 4:30 PM—shall I reserve one and sync your invite?
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function DocSearchMockup() {
  const [stage, setStage] = useState("thinking");

  useEffect(() => {
    let timer;
    function run() {
      setStage("thinking");
      timer = setTimeout(() => setStage("answered"), 1100);
    }
    run();
    const loop = setInterval(run, 5000);
    return () => {
      clearTimeout(timer);
      clearInterval(loop);
    };
  }, []);

  return (
    <div>
      <div className="flex items-center gap-2.5 bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5 mb-3">
        <Search className="w-4 h-4 text-[#84CC16] shrink-0" />
        <span className="text-xs sm:text-sm text-zinc-200">
          What is our client onboarding &amp; QA SOP?
        </span>
      </div>

      {stage === "thinking" ? (
        <div className="flex items-center gap-2.5 bg-zinc-900/80 border border-zinc-800/80 rounded-xl p-3 mb-2.5">
          <Loader2 className="w-4 h-4 text-[#84CC16] animate-spin shrink-0" />
          <span className="text-xs sm:text-sm text-zinc-400">
            Retrieving verified chunks from vector index&hellip;
          </span>
        </div>
      ) : (
        <div className="animate-fade-up-1 bg-[#84CC16]/10 border border-[#84CC16]/35 rounded-xl p-3 mb-2.5">
          <p className="text-[11px] font-mono uppercase tracking-wider text-[#A3E635] font-semibold mb-1">
            Grounded Answer • Verified
          </p>
          <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
            Kickoff intake maps tools first, followed by sandbox testing and HITL approval verification before go-live.
          </p>
        </div>
      )}

      <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
        <FileText className="w-3.5 h-3.5 text-[#84CC16]" />
        <span>Source: stareleven-onboarding-sop.pdf</span>
      </div>
    </div>
  );
}

const VISUAL_MAP = {
  "ai-agents": { component: AgentTaskListMockup, label: "Agent Execution Queue" },
  "workflow-automation": { component: WorkflowNodesMockup, label: "n8n Event Pipeline" },
  "ai-chatbots": { component: ChatBubbleMockup, label: "24/7 Omnichannel Bot" },
  "rag-systems": { component: DocSearchMockup, label: "Vector Knowledge Engine" },
};

export default function ServiceVisual({ serviceId }) {
  const entry = VISUAL_MAP[serviceId] ?? VISUAL_MAP["ai-agents"];
  const Visual = entry.component;
  const { ref, onMouseMove } = useCursorGlow();

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
      className="group relative overflow-hidden rounded-2xl border border-zinc-800/95 bg-gradient-to-b from-[#16161B] via-[#101014] to-[#09090B]
        shadow-[0_26px_65px_rgba(0,0,0,0.8),0_0_30px_rgba(132,204,22,0.08),inset_0_1px_0_rgba(255,255,255,0.07)]
        transition-all duration-300 ease-brand hover:-translate-y-1 hover:border-[#84CC16]/50"
    >
      <CardGlowLayers />

      {/* Top Electric Lime Light Beam */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#65A30D] via-[#A3E635] to-[#84CC16]" />

      {/* Console Window Bar */}
      <div className="relative z-10 flex items-center justify-between px-md py-2.5 border-b border-zinc-800/90 bg-[#0C0C0F]/95">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#84CC16] shadow-[0_0_8px_#84CC16]" />
          <span className="ml-2 font-mono text-xs text-zinc-300">
            {entry.label}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#84CC16]/35 bg-[#84CC16]/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#A3E635]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] animate-pulse" />
          Active
        </span>
      </div>

      {/* Interactive Mockup Canvas */}
      <div className="relative z-10 p-md sm:p-lg bg-[radial-gradient(circle_at_50%_30%,rgba(132,204,22,0.06),transparent_70%)]">
        <Visual />
      </div>
    </div>
  );
}