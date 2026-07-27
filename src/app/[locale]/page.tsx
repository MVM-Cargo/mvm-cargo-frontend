import Companies from "@/src/components/Companies";
import Footer from "@/src/components/Footer";
import Header from "@/src/components/Header";
import Hero from "@/src/components/Hero";
import Network from "@/src/components/Network";
import Services from "@/src/components/Services";
import Stats from "@/src/components/Stats";

export default function HomePage() {
  return (
    <main className="pb-8">
      <Header />
      <Hero />
      <Companies />
      <Stats />
      <Services />
      <Network />
      <Footer />
    </main>
  );
}