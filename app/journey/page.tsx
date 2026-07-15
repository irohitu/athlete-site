import Timeline from "@/components/Timeline";
import { Race } from "@/components/RaceCard";
import Link from "next/link";

// Replace with your full race history.
const races: Race[] = [
  {
    year: "2019",
    name: "First Sprint Triathlon",
    location: "Local",
    result: "Finisher",
    note: "Zero athletic background — this is where it all started.",
  },
  {
    year: "2020",
    name: "Olympic Distance Triathlon",
    location: "Local",
    result: "Finisher",
  },
  {
    year: "2021",
    name: "70.3 Half Ironman",
    location: "TBD",
    result: "Finisher",
  },
  {
    year: "2022",
    name: "Full Ironman",
    location: "TBD",
    result: "Finisher",
  },
  {
    year: "2023",
    name: "Full Ironman #2",
    location: "TBD",
    result: "Finisher",
  },
  {
    year: "2024",
    name: "Ultraman",
    location: "3-day / 321.6 mi",
    result: "Finisher",
    note: "Swim, bike, and run across three consecutive days.",
  },
  {
    year: "2025",
    name: "Ironman World Championship",
    location: "Nice, France",
    result: "Qualifier",
  },
];

export default function JourneyPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <span className="bib-number">THE JOURNEY</span>
      <h1 className="mt-4 font-display text-6xl tracking-wide text-bone md:text-7xl">
        2019 — NOW
      </h1>
      <p className="mt-6 max-w-2xl text-stone">
        Six years, one race at a time. Every entry below is a checkpoint —
        edit this list with your real results, splits, and stories as you go.
      </p>

      <div className="mt-16">
        <Timeline races={races} />
      </div>

      <div className="mt-8 border hairline p-8 text-center">
        <p className="font-display text-3xl tracking-wide text-bone">
          Want to start your own journey?
        </p>
        <p className="mt-2 text-stone">
          I coach beginners through intermediates chasing their first finish
          line — or their next one.
        </p>
        <Link
          href="/about"
          className="mt-6 inline-block bg-bib px-6 py-3 text-sm uppercase tracking-widest2 text-ink"
        >
          Work With Me
        </Link>
      </div>
    </div>
  );
}
