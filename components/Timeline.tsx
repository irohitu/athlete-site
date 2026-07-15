import RaceCard, { Race } from "./RaceCard";

export default function Timeline({ races }: { races: Race[] }) {
  const byYear = races.reduce<Record<string, Race[]>>((acc, race) => {
    acc[race.year] = acc[race.year] ? [...acc[race.year], race] : [race];
    return acc;
  }, {});

  const years = Object.keys(byYear).sort();

  return (
    <div className="relative border-l hairline pl-8 md:pl-12">
      {years.map((year) => (
        <div key={year} className="relative mb-16">
          <div className="absolute -left-[41px] top-1 h-3 w-3 rounded-full bg-bib md:-left-[57px]" />
          <h2 className="font-display text-5xl tracking-wide text-bone md:text-6xl">
            {year}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {byYear[year].map((race, i) => (
              <RaceCard key={i} race={race} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
