import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Header />

      {/* Placeholder spacer so page content isn't hidden behind the fixed
          header. Home page sections (hero, services, etc.) will replace
          this in the next build phase. */}
      <main className="min-h-screen pt-16 md:pt-20">
        <div className="max-w-container mx-auto px-sm md:px-md py-4xl text-center">
          <p className="text-text-secondary">
            Home page sections coming in the next phase — Header and Footer
            preview only.
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
