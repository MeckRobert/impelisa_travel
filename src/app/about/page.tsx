"use client";

import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { interpolate } from "@/i18n";

export default function AboutPage() {
  const { t } = useLanguage();
  const a = t.aboutPage;

  const values = [
    { title: a.v1t, subtitle: a.v1s, desc: a.v1d },
    { title: a.v2t, subtitle: a.v2s, desc: a.v2d },
    { title: a.v3t, subtitle: a.v3s, desc: a.v3d },
  ];

  const team = [
    { name: "James Mwangi", role: a.r1, exp: "20+", bio: a.b1 },
    { name: "Amina Hassan", role: a.r2, exp: "12+", bio: a.b2 },
    { name: "David Osei", role: a.r3, exp: "15+", bio: a.b3 },
  ];

  const milestones = [
    { year: "2009", event: a.m1 },
    { year: "2012", event: a.m2 },
    { year: "2016", event: a.m3 },
    { year: "2019", event: a.m4 },
    { year: "2022", event: a.m5 },
    { year: "2026", event: a.m6 },
  ];

  return (
    <main>
      <Navbar />
      <PageHero
        label={a.label}
        title={a.title}
        subtitle={a.subtitle}
        imageSrc="/images/about.png"
        imageAlt="Serengeti landscape at sunset"
      />

      <section className="bg-[var(--bg)] py-20">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="section-label mb-3">{a.who}</p>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-5 leading-tight">
                {a.whoTitle}
              </h2>
              <p className="text-white/60 text-sm leading-relaxed mb-5">{a.p1}</p>
              <p className="text-white/60 text-sm leading-relaxed mb-8">{a.p2}</p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {values.map((v) => (
                  <div key={v.title} className="bg-[var(--bg-3)] rounded-xl p-4 border border-white/8 text-center">
                    <div className="text-white font-semibold text-xs leading-snug">{v.title}</div>
                    <div className="text-[var(--gold)] text-[10px] mt-0.5">{v.subtitle}</div>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn-gold text-sm">
                {a.learnMore}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl overflow-hidden h-48">
                <img src="/images/ngorongoro.jpg" alt="Ngorongoro" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-xl overflow-hidden h-48 mt-6">
                <img src="/images/serengeti.jpg" alt="Serengeti" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-xl overflow-hidden h-48">
                <img src="/images/zanzibar.jpg" alt="Zanzibar" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-xl overflow-hidden h-48 mt-6">
                <img src="/images/kilimanjaro.jpg" alt="Kilimanjaro" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="on-media relative overflow-hidden py-16">
        <img
          src="/images/hero-safari.png"
          alt="African sunset"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-black/80 to-[#0D0D0D]" />
        <div className="relative z-10 max-w-[1320px] mx-auto px-6 text-center">
          <blockquote className="text-2xl md:text-3xl font-light italic text-white/85 max-w-3xl mx-auto leading-relaxed">
            &ldquo;{a.quote}&rdquo;
          </blockquote>
          <p className="text-[var(--gold)] font-semibold text-sm mt-4 tracking-wider">
            — Impelisa Travel & Tours Africa
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg)] py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="text-center mb-12">
            <p className="section-label mb-2">{a.why}</p>
            <h2 className="text-3xl font-bold text-white">{a.values}</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-[var(--bg-3)] rounded-2xl p-8 border border-white/8 hover:border-[var(--gold)]/30 transition-colors">
                <h3 className="text-white font-bold text-base text-center mb-1">{v.title}</h3>
                <p className="text-[var(--gold)] text-xs text-center font-semibold mb-3">{v.subtitle}</p>
                <p className="text-white/55 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-2)] py-16 border-t border-white/8">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="text-center mb-12">
            <p className="section-label mb-2">{a.people}</p>
            <h2 className="text-3xl font-bold text-white">{a.team}</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {team.map((member) => (
              <div key={member.name} className="bg-[var(--bg-3)] rounded-2xl p-8 border border-white/8 text-center card-hover">
                <div className="w-20 h-20 rounded-full bg-[var(--gold)]/10 border-2 border-[var(--gold)]/30 mx-auto mb-4" />
                <h3 className="text-white font-bold text-base mb-1">{member.name}</h3>
                <p className="text-[var(--gold)] text-xs font-semibold mb-1">{member.role}</p>
                <p className="text-white/40 text-[11px] mb-3">
                  {interpolate(a.experience, { n: member.exp })}
                </p>
                <p className="text-white/55 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg)] py-16 border-t border-white/8">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="text-center mb-12">
            <p className="section-label mb-2">{a.journey}</p>
            <h2 className="text-3xl font-bold text-white">{a.milestones}</h2>
          </div>
          <div className="max-w-2xl mx-auto space-y-0">
            {milestones.map((m, i) => (
              <div key={m.year} className="flex gap-6 relative">
                {i < milestones.length - 1 && (
                  <div className="absolute left-[27px] top-10 bottom-0 w-0.5 bg-white/10" />
                )}
                <div className="w-14 h-14 rounded-full border-2 border-[var(--gold)]/50 bg-[var(--gold)]/8 flex items-center justify-center shrink-0 z-10">
                  <span className="text-[var(--gold)] font-bold text-[11px]">{m.year}</span>
                </div>
                <div className="pb-8 pt-3 flex-1">
                  <p className="text-white/75 text-sm leading-relaxed">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--gold)] py-14">
        <div className="max-w-[1320px] mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-black mb-3">{a.ready}</h2>
          <p className="text-black/65 text-sm mb-8 max-w-md mx-auto">{a.readyBody}</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-black text-white font-bold px-8 py-3.5 rounded-full hover:bg-[var(--bg-2)] transition-colors"
          >
            {a.plan}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
