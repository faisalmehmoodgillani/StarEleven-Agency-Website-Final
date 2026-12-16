import Link from "next/link";
import AeoFaqSection from "@/components/seo/AeoFaqSection";

export const metadata = {
  title: "AI Automation Agency for US Businesses — Custom Agents & SaaS",
  description:
    "StarEleven AI helps US startups, agencies, and SMBs cut manual ops by 60%+ with custom AI agents, LangGraph workflows, RAG knowledge bases, and SOC2-grade multi-tenant AI SaaS.",
  alternates: {
    canonical: "https://www.starelevenai.com/ai-automation-agency-usa",
  },
};

const USA_FAQS = [
  {
    question: "How does StarEleven AI work with US-based companies across time zones?",
    answer:
      "StarEleven AI maintains dedicated US Eastern and Pacific overlap hours for discovery calls, sprint reviews, and live Slack/WhatsApp support. All contracts, invoicing, and discovery calls are structured seamlessly for US SMBs, agencies, and SaaS teams.",
  },
  {
    question: "What ROI can a US B2B company expect from custom AI workflow automation?",
    answer:
      "Most US service businesses and e-commerce teams save 15 to 30+ hours per week per department by automating inbound lead qualification, CRM enrichment, appointment scheduling, and Tier-1 customer support—typically launching their first production workflow in under 2 weeks.",
  },
  {
    question: "How is sensitive US customer data protected in your RAG and AI agent systems?",
    answer:
      "We enforce strict tenant isolation using PostgreSQL Row-Level Security (RLS), Fernet AES-256 encryption for API keys, private vector knowledge bases, and Human-in-the-Loop approval checkpoints so no external email or CRM mutation occurs without explicit verification.",
  },
];

export default function UsaAgencyPage() {
  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <section className="border-b border-zinc-800/80 px-4 pt-28 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <span className="inline-block rounded-full border border-[#84CC16]/40 bg-[#84CC16]/10 px-4 py-1 text-xs font-semibold tracking-wider text-[#A3E635]">
            UNITED STATES • B2B AI ENGINEERING PARTNER
          </span>
          <h1 className="mt-6 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Custom AI Automation Agency for{" "}
            <span className="text-[#84CC16]">US Growing Businesses</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            <strong>StarEleven AI</strong> builds custom LangGraph AI agents,
            n8n workflow automations, private RAG knowledge bases, and
            multi-tenant AI software for US agencies, real estate firms,
            clinics, and e-commerce brands—delivering senior AI engineering
            without bloated US agency overhead.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="https://calendar.app.google/c5e85fsVZz2Erq1e7"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#84CC16] px-7 py-3.5 text-sm font-bold text-[#09090B] hover:bg-[#A3E635]"
            >
              Book a US Strategy Call
            </a>
            <Link
              href="/product"
              className="rounded-xl border border-zinc-700 bg-zinc-900/70 px-7 py-3.5 text-sm font-semibold text-white hover:border-[#84CC16]"
            >
              Explore StarEleven AI SaaS ($0 BYOK)
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="font-heading text-xl font-bold text-white">
              24/7 Speed-to-Lead Agents
            </h2>
            <p className="mt-3 text-sm text-zinc-300">
              Respond to US web, SMS, and WhatsApp leads in under 5 seconds,
              qualify buyer budgets, and book directly onto Google Calendar or
              HubSpot/GoHighLevel.
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="font-heading text-xl font-bold text-white">
              Private Enterprise RAG Systems
            </h2>
            <p className="mt-3 text-sm text-zinc-300">
              Turn your SOPs, legal templates, product catalogs, and onboarding
              docs into an internal AI assistant with source-cited answers.
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="font-heading text-xl font-bold text-white">
              Dedicated US Time-Zone Overlap
            </h2>
            <p className="mt-3 text-sm text-zinc-300">
              Direct access to AI architects during EST/PST business hours,
              transparent milestone delivery, and full source-code ownership.
            </p>
          </div>
        </div>
      </section>

      <AeoFaqSection
        badge="US MARKET FAQ"
        title="Working With StarEleven AI From the United States"
        faqs={USA_FAQS}
      />
    </main>
  );
}