import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AboutStory from "@/components/sections/AboutStory";
import ValuesGrid from "@/components/sections/ValuesGrid";
import AboutFounder from "@/components/sections/AboutFounder";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata = {
  title: "About StarEleven | AI Automation Agency for Growing Businesses",
  description:
    "StarEleven is an AI automation agency helping growing businesses save time with custom AI agents, WhatsApp chatbots, workflow automation, and RAG-based AI knowledge bases — built around your business, not generic templates.",
};

export default function AboutPage() {
  return (
    <>
      <Header />

      <main className="pt-16 md:pt-20">
        {/* Page header — same dot-grid + glow ambient background as Services */}
        <section className="relative overflow-hidden py-2xl bg-bg-primary">
          <div className="absolute inset-0 bg-dot-grid" />
          <div className="animate-hero-glow absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(132,204,22,0.1),transparent_60%)]" />

          <div className="relative z-10 max-w-container mx-auto px-sm md:px-md">
            <span className="block text-lime text-xs font-heading font-bold uppercase tracking-widest mb-xs">
              About StarEleven
            </span>
            <h1 className="font-heading font-extrabold uppercase text-5xl text-text-primary max-w-3xl mb-md leading-[1.1]">
              We Automate So You Can{" "}
              <span className="text-lime">Focus On What Matters</span>
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl">
              We&apos;re a young, focused AI automation agency built for real
              business results — not hype.
            </p>
          </div>
        </section>

        <AboutStory />

        {/* Values / Approach — reuses the same staggered card pattern as
            Services Overview on the Home page */}
        <ValuesGrid />

        <AboutFounder />

        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}