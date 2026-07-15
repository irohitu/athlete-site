export default function Hero() {
  return (
    <section className="border-b hairline px-6 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <span className="bib-number">EST. 2019</span>
        <h1 className="mt-6 font-display text-6xl leading-[0.95] tracking-wide text-bone md:text-8xl">
          ZERO MILES
          <br />
          TO <span className="text-bib">ULTRAMAN.</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg text-stone">
          No sports background. No shortcut. Just six years of training, racing,
          and chasing start lines across the world — captured mile by mile,
          frame by frame.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="/journey"
            className="bg-bib px-6 py-3 font-body text-sm uppercase tracking-widest2 text-ink transition-opacity hover:opacity-90"
          >
            See the Journey
          </a>
          <a
            href="/about"
            className="border hairline px-6 py-3 font-body text-sm uppercase tracking-widest2 text-bone transition-colors hover:border-bib hover:text-bib"
          >
            Work With Me
          </a>
        </div>
      </div>
    </section>
  );
}
