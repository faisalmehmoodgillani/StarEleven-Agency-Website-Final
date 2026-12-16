"use client";

import { useEffect, useState } from "react";
import { Check, Search, FileText, Loader2 } from "lucide-react";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const TASKS = [
  "Research target leads",
  "Draft personalized outreach",
  "Qualify incoming inquiries",
  "Sync CRM pipeline records",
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
    <div className="space-y-sm">
      {TASKS.map((task, i) => {
        const state =
          i < activeIndex ? "done" : i === activeIndex ? "active" : "pending";
        return (
          <div key={task} className="flex items-center gap-sm">
            {state === "done" && (
              <span className="w-5 h-5 shrink-0 rounded-full bg-[#84CC16] flex items-center justify-center transition-all duration-300">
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
              className={`text-sm transition-colors duration-300 ${
                state === "done"
                  ? "text-zinc-500 line-through"
                  : state === "active"
                  ? "text-white font-medium"
                  : "text-zinc-400 opacity-70"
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
    <svg viewBox="0 0 320 100" className="w-full h-auto">
      <path d="M30,50 L120,50" stroke="#27272A" strokeWidth="2" fill="none" />
      <path d="M120,50 L210,50" stroke="#27272A" strokeWidth="2" fill="none" />
      <path d="M210,50 L300,50" stroke="#27272A" strokeWidth="2" fill="none" />

      <circle cx="30" cy="50" className="node-cycle node-cycle-1" />
      <text x="30" y="75" textAnchor="middle" fontSize="10" fill="#A1A1AA">
        Trigger
      </text>

      <circle cx="120" cy="50" className="node-cycle node-cycle-2" />
      <text x="120" y="75" textAnchor="middle" fontSize="10" fill="#A3E635">
        Workflow
      </text>

      <circle cx="210" cy="50" className="node-cycle node-cycle-3" />
      <text x="210" y="75" textAnchor="middle" fontSize="10" fill="#A1A1AA">
        Notify
      </text>

      <circle cx="300" cy="50" className="node-cycle node-cycle-4" />
      <text x="300" y="75" textAnchor="middle" fontSize="10" fill="#A1A1AA">
        Update CRM
      </text>
    </svg>
  );
}

function ChatBubbleMockup() {
  const [step, setStep] = useState(0);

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
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg rounded-bl-none px-sm py-xs text-sm text-zinc-200 max-w-[80%]">
          Hi! Can I check availability and book a slot?
        </div>
      </div>
      {step >= 1 && (
        <div className="flex justify-end">
          {step === 1 ? (
            <div className="bg-[#84CC16]/15 border border-[#84CC16]/35 rounded-lg rounded-br-none px-sm py-xs inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] animate-bounce [animation-delay:0ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] animate-bounce [animation-delay:150ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] animate-bounce [animation-delay:300ms]" />
            </div>
          ) : (
            <div className="animate-fade-up-1 bg-[#84CC16]/15 border border-[#84CC16]/40 rounded-lg rounded-br-none px-sm py-xs text-sm text-[#A3E635] max-w-[80%]">
              Yes! Open slots are available today—shall I reserve one for you?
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
      <div className="flex items-center gap-sm bg-zinc-900 border border-zinc-800 rounded-md px-sm py-xs mb-sm">
        <Search className="w-4 h-4 text-[#84CC16] shrink-0" />
        <span className="text-sm text-zinc-300">
          What is our onboarding SOP?
        </span>
      </div>

      {stage === "thinking" ? (
        <div className="flex items-center gap-sm bg-zinc-900/80 rounded-md p-sm mb-xs">
          <Loader2 className="w-4 h-4 text-[#84CC16] animate-spin" />
          <span className="text-sm text-zinc-400">
            Searching knowledge base&hellip;
          </span>
        </div>
      ) : (
        <div className="animate-fade-up-1 bg-[#84CC16]/10 border border-[#84CC16]/30 rounded-md p-sm mb-xs">
          <p className="text-xs text-[#A3E635] font-semibold mb-1">
            Grounded Answer
          </p>
          <p className="text-sm text-zinc-200 leading-relaxed">
            Kickoff intake runs first, followed by workflow mapping and QA
            verification before launch.
          </p>
        </div>
      )}

      <div className="flex items-center gap-xs text-xs text-zinc-400">
        <FileText className="w-3 h-3 text-[#84CC16]" />
        Source: onboarding-sop.pdf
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
      className="group relative overflow-hidden h-full flex items-center bg-gradient-to-b from-[#121215] to-[#09090B]
        border border-zinc-800 rounded-xl p-lg transition-all duration-300 ease-brand
        hover:-translate-y-1 hover:border-[#84CC16]/50 hover:shadow-[0_22px_50px_rgba(0,0,0,0.65)]"
    >
      <CardGlowLayers />
      <div className="relative z-10 w-full">
        <Visual />
      </div>
    </div>
  );
}