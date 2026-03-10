/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'saju-gold': '#D4AF37',
        'saju-blue': '#001F3F',
        'saju-deep': '#0A0A0A',
      },
    },
  },
  plugins: [],
}
