/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF5733',
          dark: '#E54D2E',
        },
        secondary: {
          DEFAULT: '#33B5FF',
          dark: '#2CA6E5',
        },
        accent: {
          DEFAULT: '#9933FF',
          dark: '#8A2BE2',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      animation: {
        'particle-float': 'float 6s ease-in-out infinite',
        'gradient-shift': 'gradient 8s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      boxShadow: {
        'soft': '0 4px 15px rgba(0, 0, 0, 0.05)',
        'glow': '0 0 20px rgba(255, 87, 51, 0.3)',
        'glow-lg': '0 0 30px rgba(255, 87, 51, 0.4)',
      },
    },
  },
  plugins: [],
}
