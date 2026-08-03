import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";

export default function Home() {
  return (
    <>
      <Header />

      <main className="pt-16 md:pt-20">
        <Hero />
        <TrustBar />
      </main>

      <Footer />
    </>
  );
}
