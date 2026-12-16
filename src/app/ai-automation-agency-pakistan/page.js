import Link from "next/link";
import AeoFaqSection from "@/components/seo/AeoFaqSection";

export const metadata = {
  title: "AI Automation Agency in Pakistan — WhatsApp Bots & AI Agents",
  description:
    "StarEleven AI helps businesses in Lahore, Karachi, Islamabad & Multan automate WhatsApp sales, customer support, and CRM workflows with custom AI agents and RAG chatbots.",
  alternates: {
    canonical: "https://www.starelevenai.com/ai-automation-agency-pakistan",
  },
};

const PAKISTAN_FAQS = [
  {
    question: "Which cities in Pakistan does StarEleven AI serve?",
    answer:
      "Headquartered in Multan, Punjab, StarEleven AI serves businesses across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Sialkot, and nationwide—offering both on-call remote deployment and dedicated WhatsApp/Zoom onboarding in English and Urdu.",
  },
  {
    question: "Can StarEleven build WhatsApp AI chatbots in English and Roman Urdu?",
    answer:
      "Yes. Our WhatsApp Business AI chatbots understand English, Urdu, and Roman Urdu—answering customer product queries 24/7, sharing catalogs, booking clinic or salon appointments, and logging orders automatically.",
  },
  {
    question: "How can Pakistani agencies and software houses use the StarEleven AI SaaS platform?",
    answer:
      "Pakistani digital agencies and IT firms can use StarEleven AI Workforce OS on our BYOK Free ($0/mo) or Agency plan to manage multiple local and international client workspaces with isolated data and zero markup on API keys.",
  },
];

export default function PakistanAgencyPage() {
  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <section className="border-b border-zinc-800/80 px-4 pt-28 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <span className="inline-block rounded-full border border-[#84CC16]/40 bg-[#84CC16]/10 px-4 py-1 text-xs font-semibold tracking-wider text-[#A3E635]">
            PAKISTAN • MULTAN • LAHORE • KARACHI • ISLAMABAD
          </span>
          <h1 className="mt-6 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Leading AI Automation Agency in{" "}
            <span className="text-[#84CC16]">Pakistan</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            <strong>StarEleven AI</strong> helps Pakistani e-commerce brands,
            clinics, real estate developers, educational institutes, and export
            agencies automate WhatsApp customer support, lead follow-ups, and
            internal operations with 24/7 AI agents and custom workflows.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/923434379809"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#84CC16] px-7 py-3.5 text-sm font-bold text-[#09090B] hover:bg-[#A3E635]"
            >
              Chat on WhatsApp (+92-343-4379809)
            </a>
            <a
              href="https://calendar.app.google/c5e85fsVZz2Erq1e7"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-zinc-700 bg-zinc-900/70 px-7 py-3.5 text-sm font-semibold text-white hover:border-[#84CC16]"
            >
              Book a Free Consultation
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="font-heading text-xl font-bold text-white">
              24/7 WhatsApp Sales &amp; Support Bots
            </h2>
            <p className="mt-3 text-sm text-zinc-300">
              Convert Instagram and Facebook ad inquiries on WhatsApp instantly
              in English &amp; Urdu—even after shop closing hours.
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="font-heading text-xl font-bold text-white">
              Order &amp; CRM Workflow Automation
            </h2>
            <p className="mt-3 text-sm text-zinc-300">
              Automate COD order confirmations, courier tracking updates,
              Google Sheets reporting, and sales team follow-ups via n8n.
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="font-heading text-xl font-bold text-white">
              Export-Ready AI SaaS for Agencies
            </h2>
            <p className="mt-3 text-sm text-zinc-300">
              Run international client operations from Pakistan using{" "}
              <Link href="/product" className="text-[#A3E635] underline">
                StarEleven AI Workforce OS
              </Link>{" "}
              with isolated workspaces and BYOK cost control.
            </p>
          </div>
        </div>
      </section>

      <AeoFaqSection
        badge="PAKISTAN LOCAL FAQ"
        title="AI Automation Services Across Pakistan"
        faqs={PAKISTAN_FAQS}
      />
    </main>
  );
}