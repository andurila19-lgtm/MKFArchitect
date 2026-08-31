import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        mkf: {
          blue: {
            DEFAULT: "#2563EB",
            light: "#3B82F6",
            sky: "#0284C7",
            subtle: "#EFF6FF",
            border: "#BFDBFE",
          },
          red: {
            DEFAULT: "#DC2626",
            hover: "#B91C1C",
            coral: "#E11D48",
            subtle: "#FEF2F2",
            border: "#FECACA",
          },
          stone: {
            50: "#FAF9F6",
            100: "#F5F3EE",
            200: "#EAE7E0",
            300: "#D6D1C7",
            400: "#A8A296",
            500: "#78716C",
            600: "#57534E",
            700: "#44403C",
            800: "#292524",
            900: "#1C1917",
            950: "#0C0A09",
          },
        },
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          "-apple-system",
          "BlinkMacSystemFont",
          '"Inter"',
          "sans-serif",
        ],
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        editorial: ["var(--font-cinzel)", "Cinzel", "serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
