/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryBlue: "#2B4C8E",
        primaryRed: "#E63946",
        primaryGreen: "#06A77D",
        accentGold: "#D4AF37",
        surface: "#F8F9FA",
        dark: "#1A1A2E",
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      animation: {
        'pulse': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
  safelist: [
    'bg-primaryBlue',
    'bg-primaryRed',
    'bg-primaryGreen',
    'border-primaryBlue',
    'border-primaryRed',
    'border-primaryGreen',
    'text-primaryBlue',
    'text-primaryRed',
    'text-primaryGreen',
    'from-primaryBlue',
    'from-primaryRed',
    'from-primaryGreen',
    'to-primaryBlue',
    'to-primaryRed',
    'to-primaryGreen',
    'via-primaryBlue',
    'via-primaryRed',
    'via-primaryGreen',
  ],
};
