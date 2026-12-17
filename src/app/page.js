import dynamic from "next/dynamic";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";

// Below-the-fold sections lazy-loaded to reduce initial JS execution & TBT
const ServicesOverview = dynamic(
  () => import("@/components/sections/ServicesOverview")
);
const ProductSpotlight = dynamic(
  () => import("@/components/sections/ProductSpotlight")
);
const HowItWorks = dynamic(() => import("@/components/sections/HowItWorks"));
const WhyChooseUs = dynamic(() => import("@/components/sections/WhyChooseUs"));
const Testimonials = dynamic(
  () => import("@/components/sections/Testimonials")
);
const FAQ = dynamic(() => import("@/components/sections/FAQ"));
const FinalCTA = dynamic(() => import("@/components/sections/FinalCTA"));
const Footer = dynamic(() => import("@/components/layout/Footer"));

export const metadata = {
  title: "StarEleven | AI Automation Agency & AI Workforce OS",
  description:
    "StarEleven builds custom AI agents, n8n workflow automation, 24/7 WhatsApp chatbots, and RAG systems for businesses in the USA, Pakistan & worldwide.",
  keywords: [
    "AI Automation Agency",
    "AI Automation Agency USA",
    "AI Automation Agency Pakistan",
    "Custom AI Agents",
    "AI Agent SaaS Platform",
    "Multi-Tenant AI Workforce OS",
    "n8n Workflow Automation",
    "LangGraph Multi-Agent Systems",
    "WhatsApp AI Chatbot",
    "RAG Knowledge Base Development",
    "StarEleven AI",
  ],
  alternates: {
    canonical: "https://starelevenai.com",
  },
  openGraph: {
    title: "StarEleven | AI Automation Agency & AI Workforce OS",
    description:
      "Deploy custom AI agents, 24/7 WhatsApp & web chatbots, RAG knowledge bases, and isolated AI workspaces to scale operations without adding headcount.",
    url: "https://starelevenai.com",
    siteName: "StarEleven",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StarEleven | AI Automation Agency & AI Workforce OS",
    description:
      "Custom AI agents, n8n workflow automation, RAG systems, and multi-tenant AI workspaces for businesses in the USA, Pakistan & worldwide.",
  },
};

export default function Home() {
  return (
    <>
      <Header />

      <main className="relative min-h-screen bg-[#09090B] text-zinc-100 pt-16 md:pt-20 overflow-x-clip selection:bg-[#84CC16]/30 selection:text-[#A3E635]">
        {/* Ambient top Cyber-Obsidian radial depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_75%_50%_at_50%_-10%,rgba(132,204,22,0.12),transparent_70%)]"
        />

        <Hero />
        <TrustBar />
        <ServicesOverview />
        <ProductSpotlight />
        <HowItWorks />
        <WhyChooseUs />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}