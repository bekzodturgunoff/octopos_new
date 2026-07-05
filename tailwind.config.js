/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./src/**/*.{astro,js,jsx,ts,tsx}", "./public/**/*.html"],
  theme: {
    extend: {
      colors: {
        "brand-bg": "oklch(98.09% 0.013 115.83)",
        "brand-bg-dark": "oklch(19.09% 0.009 137.85)",
        "brand-text": "oklch(22.26% 0.027 133.88)",
        "brand-text-dark": "oklch(91.24% 0.03 125.98)",
        "brand-cta": "oklch(85.7% 0.17 134.56)",
        "brand-cta-dark": "oklch(85.7% 0.17 134.56)",
        "brand-cta-text": "oklch(28.69% 0.0839 135.05)",
        "brand-cta-text-dark": "oklch(91.24% 0.03 125.98)",
        "neutral-bg": "oklch(96.49% 0.015 119.1)",
        "neutral-bg-dark": "oklch(23.89% 0.009 137.83)",

        // Dash (@yeahuz/kdsx-tailwind) token vocabulary. These reference the
        // CSS vars in global.css so they auto-flip between light/.dark.
        surface: "var(--color-surface)",
        "surface-100": "var(--color-surface-100)",
        "surface-200": "var(--color-surface-200)",
        "surface-300": "var(--color-surface-300)",
        "surface-400": "var(--color-surface-400)",
        "surface-500": "var(--color-surface-500)",
        "surface-600": "var(--color-surface-600)",
        "bright-green": "var(--color-bright-green)",
        "bright-green-active": "var(--color-bright-green-active)",
        "dark-green": "var(--color-dark-green)",
        border: "var(--color-border)",
        "border-secondary": "var(--color-border-secondary)",
        "border-bright": "var(--color-border-bright)",
        neutral: "var(--color-neutral)",
        "neutral-active": "var(--color-neutral-active)",
        "text-primary": "var(--color-text-primary)",
        "text-secondary": "var(--color-text-secondary)",
        "text-bright": "var(--color-text-bright)",
        "error-bright": "var(--color-error-bright)",
        "error-dark": "var(--color-error-dark)",
        "error-low": "var(--color-error-low)",
        "on-surface": "var(--color-on-surface)",
        "on-surface-secondary": "var(--color-on-surface-secondary)",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
