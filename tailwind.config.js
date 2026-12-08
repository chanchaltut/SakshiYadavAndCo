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
        // AIO Tax Solutions — palette taken from the logo (navy #003C70 on white)
        // with a sky-blue accent from the brand's print material
        brand: {
          50:  '#EEF4FA',
          100: '#DAE7F3',
          200: '#B4CDE5',
          300: '#82ABD2',
          400: '#3F79B0',
          500: '#003C70',   // PRIMARY — logo navy
          600: '#00315D',   // hover / deeper navy
          700: '#00274B',
          800: '#001D39',
          900: '#001428',
        },
        navy: {
          50:  '#F3F6FA',
          100: '#E4EAF2',
          200: '#C9D4E1',
          300: '#98A9BD',
          400: '#66788D',
          500: '#45566B',
          600: '#2B3D53',
          700: '#182B42',
          800: '#0A1C31',   // PRIMARY text / headings
          900: '#061527',
          950: '#030D1A',
        },
        // Sky accent — highlights on dark bands, small details; used sparingly
        sky:  { 200: '#CBE6FA', 300: '#9BD0F5', 400: '#5FB1EC', 500: '#2D93DD', 600: '#1A76BA' },
        // Success green for ticks and status dots only
        leaf: { 400: '#4FC48A', 500: '#2FA86E', 600: '#23885A' },
        ivory: '#F8FAFC',
        paper: '#FFFFFF',
        line:  '#E3E9EF',
        muted: '#5F6E7E',
        whatsapp: '#25D366',
      },
      fontFamily: {
        sans:    ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // Wordmark face of the AIO Tax Solutions logo
        logo:    ['Montserrat', '"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        eyebrow: '0.16em',
      },
      boxShadow: {
        'soft':  '0 1px 2px rgba(10,28,49,0.04), 0 8px 24px -12px rgba(10,28,49,0.10)',
        'lift':  '0 2px 4px rgba(10,28,49,0.04), 0 24px 48px -20px rgba(10,28,49,0.22)',
        'brand': '0 12px 32px -12px rgba(0,60,112,0.45)',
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
