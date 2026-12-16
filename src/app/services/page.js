import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ServiceDetailSection from "@/components/sections/ServiceDetailSection";
import FinalCTA from "@/components/sections/FinalCTA";
import { services } from "@/data/services";

export const metadata = {
  title: "Our Services | StarEleven — AI Automation Agency",
  description:
    "Explore StarEleven's AI automation services: AI Agents, Workflow Automation, AI Chatbots, and RAG Systems & AI Knowledge Bases — custom-built solutions for real business impact.",
  alternates: {
    canonical: "https://starelevenai.com/services",
  },
  openGraph: {
    title: "Our Services | StarEleven — AI Automation Agency",
    description:
      "Custom AI agents, n8n workflow automation, WhatsApp/web chatbots, and RAG knowledge systems built for measurable business operations.",
    url: "https://starelevenai.com/services",
    siteName: "StarEleven",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <>
      <Header />

      <main className="bg-[#09090B] text-white pt-16 md:pt-20">
        <section className="relative overflow-hidden py-2xl bg-[#09090B] border-b border-zinc-800/80">
          <div className="absolute inset-0 bg-dot-grid" />
          <div className="animate-hero-glow absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(132,204,22,0.12),transparent_60%)]" />

          <div className="relative z-10 max-w-container mx-auto px-sm md:px-md">
            <span className="block text-[#A3E635] text-xs font-heading font-bold uppercase tracking-widest mb-xs">
              Our Services
            </span>
            <h1 className="font-heading font-extrabold uppercase text-4xl sm:text-5xl text-white max-w-3xl mb-md leading-[1.1]">
              Everything You Need To{" "}
              <span className="text-[#84CC16]">Automate &amp; Scale</span>
            </h1>
            <p className="text-zinc-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              From autonomous AI agents to workflow automation, chatbots, and
              RAG knowledge bases, StarEleven builds practical systems tailored
              to your existing tools and team workflows.
            </p>
          </div>
        </section>

        {services.map((service, i) => (
          <ServiceDetailSection key={service.id} service={service} index={i} />
        ))}

        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}