/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        math: ['"STIX Two Math"', 'serif'],
      },
      colors: {
        presentation: {
          bg: '#0f172a',
          bgSecondary: '#1e1b4b',
        }
      },
      backgroundImage: {
        'premium-gradient': 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
      },
    },
  },
  plugins: [],
}
