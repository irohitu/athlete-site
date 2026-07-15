export type Race = {
  year: string;
  name: string;
  location: string;
  result: string;
  note?: string;
};

export default function RaceCard({ race }: { race: Race }) {
  return (
    <div className="group border hairline p-6 transition-colors hover:border-bib">
      <div className="flex items-center justify-between">
        <span className="bib-number">{race.year}</span>
        <span className="font-mono text-xs text-stone">{race.location}</span>
      </div>
      <h3 className="mt-4 font-display text-3xl tracking-wide text-bone group-hover:text-bib">
        {race.name}
      </h3>
      <p className="mt-2 text-sm text-stone">{race.result}</p>
      {race.note && <p className="mt-3 text-sm text-bone/80">{race.note}</p>}
    </div>
  );
}
