import Hero from "@/components/Hero";
import RaceCard from "@/components/RaceCard";
import Link from "next/link";

const featuredRaces = [
  {
    year: "2024",
    name: "Ultraman",
    location: "3-day / 321.6 mi",
    result: "Finisher",
    note: "Swim, bike, and run across three days of racing.",
  },
  {
    year: "2025",
    name: "Ironman World Championship",
    location: "Nice, France",
    result: "Qualifier",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="border-b hairline px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <span className="bib-number">01 — JOURNEY</span>
              <h2 className="mt-4 font-display text-4xl tracking-wide text-bone md:text-5xl">
                The Races
              </h2>
            </div>
            <Link
              href="/journey"
              className="text-sm uppercase tracking-widest2 text-stone hover:text-bib"
            >
              Full timeline →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {featuredRaces.map((race, i) => (
              <RaceCard key={i} race={race} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b hairline px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <span className="bib-number">02 — TRAVEL</span>
          <h2 className="mt-4 font-display text-4xl tracking-wide text-bone md:text-5xl">
            Where Racing Has Taken Me
          </h2>
          <p className="mt-4 max-w-xl text-stone">
            Training camps, race trips, and the places discovered in between
            transitions.
          </p>
          <Link
            href="/travel"
            className="mt-6 inline-block text-sm uppercase tracking-widest2 text-bib"
          >
            Explore travel →
          </Link>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <span className="bib-number">03 — PHOTOGRAPHY</span>
          <h2 className="mt-4 font-display text-4xl tracking-wide text-bone md:text-5xl">
            Captured Along the Way
          </h2>
          <p className="mt-4 max-w-xl text-stone">
            Race day, training grounds, and the landscapes that made every mile
            worth it.
          </p>
          <Link
            href="/photography"
            className="mt-6 inline-block text-sm uppercase tracking-widest2 text-bib"
          >
            View gallery →
          </Link>
        </div>
      </section>
    </>
  );
}
