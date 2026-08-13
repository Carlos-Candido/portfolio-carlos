import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        page: "hsl(var(--page) / <alpha-value>)",
        surface: "hsl(var(--surface) / <alpha-value>)",
        elevated: "hsl(var(--elevated) / <alpha-value>)",
        primary: "hsl(var(--text-primary) / <alpha-value>)",
        secondary: "hsl(var(--text-secondary) / <alpha-value>)",
        muted: "hsl(var(--text-muted) / <alpha-value>)",
        accent: "hsl(var(--accent) / <alpha-value>)",
        "accent-strong": "hsl(var(--accent-strong) / <alpha-value>)",
        success: "hsl(var(--success) / <alpha-value>)",
      },
      borderColor: {
        subtle: "hsl(var(--border-subtle) / <alpha-value>)",
        strong: "hsl(var(--border-strong) / <alpha-value>)",
      },
      maxWidth: {
        content: "75rem",
        reading: "42rem",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["SFMono-Regular", "Consolas", "Liberation Mono", "monospace"],
      },
      letterSpacing: {
        display: "-0.045em",
      },
      boxShadow: {
        focus: "0 0 0 3px hsl(var(--focus) / 0.34)",
      },
    },
  },
  plugins: [],
};

export default config;
