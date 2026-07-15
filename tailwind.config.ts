import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0B0C",       // near-black background
        panel: "#161615",     // raised surface
        bone: "#F2EFE7",      // primary text / light surface
        stone: "#8A8578",     // secondary / muted text
        bib: "#C1502E",       // burnt orange accent (the "race bib" color)
        bibdark: "#8F3A20",
        line: "#2A2A28",      // hairline dividers
      },
      fontFamily: {
        display: ["var(--font-bebas)", "sans-serif"],
        body: ["var(--font-dmsans)", "sans-serif"],
        mono: ["var(--font-dmmono)", "monospace"],
      },
      letterSpacing: {
        widest2: "0.25em",
      },
    },
  },
  plugins: [],
};

export default config;
