/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#172B45', 900: '#0F1E31', 700: '#24405F' },
        sage: { DEFAULT: '#829B86', 100: '#E7EDE7', 200: '#D2DDD3' },
        ivory: { DEFAULT: '#F8F7F2', 200: '#EFEDE4', 300: '#E6E2D6' },
        teal: { DEFAULT: '#527F80', 100: '#E3ECEC' },
        charcoal: '#30343B',
        // IronWise accents
        rose: { iron: '#B5474B', soft: '#F6E7E5' },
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
        paper: '0 1px 1px rgba(48,52,59,.08), 0 6px 14px -8px rgba(48,52,59,.25)',
      },
    },
  },
  plugins: [],
}
