import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AboutStory from "@/components/sections/AboutStory";
import ValuesGrid from "@/components/sections/ValuesGrid";
import AboutFounder from "@/components/sections/AboutFounder";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata = {
  title: "About StarEleven | AI Automation Agency for Growing Businesses",
  description:
    "StarEleven is an AI automation agency helping growing businesses save time with custom AI agents, WhatsApp chatbots, workflow automation, and RAG-based AI knowledge bases.",
  alternates: {
    canonical: "https://starelevenai.com/about",
  },
  openGraph: {
    title: "About StarEleven | AI Automation Agency",
    description:
      "Learn how StarEleven helps businesses automate operations with custom AI agents, workflow automation, and knowledge systems.",
    url: "https://starelevenai.com/about",
    siteName: "StarEleven",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />

      <main className="bg-[#09090B] text-white pt-16 md:pt-20">
        <section className="relative overflow-hidden py-2xl bg-[#09090B] border-b border-zinc-800/80">
          <div className="absolute inset-0 bg-dot-grid" />
          <div className="animate-hero-glow absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(132,204,22,0.12),transparent_60%)]" />

          <div className="relative z-10 max-w-container mx-auto px-sm md:px-md">
            <span className="block text-[#A3E635] text-xs font-heading font-bold uppercase tracking-widest mb-xs">
              About StarEleven
            </span>
            <h1 className="font-heading font-extrabold uppercase text-4xl sm:text-5xl text-white max-w-3xl mb-md leading-[1.1]">
              We Automate So You Can{" "}
              <span className="text-[#84CC16]">Focus On What Matters</span>
            </h1>
            <p className="text-zinc-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              StarEleven is a focused AI automation agency building reliable
              agents, workflows, and knowledge systems around real operational
              needs rather than generic templates.
            </p>
          </div>
        </section>

        <AboutStory />
        <ValuesGrid />
        <AboutFounder />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}