
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import Link from "next/link";
import type { Metadata } from "next";
import PackagesSection from "@/components/PackagesSection";

export const metadata: Metadata = {
  title: "Safari Packages | Impelisa Travel & Tours Africa",
  description:
    "Choose from our expertly crafted safari packages – Classic Safaris, Luxury Safaris, Family Safaris, Photography Safaris, Beach & Safari, and Custom itineraries.",
};




export default function SafariPackagesPage() {
  return (
    <main>
      <Navbar />
      <PageHero 
        className="h-[420px] md:h-[500px]"
        label="Tailor-Made Journeys"
        title="Safari Packages"
        subtitle="Choose from our carefully crafted safari packages or let us create a custom itinerary just for you."
        imageSrc="/images/safari-jeep.jpg"
        imageAlt="Safari jeep in the savannah"
      />

     <PackagesSection />

      {/* Custom Package CTA */}
      <section className="bg-[var(--bg-2)] py-16 border-t border-white/8">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="rounded-2xl bg-[var(--bg-3)] border border-[var(--gold)]/20 p-10 md:p-14 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <p className="section-label mb-3">Bespoke Itineraries</p>
              <h2 className="text-3xl font-bold text-white mb-3">
                Build Your Dream Safari
              </h2>
              <p className="text-white/55 text-sm leading-relaxed max-w-md">
                Can&apos;t find the perfect package? Our expert team will design a fully personalised itinerary around your dates, group size, interests, and budget.
              </p>
            </div>
            <div className="shrink-0 flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-gold">
                Request Custom Package
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link href="/destinations" className="btn-outline text-sm">
                Browse Destinations
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
