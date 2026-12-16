import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import ServicesOverview from "@/components/sections/ServicesOverview";
import ProductSpotlight from "@/components/sections/ProductSpotlight";
import RegionalHubs from "@/components/sections/RegionalHubs";
import HowItWorks from "@/components/sections/HowItWorks";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata = {
  title:
    "StarEleven | AI Automation Agency & Multi-Tenant AI Workforce OS (USA & Pakistan)",
  description:
    "StarEleven builds custom AI agents, n8n and LangGraph workflow automation, 24/7 WhatsApp and web chatbots, RAG knowledge bases, and multi-tenant AI SaaS for businesses in the USA, Pakistan, and worldwide.",
  alternates: {
    canonical: "https://starelevenai.com",
  },
  openGraph: {
    title: "StarEleven — Custom AI Agents, Workflow Automation & AI Workforce OS",
    description:
      "Deploy production-grade AI agents, WhatsApp automation, and isolated AI workspaces without adding headcount.",
    url: "https://starelevenai.com",
    siteName: "StarEleven",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      <Header />

      <main className="bg-[#09090B] text-white pt-16 md:pt-20">
        <Hero />
        <TrustBar />
        <ServicesOverview />
        <ProductSpotlight />
        <RegionalHubs />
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