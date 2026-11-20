/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#172B45', 900: '#0F1E31', 700: '#24405F' },
        sage: { DEFAULT: '#829B86', 100: '#E7EDE7', 200: '#D2DDD3' },
        ivory: { DEFAULT: '#F8F7F2', 200: '#EFEDE4' },
        teal: { DEFAULT: '#527F80', 100: '#E3ECEC' },
        charcoal: '#30343B',
        // IronWise accents
        rose: { iron: '#B5474B', soft: '#F6E7E5' },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1200px' },
      boxShadow: {
        card: '0 1px 2px rgba(23,43,69,.04), 0 8px 24px -12px rgba(23,43,69,.12)',
        lift: '0 2px 4px rgba(23,43,69,.06), 0 18px 40px -16px rgba(23,43,69,.22)',
      },
    },
  },
  plugins: [],
}
