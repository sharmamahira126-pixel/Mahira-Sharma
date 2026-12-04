/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#16335C', 900: '#0E2341', 700: '#22477A' },
        sage: { DEFAULT: '#3FA37A', 100: '#E4F5EC', 200: '#B9E6CF' },
        ivory: { DEFAULT: '#F3F8FC', 200: '#E6F0F7', 300: '#D5E5F0' },
        teal: { DEFAULT: '#0E8C8C', 100: '#DDF3F2' },
        charcoal: '#2A3340',
        // IronWise accents
        rose: { iron: '#E0444F', soft: '#FFEDEF' },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
      maxWidth: { site: '1200px' },
      boxShadow: {
        card: '0 1px 2px rgba(23,43,69,.05)',
        lift: '0 1px 2px rgba(23,43,69,.08), 0 10px 24px -14px rgba(23,43,69,.28)',
        paper: '0 1px 2px rgba(22,51,92,.08), 0 8px 18px -10px rgba(22,51,92,.25)',
      },
    },
  },
  plugins: [],
}
