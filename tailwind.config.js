/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // GPress Warm Ivory Palette (Backgrounds & Soft Cards)
        ivory: {
          50: '#FDFCF7',
          100: '#FAF7F0',
          200: '#F5EFE6',
          300: '#EBE3D5',
          400: '#DDD2C0',
          500: '#C8BAA3',
        },
        // GPress Soft Lavender Palette (Creative & Literary accents)
        lavender: {
          50: '#FAF5FF',
          100: '#F3E8FF',
          200: '#E9D5FF',
          300: '#D8B4FE',
          400: '#C084FC',
          500: '#A855F7',
          600: '#9333EA',
          700: '#7E22CE',
          800: '#6B21A8',
          900: '#581C87',
        },
        // GPress Peach Accents (Warmth, Energy, CTAs)
        peach: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C',
          700: '#C2410C',
        },
        // GPress Muted Sage (Harmony, Sustainability, Freshness)
        sage: {
          50: '#F4F7F5',
          100: '#E5EDE8',
          200: '#CDDDD2',
          300: '#AEC7B7',
          400: '#8AAB96',
          500: '#648A76',
          600: '#4E705E',
          700: '#3B5648',
          800: '#2C4136',
        },
        // GPress Elegant Dark Text & Accents
        charcoal: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
          950: '#0A0F1D',
        },
        // Backward-compatibility alias for brand
        brand: {
          50: '#F4F7F5',
          100: '#E5EDE8',
          200: '#CDDDD2',
          300: '#AEC7B7',
          400: '#8AAB96',
          500: '#648A76',
          600: '#4E705E',
          700: '#3B5648',
          800: '#2C4136',
          900: '#1E2F26',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Merriweather', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(30, 41, 59, 0.05)',
        'float': '0 12px 32px -4px rgba(30, 41, 59, 0.08)',
        'premium': '0 20px 40px -15px rgba(100, 138, 118, 0.12)',
      },
    },
  },
  plugins: [],
}
