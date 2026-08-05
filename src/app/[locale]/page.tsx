import Companies from "@/src/components/Companies";
import Footer from "@/src/components/Footer";
import Header from "@/src/components/Header";
import Hero from "@/src/components/Hero";
import Network from "@/src/components/Network";
import Services from "@/src/components/Services";
import Stats from "@/src/components/Stats";

export default function HomePage() {
  return (
    <main className="pb-6">
      <Header />
      <Hero />
      <Companies />
      <section className="section-shell mt-0 grid gap-0 border border-white/15 border-t-0 lg:grid-cols-[0.42fr_0.58fr]">
        <Services />
        <Network />
      </section>
      <Stats />
      <Footer />
    </main>
  );
}
