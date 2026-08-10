import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductPreviewMockup from "@/components/sections/ProductPreviewMockup";
import ProductWaitlistForm from "@/components/sections/ProductWaitlistForm";
import ProductFeatures from "@/components/sections/ProductFeatures";

export const metadata = {
  title: "StarEleven Hub — Coming Soon | StarEleven",
  description:
    "StarEleven Hub is our upcoming platform for managing every AI agent, chatbot, and automation you run with StarEleven from one dashboard. Join the waitlist for early access.",
};

export default function ProductPage() {
  return (
    <>
      <Header />

      <main className="pt-16 md:pt-20">
        {/* Hero — badge + heading + preview mockup + waitlist form */}
        <section className="relative overflow-hidden py-2xl bg-bg-primary">
          <div className="absolute inset-0 bg-dot-grid" />
          <div className="animate-hero-glow absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(132,204,22,0.12),transparent_60%)]" />

          <div className="relative z-10 max-w-container mx-auto px-sm md:px-md">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl lg:gap-2xl items-center">
              <div>
                <span className="inline-flex items-center gap-xs border border-lime rounded-full px-sm py-1 mb-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse-dot" />
                  <span className="text-lime text-xs font-heading font-bold uppercase tracking-widest">
                    Coming Soon
                  </span>
                </span>

                <h1 className="font-heading font-extrabold uppercase text-4xl md:text-5xl text-text-primary mb-md leading-[1.1]">
                  Run Every Automation From{" "}
                  <span className="text-lime">One Dashboard</span>
                </h1>
                <p className="text-text-secondary text-lg max-w-xl mb-lg">
                  StarEleven Hub is our upcoming platform for managing every AI
                  agent, chatbot, and workflow you run with us — in one place,
                  in real time.
                </p>

                <ProductWaitlistForm />
              </div>

              <div>
                <ProductPreviewMockup />
              </div>
            </div>
          </div>
        </section>

        <ProductFeatures />
      </main>

      <Footer />
    </>
  );
}