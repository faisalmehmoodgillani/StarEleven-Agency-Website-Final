import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactForm from "@/components/sections/ContactForm";
import ContactInfo from "@/components/sections/ContactInfo";

export const metadata = {
  title: "Contact Us | StarEleven — AI Automation Agency",
  description:
    "Book a free automation consultation with StarEleven. Tell us about your business and we'll show you exactly where AI can save you time — no pressure, no sales pitch.",
};

export default function ContactPage() {
  return (
    <>
      <Header />

      <main className="pt-16 md:pt-20">
        {/* Header — smaller than other page headers, subtle dot-grid only
            (no big glow) so attention stays on the form below. */}
        <section className="relative overflow-hidden py-xl bg-bg-primary">
          <div className="absolute inset-0 bg-dot-grid opacity-30" />

          <div className="relative z-10 max-w-container mx-auto px-sm md:px-md">
            <span className="block text-lime text-xs font-heading font-bold uppercase tracking-widest mb-xs">
              Get In Touch
            </span>
            <h1 className="font-heading font-extrabold uppercase text-4xl md:text-5xl text-text-primary mb-sm leading-[1.1]">
              Let&apos;s Build Your Automation
            </h1>
            <p className="text-text-secondary max-w-2xl">
              Tell us about your business and we&apos;ll show you exactly where
              AI can save you time — no pressure, no sales pitch.
            </p>
          </div>
        </section>

        {/* Form + trust sidebar */}
        <section
          className="relative overflow-hidden py-2xl"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 80% 10%, rgba(132,204,22,0.05) 0%, transparent 60%), #0A0A0A",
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
