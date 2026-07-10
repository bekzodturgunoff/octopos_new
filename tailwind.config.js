/** @type {import('tailwindcss').Config} */
// Colors reference CSS variables defined once in src/styles/global.css.
// Those variables are vendored verbatim from @yeahuz/kdsx-tailwind (the same
// design-token package every product app imports) so the palette cannot drift.
export default {
  darkMode: "class",
  content: ["./src/**/*.{astro,js,jsx,ts,tsx}", "./public/**/*.html"],
  theme: {
    extend: {
      colors: {
        // Brand aliases (landing-only names) -> canonical design tokens
        "brand-bg": "var(--color-surface)",
        "brand-bg-dark": "var(--color-surface)",
        "brand-text": "var(--color-text-primary)",
        "brand-text-dark": "var(--color-text-primary)",
        "brand-cta": "var(--color-bright-green)",
        "brand-cta-dark": "var(--color-bright-green)",
        "brand-cta-text": "var(--color-text-bright)",
        "brand-cta-text-dark": "var(--color-text-bright)",
        "neutral-bg": "var(--color-neutral)",
        "neutral-bg-dark": "var(--color-neutral)",

        // Surface scale
        surface: "var(--color-surface)",
        "surface-100": "var(--color-surface-100)",
        "surface-200": "var(--color-surface-200)",
        "surface-300": "var(--color-surface-300)",
        "surface-400": "var(--color-surface-400)",
        "surface-500": "var(--color-surface-500)",
        "surface-600": "var(--color-surface-600)",

        // Greens
        "bright-green": "var(--color-bright-green)",
        "bright-green-active": "var(--color-bright-green-active)",
        "dark-green": "var(--color-dark-green)",

        // Accents (Tag / status colors, from the shared design system)
        "bright-yellow": "var(--color-bright-yellow)",
        "bright-blue": "var(--color-bright-blue)",
        "dark-yellow": "var(--color-dark-yellow)",
        "dark-blue": "var(--color-dark-blue)",

        // Borders
        border: "var(--color-border)",
        "border-secondary": "var(--color-border-secondary)",
        "border-bright": "var(--color-border-bright)",

        // Neutral
        neutral: "var(--color-neutral)",
        "neutral-active": "var(--color-neutral-active)",

        // Text
        "text-primary": "var(--color-text-primary)",
        "text-secondary": "var(--color-text-secondary)",
        "text-bright": "var(--color-text-bright)",

        // Error
        "error-bright": "var(--color-error-bright)",
        "error-dark": "var(--color-error-dark)",
        "error-low": "var(--color-error-low)",

        // On-surface aliases
        "on-surface": "var(--color-on-surface)",
        "on-surface-secondary": "var(--color-on-surface-secondary)",
        "on-surface-bright": "var(--color-on-surface-bright)",
        "on-error-bright": "var(--color-on-error-bright)",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
