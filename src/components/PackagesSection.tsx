
"use client";

import { useState } from "react";

const packages = [
  {
    id: 1,
    price: "2,124",
    days: "11 Days",
    title: "11 Days Safari & Zanzibar",
    description: "Best of both worlds: wildlife and tropical beaches.",
    category: "Safari",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 2,
    price: "2,932",
    days: "15 Days",
    title: "15 Days Safari & Zanzibar",
    description: "Travel at your own pace through iconic parks and islands.",
    category: "Safari",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    price: "2,288",
    days: "9 Days",
    title: "9 Days Safari",
    description: "Experience the Great Migration and Mara River crossing.",
    category: "Safari",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 4,
    price: "1,565",
    days: "7 Days",
    title: "7 Days Safari",
    description: "Visit two of Africa's remarkable wildlife destinations.",
    category: "Safari",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 5,
    price: "1,771",
    days: "6–7 Days",
    title: "Climbing Kilimanjaro – Marangu Route",
    description: "Experience an unforgettable climb with local guides.",
    category: "Adventure",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 6,
    price: "505",
    days: "10 Days",
    title: "10 Days Zanzibar",
    description: "Discover turquoise waters, white sands and island culture.",
    category: "Beach",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 7,
    price: "3,089",
    days: "10 Days",
    title: "10 Days Safari in the South",
    description: "Explore the beautiful southern national parks of Tanzania.",
    category: "Safari",
    image:
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 8,
    price: "499",
    days: "5–14 Days",
    title: "Zanzibar Beach Packages",
    description: "Enjoy days of relaxation in a tropical island paradise.",
    category: "Beach",
    image:
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1000&q=85",
  },
];

export default function PackagesSection() {
  const [selectedPackage, setSelectedPackage] = useState<
    (typeof packages)[number] | null
  >(null);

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
          <span className="packages-subtitle">DISCOVER TANZANIA</span>
          <h2>Our Top Beach &amp; Safari Packages</h2>
          <p>
            Explore unforgettable wildlife adventures, beautiful beaches
            and amazing experiences across Tanzania.
          </p>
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
                From ${item.price} USD*
              </span>

              <span className="package-category">
                {item.category}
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
                  Enquire Now
                </button>

                <button
                  className="package-read"
                  onClick={() => setSelectedPackage(item)}
                >
                  Read More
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
          {showAll ? "SHOW FEWER TRIPS" : "SHOW ALL CUSTOMIZABLE TRIPS"}
          <span>→</span>
        </button>

        <p>
          Every journey can be customized to match your interests and budget.
        </p>
      </div>

      {selectedPackage && (
        <div
          className="package-modal-overlay"
          onClick={() => setSelectedPackage(null)}
        >
          <div
            className="package-modal"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="package-modal-close"
              onClick={() => setSelectedPackage(null)}
              aria-label="Close"
            >
              ×
            </button>

            <img
              src={selectedPackage.image}
              alt={selectedPackage.title}
            />

            <div className="package-modal-content">
              <span className="packages-subtitle">
                {selectedPackage.days} · {selectedPackage.category}
              </span>

              <h2>{selectedPackage.title}</h2>

              <p>{selectedPackage.description}</p>

              <p>
                Contact our travel team to customize your itinerary,
                accommodation and activities.
              </p>

              <button
                className="package-enquire"
                onClick={() => enquire(selectedPackage.title)}
              >
                Enquire About This Trip
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
