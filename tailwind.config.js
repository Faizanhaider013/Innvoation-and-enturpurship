/** @type {import('tailwindcss').Config} */
export default {
  // Scan all source files for Tailwind class names
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // CliniqFlow brand palette.
      // Note: we do NOT override Tailwind's default `teal` scale here, so
      // utilities like `ring-teal-500` keep working. Brand colors are applied
      // via hex literals (e.g. bg-[#0D9488]) throughout the app.
      colors: {
        navy: '#1B3A6B',
      },
      fontFamily: {
        // Inter is loaded via Google Fonts in index.html
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
