import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import ServicesOverview from "@/components/sections/ServicesOverview";
import ProductSpotlight from "@/components/sections/ProductSpotlight";
// import RegionalHubs from "@/components/sections/RegionalHubs";
import HowItWorks from "@/components/sections/HowItWorks";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata = {
  title:
    "StarEleven | AI Automation Agency & Multi-Tenant AI Workforce OS",
  description:
    "StarEleven builds custom AI agents, n8n and LangGraph workflow automation, 24/7 WhatsApp and web chatbots, RAG knowledge bases, and isolated multi-tenant AI workspaces for growing businesses worldwide.",
  keywords: [
    "AI Automation Agency",
    "Custom AI Agents",
    "Workflow Automation",
    "n8n Automation Agency",
    "LangGraph Multi-Agent Systems",
    "RAG Knowledge Base Development",
    "WhatsApp AI Chatbot",
    "Multi-Tenant AI SaaS",
    "StarEleven AI",
  ],
  alternates: {
    canonical: "https://starelevenai.com",
  },
  openGraph: {
    title: "StarEleven — Custom AI Agents, Workflow Automation & AI Workforce OS",
    description:
      "Deploy production-grade AI agents, 24/7 WhatsApp & web automation, and AES-256 isolated AI workspaces to scale operations without adding headcount.",
    url: "https://starelevenai.com",
    siteName: "StarEleven",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StarEleven | AI Automation Agency & AI Workforce OS",
    description:
      "Custom AI agents, workflow automation, RAG systems, and multi-tenant AI workspaces engineered around how your business runs.",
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
        {/* <RegionalHubs /> */}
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