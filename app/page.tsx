import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EventInfo from "@/components/EventInfo";
import PurchaseFlow from "@/components/PurchaseFlow";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import { getEventConfig } from "@/lib/eventConfig";

// Always read the latest config saved from the admin panel, never a cached copy.
export const dynamic = "force-dynamic";

export default function Home() {
  const { date, location, price } = getEventConfig();

  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <EventInfo date={date} location={location} price={price} />
      <PurchaseFlow price={price} />
      <FAQ location={location} price={price} />
      <Footer date={date} />
      <MobileCTA price={price} />
      {/* Spacer so the fixed mobile CTA never covers the footer content */}
      <div className="sm:hidden h-20" />
    </main>
  );
}
