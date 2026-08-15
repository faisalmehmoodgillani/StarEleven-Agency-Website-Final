import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Page Not Found | StarEleven",
  description: "This page doesn't exist. Head back to StarEleven's homepage.",
};

export default function NotFound() {
  return (
    <>
      <Header />

      <main className="pt-16 md:pt-20">
        <section className="relative overflow-hidden py-3xl bg-bg-primary min-h-[70vh] flex items-center">
          <div className="absolute inset-0 bg-dot-grid" />
          <div className="animate-hero-glow absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(132,204,22,0.1),transparent_60%)]" />

          <div className="relative z-10 max-w-container mx-auto px-sm md:px-md text-center">
            <p className="font-heading font-extrabold text-lime text-6xl md:text-8xl leading-none mb-md">
              404
            </p>
            <h1 className="font-heading font-extrabold uppercase text-3xl md:text-4xl text-text-primary mb-sm">
              Looks Like This Page Got{" "}
              <span className="text-lime">Automated Away</span>
            </h1>
            <p className="text-text-secondary text-lg max-w-xl mx-auto mb-lg">
              The page you&apos;re looking for doesn&apos;t exist or may have
              moved. Let&apos;s get you back on track.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-md">
              <Button href="/" variant="primary" size="lg">
                Back to Home
              </Button>
              <Button href="/contact" variant="ghost" size="lg">
                Contact Us
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
