import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactForm from "@/components/sections/ContactForm";
import ContactInfo from "@/components/sections/ContactInfo";

export const metadata = {
  title: "Contact Us | StarEleven — AI Automation Agency",
  description:
    "Book a free automation consultation with StarEleven. Tell us about your business and see how custom AI agents and workflows can save operational time.",
  alternates: {
    canonical: "https://starelevenai.com/contact",
  },
  openGraph: {
    title: "Contact Us | StarEleven — AI Automation Agency",
    description:
      "Connect with StarEleven to plan custom AI agents, workflow automation, chatbots, or RAG systems.",
    url: "https://starelevenai.com/contact",
    siteName: "StarEleven",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />

      <main className="bg-[#09090B] text-white pt-16 md:pt-20">
        <section className="relative overflow-hidden py-xl bg-[#09090B] border-b border-zinc-800/80">
          <div className="absolute inset-0 bg-dot-grid opacity-30" />

          <div className="relative z-10 max-w-container mx-auto px-sm md:px-md">
            <span className="block text-[#A3E635] text-xs font-heading font-bold uppercase tracking-widest mb-xs">
              Get In Touch
            </span>
            <h1 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl md:text-5xl text-white mb-sm leading-[1.1]">
              Let&apos;s Build Your <span className="text-[#84CC16]">Automation</span>
            </h1>
            <p className="text-zinc-300 max-w-2xl leading-relaxed">
              Share your workflows, bottlenecks, and goals so we can map out a
              practical AI agent or automation solution for your team.
            </p>
          </div>
        </section>

        <section
          className="relative overflow-hidden py-2xl bg-[#09090B]"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 80% 10%, rgba(132,204,22,0.08) 0%, transparent 60%), #09090B",
          }}
        >
          <div className="relative z-10 max-w-container mx-auto px-sm md:px-md">
            <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-lg">
              <ContactForm />
              <ContactInfo />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}