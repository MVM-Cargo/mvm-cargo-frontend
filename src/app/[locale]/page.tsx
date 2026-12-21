import Companies from "@/src/components/Companies";
import Footer from "@/src/components/Footer";
import Header from "@/src/components/Header";
import Hero from "@/src/components/Hero";
import Network from "@/src/components/Network";

export default function HomePage() {
  return (
    <main className="pb-6">
      <Header />
      <Hero />
      <Companies />
      <section className="section-shell mt-0 border border-slate-200 border-t-0">
        <Network />
      </section>
      <Footer />
    </main>
  );
}
