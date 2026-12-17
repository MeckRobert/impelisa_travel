"use client";

import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import Link from "next/link";
import PackagesSection from "@/components/PackagesSection";
import { useLanguage } from "@/context/LanguageContext";

export default function SafariPackagesPage() {
  const { t } = useLanguage();

  return (
    <main>
      <Navbar />
      <PageHero
        label={t.packPage.label}
        title={t.nav.beachSafaris}
        subtitle={t.packPage.subtitle}
        imageSrc="/images/beach.png"
        imageAlt="Safari jeep in the savannah"
      />

      <PackagesSection />

      <section className="bg-[var(--bg-2)] py-16 border-t border-white/8">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="rounded-2xl bg-[var(--bg-3)] border border-[var(--gold)]/20 p-10 md:p-14 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <p className="section-label mb-3">{t.packPage.bespoke}</p>
              <h2 className="text-3xl font-bold text-white mb-3">{t.packPage.dream}</h2>
              <p className="text-white/55 text-sm leading-relaxed max-w-md">{t.packPage.dreamBody}</p>
            </div>
            <div className="shrink-0 flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-gold">
                {t.packPage.request}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link href="/destinations" className="btn-outline text-sm">
                {t.packPage.browse}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
