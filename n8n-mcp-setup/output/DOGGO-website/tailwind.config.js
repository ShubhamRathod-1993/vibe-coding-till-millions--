const { fontFamily } = require("tailwindcss/defaultTheme")

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3f308a',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#00bcd4',
          foreground: '#ffffff',
        },
        accent: {
          DEFAULT: '#f38020',
          foreground: '#ffffff',
        },
        success: {
          DEFAULT: '#4caf50',
          foreground: '#ffffff',
        },
        warning: {
          DEFAULT: '#ff9800',
          foreground: '#ffffff',
        },
        danger: {
          DEFAULT: '#f44336',
          foreground: '#ffffff',
        },
        background: {
          DEFAULT: '#ffffff',
          dark: '#0a0a0a',
        },
        text: {
          DEFAULT: '#1a1a1a',
          dark: '#f5f5f5',
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          '1': '#3f308a',
          '2': '#00bcd4',
          '3': '#f38020',
          '4': '#4caf50',
          '5': '#ff9800',
        }
      },
      fontFamily: {
        sans: ["Inter", ...fontFamily.sans],
        display: ["Space Grotesk", ...fontFamily.sans],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-up": {
          from: { transform: "translateY(20px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
        "slide-up": "slide-up 0.5s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}