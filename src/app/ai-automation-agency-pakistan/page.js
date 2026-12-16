import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AeoFaqSection from "@/components/seo/AeoFaqSection";

export const metadata = {
  title: "AI Automation Agency in Pakistan — WhatsApp Bots & AI Agents | StarEleven",
  description:
    "StarEleven AI helps businesses in Lahore, Karachi, Islamabad & Multan automate WhatsApp sales, customer support, and CRM workflows with custom AI agents and RAG chatbots.",
  alternates: {
    canonical: "https://starelevenai.com/ai-automation-agency-pakistan",
  },
  openGraph: {
    title: "AI Automation Agency in Pakistan — StarEleven",
    description:
      "Automate WhatsApp sales, lead follow-ups, and workflows across Pakistan with custom AI agents and StarEleven AI Workforce OS.",
    url: "https://starelevenai.com/ai-automation-agency-pakistan",
    siteName: "StarEleven",
    type: "website",
  },
};

const PAKISTAN_FAQS = [
  {
    question: "Which cities in Pakistan does StarEleven AI serve?",
    answer:
      "Headquartered in Multan, Punjab, StarEleven AI serves businesses across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Sialkot, and nationwide—offering remote deployment and dedicated onboarding in English and Urdu.",
  },
  {
    question: "Can StarEleven build WhatsApp AI chatbots in English and Roman Urdu?",
    answer:
      "Yes. Our WhatsApp Business AI chatbots understand English, Urdu, and Roman Urdu—answering customer product queries 24/7, sharing catalogs, booking appointments, and logging orders automatically.",
  },
  {
    question: "How can Pakistani agencies and software houses use the StarEleven AI SaaS platform?",
    answer:
      "Pakistani agencies and teams can use StarEleven AI Workforce OS on our BYOK Free ($0/mo) or Managed plans to manage isolated workspaces with full model choice and zero markup on their own API keys.",
  },
];

export default function PakistanAgencyPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://starelevenai.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "AI Automation Agency Pakistan",
        item: "https://starelevenai.com/ai-automation-agency-pakistan",
      },
    ],
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#09090B] text-white pt-16 md:pt-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />

        <section className="border-b border-zinc-800/80 px-4 py-20 sm:px-6 lg:px-8">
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
                className="rounded-xl bg-[#84CC16] px-7 py-3.5 text-sm font-bold text-[#09090B] hover:bg-[#A3E635] transition-colors"
              >
                Chat on WhatsApp (+92-343-4379809)
              </a>
              <a
                href="https://calendar.app.google/c5e85fsVZz2Erq1e7"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-zinc-700 bg-[#121215] px-7 py-3.5 text-sm font-semibold text-white hover:border-[#84CC16] transition-colors"
              >
                Book a Free Consultation
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-zinc-800 bg-gradient-to-b from-[#121215] to-[#09090B] p-6 hover:border-[#84CC16]/50 transition-all">
              <h2 className="font-heading text-xl font-bold text-white">
                24/7 WhatsApp Sales &amp; Support Bots
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Convert Instagram and Facebook ad inquiries on WhatsApp instantly
                in English &amp; Urdu—even after business hours.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-gradient-to-b from-[#121215] to-[#09090B] p-6 hover:border-[#84CC16]/50 transition-all">
              <h2 className="font-heading text-xl font-bold text-white">
                Order &amp; CRM Workflow Automation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Automate order confirmations, tracking updates, sheet reporting,
                and sales team follow-ups via n8n and custom agents.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-gradient-to-b from-[#121215] to-[#09090B] p-6 hover:border-[#84CC16]/50 transition-all">
              <h2 className="font-heading text-xl font-bold text-white">
                Export-Ready AI SaaS for Agencies
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Run international client operations using{" "}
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
      <Footer />
    </>
  );
}