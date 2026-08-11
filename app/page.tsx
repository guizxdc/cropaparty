import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EventInfo from "@/components/EventInfo";
import PurchaseFlow from "@/components/PurchaseFlow";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <EventInfo />
      <PurchaseFlow />
      <FAQ />
      <Footer />
      <MobileCTA />
      {/* Spacer so the fixed mobile CTA never covers the footer content */}
      <div className="sm:hidden h-20" />
    </main>
  );
}
