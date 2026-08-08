import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ServiceDetailSection from "@/components/sections/ServiceDetailSection";
import FinalCTA from "@/components/sections/FinalCTA";
import { services } from "@/data/services";

export const metadata = {
  title: "Our Services | StarEleven — AI Automation Agency",
  description:
    "Explore StarEleven's AI automation services: AI Agents, Workflow Automation, AI Chatbots, and RAG Systems & AI Knowledge Bases — custom-built solutions for real business impact.",
};

export default function ServicesPage() {
  return (
    <>
      <Header />

      <main className="pt-16 md:pt-20">
        {/* Page header — same dot-grid + glow ambient background as Hero */}
        <section className="relative overflow-hidden py-2xl bg-bg-primary">
          <div className="absolute inset-0 bg-dot-grid" />
          <div className="animate-hero-glow absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(132,204,22,0.1),transparent_60%)]" />

          <div className="relative z-10 max-w-container mx-auto px-sm md:px-md">
            <span className="block text-lime text-xs font-heading font-bold uppercase tracking-widest mb-xs">
              Our Services
            </span>
            <h1 className="font-heading font-extrabold uppercase text-5xl text-text-primary max-w-3xl mb-md leading-[1.1]">
              Everything You Need To{" "}
              <span className="text-lime">Automate & Scale</span>
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl">
              From autonomous agents to AI-powered knowledge bases — here&apos;s
              how each StarEleven service fits into your business, in detail.
            </p>
          </div>
        </section>

        {/* One detailed, alternating section per service */}
        {services.map((service, i) => (
          <ServiceDetailSection key={service.id} service={service} index={i} />
        ))}

        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}
