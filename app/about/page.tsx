export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <span className="bib-number">ABOUT</span>
      <h1 className="mt-4 font-display text-6xl tracking-wide text-bone md:text-7xl">
        From Zero to Start Line
      </h1>

      <div className="mt-10 space-y-6 text-lg text-stone">
        <p>
          In 2019 I had no sports background — no swim, bike, or run
          experience to speak of. Since then I&apos;ve worked my way through
          sprint triathlons, Ironman-distance racing, and eventually the
          Ultraman: a 321.6-mile, three-day ultra-endurance event. In 2025 I
          qualified for the Ironman World Championship in Nice, France.
        </p>
        <p>
          This site is where that journey lives — the races, the travel that
          came with them, and the photography that captured it along the way.
        </p>
      </div>

      <div className="mt-16 border hairline p-10">
        <span className="bib-number">COACHING</span>
        <h2 className="mt-4 font-display text-4xl tracking-wide text-bone">
          Work With Me
        </h2>
        <p className="mt-4 text-stone">
          I coach beginners through intermediates — the same way I once
          needed someone to show me the way. If you&apos;re training for your
          first triathlon or your next big one, let&apos;s talk.
        </p>
        <a
          href="mailto:you@example.com"
          className="mt-6 inline-block bg-bib px-6 py-3 text-sm uppercase tracking-widest2 text-ink"
        >
          Get in Touch
        </a>
      </div>
    </div>
  );
}
