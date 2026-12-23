
"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import TripPlannerButton from "@/components/TripPlannerButton";
import { circuitBySlug, destinationDetailHref } from "@/lib/circuits";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

type Site = {
  id: number;
  name: string;
  country: string;
  description: string | null;
  image_url: string | null;
  circuit: string;
};

export default function CircuitPage() {
  return (
    <Suspense
      fallback={
        <main>
          <Navbar />
          <section className="bg-[var(--bg)] py-24 text-center">
            <p className="text-white">Loading circuit...</p>
          </section>
          <Footer />
        </main>
      }
    >
      <CircuitContent />
    </Suspense>
  );
}

function CircuitContent() {
  const params = useParams<{ slug: string }>();
  const circuit = circuitBySlug(params.slug);

  const [sites, setSites] = useState<Site[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!circuit) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    setLoading(true);
    setError("");

    fetch(`/api/destinations?circuit=${encodeURIComponent(circuit.slug)}`)
      .then(async (res) => {
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Could not load sites");
        }

        if (!cancelled) {
          setSites(data.destinations ?? []);
        }
      })
      .catch((err: Error) => {
        if (!cancelled) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [circuit]);

  if (!circuit) {
    return (
      <main>
        <Navbar />

        <section className="bg-[var(--bg)] py-24 text-center">
          <h1 className="text-3xl font-bold text-white">
            Circuit not found
          </h1>

          <Link
            href="/destinations"
            className="mt-6 inline-block text-[var(--gold)]"
          >
            Back to destinations
          </Link>
        </section>

        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Navbar />

      <PageHero
        label="Destinations"
        title={circuit.name}
        subtitle={circuit.summary}
        imageSrc="/images/hero-safari.png"
        imageAlt={circuit.name}
      />

      <section className="bg-[var(--bg)] py-16">
        <div className="max-w-[1320px] mx-auto px-6">

          <p className="section-label mb-1">Tanzania</p>

          <h2 className="text-2xl font-bold text-white mb-10">
            {loading
              ? "Loading sites…"
              : `${sites.length} ${sites.length === 1 ? "site" : "sites"}`}
          </h2>

          {error && (
            <p className="text-rose-300">{error}</p>
          )}

          {!loading && !error && !sites.length && (
            <p className="text-white/60">
              No sites have been added to {circuit.name} yet.
            </p>
          )}

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {sites.map((site) => {
              const href = destinationDetailHref(site.name);

              return (
                <article
                  key={site.id}
                  className="dest-card rounded-xl overflow-hidden border border-white/8 group"
                >
                  <div className="relative h-52 overflow-hidden">

                    {site.image_url ? (
                      <img
                        src={site.image_url}
                        alt={site.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-white/5" />
                    )}

                    <div className="absolute inset-0 gradient-overlay" />

                    <div className="on-media absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-bold text-lg leading-tight">
                        {site.name}
                      </h3>

                      <p className="text-white/65 text-xs mt-0.5">
                        {site.country}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 bg-[var(--bg-3)]">

                    <p className="text-white/55 text-sm leading-relaxed mb-4">
                      {site.description || `A site on the ${circuit.name}.`}
                    </p>

                    <span className="inline-block text-[10px] font-semibold uppercase tracking-wide text-[var(--gold)] mb-4">
                      {circuit.name}
                    </span>

                    {href ? (
                      <Link
                        href={href}
                        className="w-full flex items-center justify-center gap-2 text-sm font-semibold bg-white/8 hover:bg-[var(--gold)] hover:text-black text-white py-2.5 rounded-lg transition-all duration-200"
                      >
                        Explore this site
                      </Link>
                    ) : (
                      <TripPlannerButton
                        className="w-full flex items-center justify-center gap-2 text-sm font-semibold bg-white/8 hover:bg-[var(--gold)] hover:text-black text-white py-2.5 rounded-lg transition-all duration-200"
                        destination={site.name}
                      >
                        Plan a trip
                      </TripPlannerButton>
                    )}

                  </div>
                </article>
              );
            })}

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
