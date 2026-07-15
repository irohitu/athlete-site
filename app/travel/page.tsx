const trips = [
  {
    place: "Nice, France",
    year: "2025",
    tag: "Race Trip",
    note: "Ironman World Championship — trained the coastal climbs for a month before race day.",
  },
  {
    place: "Kona, Hawaii",
    year: "2024",
    tag: "Training Camp",
    note: "Two weeks adjusting to heat and humidity ahead of race season.",
  },
  {
    place: "TBD",
    year: "2023",
    tag: "Race Trip",
    note: "Add your own trip notes and photos here.",
  },
];

export default function TravelPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <span className="bib-number">TRAVEL</span>
      <h1 className="mt-4 font-display text-6xl tracking-wide text-bone md:text-7xl">
        On the Road, On the Course
      </h1>
      <p className="mt-6 max-w-2xl text-stone">
        Most of my travel starts with a race or a training camp. Here&apos;s
        where the miles have taken me.
      </p>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {trips.map((trip, i) => (
          <div key={i} className="border hairline p-8">
            <div className="flex items-center justify-between">
              <span className="bib-number">{trip.year}</span>
              <span className="font-mono text-xs uppercase tracking-widest2 text-stone">
                {trip.tag}
              </span>
            </div>
            <h2 className="mt-4 font-display text-4xl tracking-wide text-bone">
              {trip.place}
            </h2>
            <p className="mt-3 text-sm text-stone">{trip.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
