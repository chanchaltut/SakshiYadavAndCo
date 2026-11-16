/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '475px',
      },
      colors: {
        // Sakshi Yadav & Co. — palette taken from the official CA India logo
        // (blue #145886 · saffron #F37920 · green #55B848, always on white)
        brand: {
          50:  '#F1F6FA',
          100: '#E0ECF4',
          200: '#BFD7E8',
          300: '#8DB8D6',
          400: '#4C8FBB',
          500: '#145886',   // PRIMARY — CA India blue
          600: '#104A72',   // hover / deeper blue
          700: '#0D3D5F',
          800: '#0A304B',
          900: '#072336',
        },
        navy: {
          50:  '#F4F7FA',
          100: '#E6ECF2',
          200: '#CBD6E1',
          300: '#9AABBC',
          400: '#68798B',
          500: '#47586A',
          600: '#2D3F52',
          700: '#1A2D41',
          800: '#0B1E30',   // PRIMARY text / headings
          900: '#071725',
          950: '#040F19',
        },
        // Accents from the logo's tick mark — used sparingly
        saffron: { 300: '#FBC08A', 400: '#F79A4F', 500: '#F37920', 600: '#D9640F' },
        leaf:    { 400: '#7CCB71', 500: '#55B848', 600: '#3F9A34' },
        ivory: '#F8FAFC',
        paper: '#FFFFFF',
        line:  '#E3E9EF',
        muted: '#5F6E7E',
        whatsapp: '#25D366',
      },
      fontFamily: {
        sans:    ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        eyebrow: '0.16em',
      },
      boxShadow: {
        'soft':  '0 1px 2px rgba(11,30,48,0.04), 0 8px 24px -12px rgba(11,30,48,0.10)',
        'lift':  '0 2px 4px rgba(11,30,48,0.04), 0 24px 48px -20px rgba(11,30,48,0.22)',
        'brand': '0 12px 32px -12px rgba(20,88,134,0.45)',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%':      { transform: 'translate(40px, -30px) scale(1.08)' },
          '66%':      { transform: 'translate(-30px, 25px) scale(0.95)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        shine: {
          '0%':   { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
      },
      animation: {
        marquee: 'marquee 45s linear infinite',
        blob: 'blob 18s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        shine: 'shine 6s linear infinite',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [],
}
