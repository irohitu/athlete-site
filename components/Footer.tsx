export default function Footer() {
  return (
    <footer className="border-t hairline px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <p className="font-display text-xl tracking-wide text-bone">
          ROHIT<span className="text-bib">.</span>
        </p>
        <p className="max-w-md text-sm text-stone">
          From couch to Ultraman. Documenting the miles, the places they took me, and the
          moments in between.
        </p>
        <p className="text-xs uppercase tracking-widest2 text-stone">
          © {new Date().getFullYear()} — Built for the next start line
        </p>
      </div>
    </footer>
  );
}
