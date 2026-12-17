
"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { interpolate } from "@/i18n";

const packageCatalog = [
  {
    id: 1,
    price: 2124,
    category: "safari" as const,
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 2,
    price: 2932,
    category: "safari" as const,
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    price: 2288,
    category: "safari" as const,
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 4,
    price: 1565,
    category: "safari" as const,
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 5,
    price: 1771,
    category: "adventure" as const,
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 6,
    price: 505,
    category: "beach" as const,
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 7,
    price: 3089,
    category: "safari" as const,
    image:
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 8,
    price: 499,
    category: "beach" as const,
    image:
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1000&q=85",
  },
];

export default function PackagesSection() {
  const { t, formatPrice } = useLanguage();
  const copy = t.catalog;
  const packages = packageCatalog.map((item, index) => {
    const n = index + 1;
    const key = `p${n}` as "p1" | "p2" | "p3" | "p4" | "p5" | "p6" | "p7" | "p8";
    return {
      ...item,
      days: copy[`${key}d`],
      title: copy[`${key}t`],
      description: copy[`${key}b`],
      categoryLabel: copy[item.category],
    };
  });
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selectedPackage = packages.find((item) => item.id === selectedId) ?? null;

  const [showAll, setShowAll] = useState(false);

  const visiblePackages = showAll ? packages : packages.slice(0, 8);

  const enquire = (title: string) => {
    const subject = encodeURIComponent(`Package Enquiry: ${title}`);
    window.location.href = `mailto:info@impelisa.com?subject=${subject}`;
  };

  return (
    <section className="packages-section" id="packages">
      <div className="packages-heading">
        <div>
          <span className="packages-subtitle">{copy.eyebrow}</span>
          <h2>{copy.title}</h2>
          <p>{copy.body}</p>
        </div>
      </div>

      <div className="packages-grid">
        {visiblePackages.map((item) => (
          <article className="package-card" key={item.id}>
            <div className="package-image-wrapper">
              <img
                src={item.image}
                alt={item.title}
                className="package-image"
              />

              <span className="package-price">
                {interpolate(t.destPage.priceTag, { price: formatPrice(item.price) })}
              </span>

              <span className="package-category">
                {item.categoryLabel}
              </span>
            </div>

            <div className="package-content">
              <span className="package-days">{item.days}</span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="package-buttons">
                <button
                  className="package-enquire"
                  onClick={() => enquire(item.title)}
                >
                  {copy.enquire}
                </button>

                <button
                  className="package-read"
                  onClick={() => setSelectedId(item.id)}
                >
                  {copy.readMore}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="packages-bottom">
        <button
          className="show-packages"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? copy.showFewer : copy.showAll}
          <span>→</span>
        </button>

        <p>
          {copy.note}
        </p>
      </div>

      {selectedPackage && (
        <div
          className="package-modal-overlay"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="package-modal"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="package-modal-close"
              onClick={() => setSelectedId(null)}
              aria-label={t.planner.close}
            >
              ×
            </button>

            <img
              src={selectedPackage.image}
              alt={selectedPackage.title}
            />

            <div className="package-modal-content">
              <span className="packages-subtitle">
                {selectedPackage.days} · {selectedPackage.categoryLabel}
              </span>

              <h2>{selectedPackage.title}</h2>

              <p className="package-modal-price">
                {interpolate(t.destPage.priceTag, {
                  price: formatPrice(selectedPackage.price),
                })}
              </p>

              <p>{selectedPackage.description}</p>

              <p>{copy.contact}</p>

              <button
                className="package-enquire"
                onClick={() => enquire(selectedPackage.title)}
              >
                {copy.enquireTrip}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
