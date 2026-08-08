import { Check, Search, FileText } from "lucide-react";

/**
 * Abstract, on-brand mockups for the Services page — no stock imagery.
 * Each one is a lightweight visual metaphor for what the service
 * actually does, built from plain HTML/SVG + Tailwind so it stays
 * fast, on-brand (dark surfaces, lime accents), and easy to tweak.
 */

function AgentTaskListMockup() {
  return (
    <div className="space-y-sm">
      <div className="flex items-center gap-sm">
        <span className="w-5 h-5 shrink-0 rounded-full bg-lime flex items-center justify-center">
          <Check className="w-3 h-3 text-bg-primary" strokeWidth={3} />
        </span>
        <span className="text-sm text-text-muted line-through">Research 50 leads</span>
      </div>
      <div className="flex items-center gap-sm">
        <span className="w-5 h-5 shrink-0 rounded-full bg-lime flex items-center justify-center">
          <Check className="w-3 h-3 text-bg-primary" strokeWidth={3} />
        </span>
        <span className="text-sm text-text-muted line-through">Send outreach emails</span>
      </div>
      <div className="flex items-center gap-sm">
        <span className="w-5 h-5 shrink-0 rounded-full border-2 border-lime animate-pulse" />
        <span className="text-sm text-text-primary font-medium">Qualifying new leads&hellip;</span>
      </div>
      <div className="flex items-center gap-sm opacity-40">
        <span className="w-5 h-5 shrink-0 rounded-full border-2 border-border-subtle" />
        <span className="text-sm text-text-muted">Update CRM records</span>
      </div>
    </div>
  );
}

function WorkflowNodesMockup() {
  return (
    <svg viewBox="0 0 300 140" className="w-full h-auto">
      <path d="M35,100 L150,45" stroke="#27272A" strokeWidth="2" fill="none" />
      <path d="M150,45 L265,100" stroke="#27272A" strokeWidth="2" fill="none" />
      <path d="M150,45 L150,105" stroke="#27272A" strokeWidth="2" fill="none" />

      <circle cx="35" cy="100" r="8" fill="#84CC16" />
      <text x="35" y="124" textAnchor="middle" fontSize="10" fill="#7F7F76">New Order</text>

      <circle cx="150" cy="45" r="8" fill="#84CC16" />
      <text x="150" y="30" textAnchor="middle" fontSize="10" fill="#7F7F76">n8n</text>

      <circle cx="150" cy="105" r="8" fill="#84CC16" opacity="0.6" />
      <text x="150" y="128" textAnchor="middle" fontSize="10" fill="#7F7F76">Slack Alert</text>

      <circle cx="265" cy="100" r="8" fill="#84CC16" opacity="0.6" />
      <text x="265" y="124" textAnchor="middle" fontSize="10" fill="#7F7F76">CRM</text>
    </svg>
  );
}

function ChatBubbleMockup() {
  return (
    <div className="space-y-sm">
      <div className="flex justify-start">
        <div className="bg-white/5 rounded-lg rounded-bl-none px-sm py-xs text-sm text-text-secondary max-w-[80%]">
          Hi! Do you have this in size M?
        </div>
      </div>
      <div className="flex justify-end">
        <div className="bg-lime/15 border border-lime/30 rounded-lg rounded-br-none px-sm py-xs text-sm text-lime max-w-[80%]">
          Yes, size M is in stock! Want me to add it to your cart?
        </div>
      </div>
      <div className="flex justify-start">
        <div className="bg-white/5 rounded-lg rounded-bl-none px-sm py-xs inline-flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-text-muted animate-bounce [animation-delay:0ms]" />
          <span className="w-1.5 h-1.5 rounded-full bg-text-muted animate-bounce [animation-delay:150ms]" />
          <span className="w-1.5 h-1.5 rounded-full bg-text-muted animate-bounce [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  );
}

function DocSearchMockup() {
  return (
    <div>
      <div className="flex items-center gap-sm bg-white/5 border border-border-subtle rounded-md px-sm py-xs mb-sm">
        <Search className="w-4 h-4 text-text-muted shrink-0" />
        <span className="text-sm text-text-muted">What&apos;s our refund policy?</span>
      </div>
      <div className="bg-lime/10 border border-lime/20 rounded-md p-sm mb-xs">
        <p className="text-xs text-lime font-semibold mb-1">AI Answer</p>
        <p className="text-sm text-text-secondary leading-relaxed">
          Refunds are processed within 5-7 business days, per section 4.2 of
          your refund policy.
        </p>
      </div>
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
  return (
    <div className="bg-bg-surface rounded-xl border border-border-subtle p-lg h-full flex items-center">
      <div className="w-full">
        <Visual />
      </div>
    </div>
  );
}
