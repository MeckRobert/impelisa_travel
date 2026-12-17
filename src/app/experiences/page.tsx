"use client";

import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const images = [
  "/images/game-drive.png",
  "/images/hot.jpeg",
  "/images/masai.jpeg",
  "/images/marine.jpeg",
  "/images/hikking.jpeg",
  "/images/beach1.jpeg",
];

const difficultyColor = {
  easy: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  moderate: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  hard: "text-orange-400 bg-orange-400/10 border-orange-400/20",
} as const;

export default function ExperiencesPage() {
  const { t } = useLanguage();
  const e = t.expPage;

  const experiences = [
    { title: e.e1t, subtitle: e.e1s, desc: e.e1d, image: images[0], duration: e.d1, difficulty: "easy" as const, tag: e.wildlife },
    { title: e.e2t, subtitle: e.e2s, desc: e.e2d, image: images[1], duration: e.d2, difficulty: "easy" as const, tag: e.adventure },
    { title: e.e3t, subtitle: e.e3s, desc: e.e3d, image: images[2], duration: e.d3, difficulty: "easy" as const, tag: e.culture },
    { title: e.e4t, subtitle: e.e4s, desc: e.e4d, image: images[3], duration: e.d4, difficulty: "moderate" as const, tag: e.marine },
    { title: e.e5t, subtitle: e.e5s, desc: e.e5d, image: images[4], duration: e.d5, difficulty: "hard" as const, tag: e.adventure },
    { title: e.e6t, subtitle: e.e6s, desc: e.e6d, image: images[5], duration: e.d6, difficulty: "easy" as const, tag: e.beach },
  ];

  const difficultyLabel = {
    easy: e.easy,
    moderate: e.moderate,
    hard: e.hard,
  };

  const stats = [
    { value: "12+", label: e.s1 },
    { value: "500+", label: e.s2 },
    { value: "98%", label: e.s3 },
    { value: "15+", label: e.s4 },
  ];

  const steps = [
    { step: "01", title: e.step1, desc: e.step1d },
    { step: "02", title: e.step2, desc: e.step2d },
    { step: "03", title: e.step3, desc: e.step3d },
  ];

  return (
    <main>
      <Navbar />
      <PageHero
        label={e.label}
        title={e.title}
        subtitle={e.subtitle}
        imageSrc="/images/experience.png"
        imageAlt="Hot air balloon over the Serengeti"
      />

      <section className="bg-[var(--gold)] py-5">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-black font-bold text-2xl">{stat.value}</div>
                <div className="text-black/70 text-xs font-medium mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg)] py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="section-label mb-2">{e.curated}</p>
            <h2 className="text-3xl font-bold text-white mb-3">{e.choose}</h2>
            <p className="text-white/55 text-sm leading-relaxed">{e.chooseBody}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {experiences.map((exp) => (
              <div
                key={exp.title}
                className="rounded-xl overflow-hidden border border-white/8 card-hover group bg-[var(--bg-3)]"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                  <div className="absolute top-3 right-3">
                    <span className="text-[10px] font-bold bg-[var(--gold)] text-black px-2.5 py-1 rounded-full uppercase tracking-wide">
                      {exp.tag}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-white font-bold text-base mb-0.5">{exp.title}</h3>
                  <p className="text-[var(--gold)] text-xs font-semibold mb-3">{exp.subtitle}</p>
                  <p className="text-white/55 text-sm leading-relaxed mb-4">{exp.desc}</p>

                  <div className="flex items-center gap-2 mb-5 flex-wrap">
                    <span className="flex items-center gap-1 text-xs text-white/50 bg-white/8 px-2.5 py-1 rounded-full border border-white/10">
                      {exp.duration}
                    </span>
                    <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${difficultyColor[exp.difficulty]}`}>
                      {difficultyLabel[exp.difficulty]}
                    </span>
                  </div>

                  <Link
                    href="/contact"
                    className="w-full flex items-center justify-center gap-2 text-sm font-semibold bg-white/8 hover:bg-[var(--gold)] hover:text-black text-white py-2.5 rounded-lg transition-all duration-200"
                  >
                    {e.book}
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-2)] py-16 border-t border-white/8">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="text-center mb-12">
            <p className="section-label mb-2">{e.process}</p>
            <h2 className="text-3xl font-bold text-white">{e.how}</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.step} className="text-center">
                <div className="w-14 h-14 rounded-full border-2 border-[var(--gold)] flex items-center justify-center mx-auto mb-4">
                  <span className="text-[var(--gold)] font-bold text-sm">{step.step}</span>
                </div>
                <h3 className="text-white font-bold text-base mb-2">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/contact" className="btn-gold">
              {e.start}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
