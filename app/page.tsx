import Collection from "@/components/Collection";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Subscription from "@/components/Subscription";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* hero */}
      <Hero />
      {/* Collections categories and products */}
      <Collection />
      {/* Subscription */}
      <Subscription />

      {/* Footer */}
      <Footer />
    </div>
  );
}
