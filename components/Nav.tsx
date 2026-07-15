"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/journey", label: "Athlete Journey" },
  { href: "/travel", label: "Travel" },
  { href: "/photography", label: "Photography" },
  { href: "/about", label: "About / Coaching" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b hairline bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-2xl tracking-wide text-bone">
          ROHIT<span className="text-bib">.</span>
        </Link>

        <nav className="hidden gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-body text-sm uppercase tracking-widest2 text-stone transition-colors hover:text-bib"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          className="text-bone md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="bib-number">{open ? "CLOSE" : "MENU"}</span>
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t hairline px-6 py-4 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-3 font-body text-sm uppercase tracking-widest2 text-stone hover:text-bib"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
