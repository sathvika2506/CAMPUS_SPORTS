/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eff8ff',
          100: '#d7efff',
          200: '#b6e4ff',
          300: '#83d3ff',
          400: '#48b8ff',
          500: '#1c95ff',
          600: '#0d75db',
          700: '#105dac',
          800: '#134f8d',
          900: '#164374',
        },
        accent: {
          mint: '#8ef2ce',
          amber: '#f4be61',
          coral: '#ff8e7f',
        },
      },
      boxShadow: {
        glow: '0 24px 80px rgba(28, 149, 255, 0.18)',
        soft: '0 12px 40px rgba(15, 23, 42, 0.12)',
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        pulseSoft: 'pulseSoft 2.8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
          '50%': { opacity: 0.78, transform: 'scale(0.98)' },
        },
      },
    },
  },
  plugins: [],
};
