/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand — earthy eco palette. Green = renewal, sand/earth = Africa & materials.
        forest: {
          50: '#eefaf3',
          100: '#d6f2e1',
          200: '#afe4c6',
          300: '#7ecfa4',
          400: '#48b37d',
          500: '#25965f',
          600: '#16784b',
          700: '#12603e',
          800: '#124c33',
          900: '#0f3f2b',
          950: '#062318',
        },
        clay: {
          50: '#fbf7f0',
          100: '#f3e7d3',
          200: '#e6cda7',
          300: '#d7ac72',
          400: '#cb914b',
          500: '#c07a37',
          600: '#a9612d',
          700: '#8c4a28',
          800: '#733d27',
          900: '#5f3423',
          950: '#341a10',
        },
        ink: {
          DEFAULT: '#12211b',
          soft: '#3c4a43',
          muted: '#6b7a72',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(18, 76, 51, 0.25)',
        lift: '0 20px 60px -20px rgba(18, 76, 51, 0.35)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
}
