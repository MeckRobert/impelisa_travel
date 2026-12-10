"use client";
import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { useTripPlanner } from "@/context/TripPlannerContext";

const companions = ["couple", "solo", "family", "friends"] as const;
type Companion = (typeof companions)[number];

export default function HeroSection() {
  const { t } = useLanguage();
  const { openModal } = useTripPlanner();
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [withWho, setWithWho] = useState<Companion>("couple");

  const companionLabel: Record<Companion, string> = {
    couple: t.hero.couple,
    solo: t.hero.solo,
    family: t.hero.family,
    friends: t.hero.friends,
  };

  const startCustomizing = () => {
    const total = Math.max(1, adults + children);
    openModal({
      numTravellers: String(total),
      adults,
      children,
      travelWith: withWho,
    });
  };

  return (
    <section className="on-media relative min-h-[calc(100vh-132px)] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.png"
          alt="Wildlife safari in Tanzania"
          fill
          priority
          className="object-cover object-[center_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-black/40" />
      </div>

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 py-16 lg:py-20 grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center">
        <div className="max-w-2xl">
          <div className="w-16 h-px bg-white/80 mb-6" />
          <h1 className="font-playfair text-[2.6rem] sm:text-5xl xl:text-[3.6rem] leading-[1.12] font-normal text-white mb-6">
            {t.hero.headline}
          </h1>
          <p className="text-white/90 text-base lg:text-lg leading-relaxed max-w-xl">
            {t.hero.body}
          </p>
        </div>

        <div className="w-full max-w-[420px] lg:ml-auto rounded-md bg-[#1b1b1b]/88 backdrop-blur-md text-white px-7 py-8 shadow-2xl">
          <h2 className="font-playfair text-[1.65rem] leading-snug mb-6">
            {t.hero.planTitle}
          </h2>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <label className="block">
              <span className="block text-[11px] tracking-[0.14em] font-semibold text-[#E8B84B] mb-2">
                {t.hero.adults}
              </span>
              <input
                type="number"
                min={1}
                max={20}
                value={adults}
                onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
                className="w-full h-11 rounded-sm bg-white text-[#222] px-3 outline-none"
              />
            </label>
            <label className="block">
              <span className="block text-[11px] tracking-[0.14em] font-semibold text-[#E8B84B] mb-2">
                {t.hero.children}
              </span>
              <input
                type="number"
                min={0}
                max={20}
                value={children}
                onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))}
                className="w-full h-11 rounded-sm bg-white text-[#222] px-3 outline-none"
              />
            </label>
          </div>

          <p className="text-[11px] tracking-[0.14em] font-semibold text-[#E8B84B] mb-3">
            {t.hero.travellingWith}
          </p>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {companions.map((key) => {
              const selected = withWho === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setWithWho(key)}
                  className={`h-11 rounded-sm text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                    selected
                      ? "bg-[#2a2a2a] ring-1 ring-white/25"
                      : "bg-[#2f2f2f] hover:bg-[#3a3a3a]"
                  }`}
                >
                  {companionLabel[key]}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={startCustomizing}
            className="w-full h-12 rounded-sm bg-[#E39A2B] hover:bg-[#f0a832] text-white font-bold tracking-[0.12em] text-sm"
          >
            {t.hero.startCustomizing}
          </button>
          <p className="text-center text-[11px] text-white/55 mt-3 leading-relaxed">
            {t.hero.planNote}
          </p>
        </div>
      </div>
    </section>
  );
}
