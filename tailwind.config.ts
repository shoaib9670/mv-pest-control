import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        // Premium Navy Blue Brand Colors (from logo)
        brand: {
          50:  "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a"
        },
        // Primary Navy (extracted from logo)
        primary: {
          50:  "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#1e3a5f", // Main logo navy
          600: "#1a2f4a",
          700: "#152238",
          800: "#0f172a",
          900: "#0c1420"
        },
        // Professional Accent (subtle gold/amber for trust)
        accent: {
          50:  "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f"
        },
        // Success Green (for certifications/trust)
        success: {
          50:  "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d"
        },
        // Background Gradients
        bg: {
          primary: "#ffffff",
          secondary: "#f8fafc",
          tertiary: "#f1f5f9",
          dark: "#0f172a",
          light: "#ffffff"
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["'Plus Jakarta Sans'", "Inter", "sans-serif"]
      },
      boxShadow: {
        soft: "0 6px 24px -8px rgba(15, 23, 42, 0.08)",
        glow: "0 10px 40px -12px rgba(30, 58, 95, 0.25)",
        premium: "0 20px 60px -12px rgba(30, 58, 95, 0.15)",
        accent: "0 10px 40px -12px rgba(245, 158, 11, 0.2)",
        success: "0 10px 40px -12px rgba(34, 197, 94, 0.25)"
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "pulse-ring": "pulseRing 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "spin-slow": "spin 24s linear infinite"
      },
      keyframes: {
        fadeUp:  { "0%": { opacity: "0", transform: "translateY(16px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        fadeIn:  { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        pulseRing: { "0%, 100%": { boxShadow: "0 0 0 0 rgba(30, 58, 95, 0.5)" }, "50%": { boxShadow: "0 0 0 12px rgba(30, 58, 95, 0)" } },
        float: { "0%, 100%": { transform: "translateY(0px) rotate(0deg)" }, "50%": { transform: "translateY(-12px) rotate(3deg)" } }
      }
    }
  },
  plugins: []
};
export default config;
