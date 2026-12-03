/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f7f5',
          100: '#ccefe9',
          200: '#99dfd3',
          300: '#66cfbd',
          400: '#33bfa7',
          500: '#00af91', // Main primary color
          600: '#008c74',
          700: '#006957',
          800: '#00463b',
          900: '#00231e',
        },
        secondary: {
          50: '#fff8f0',
          100: '#fff1e0',
          200: '#ffe3c2',
          300: '#ffd4a3',
          400: '#ffc685',
          500: '#ffb766', // Main secondary color
          600: '#cc9252',
          700: '#996e3d',
          800: '#664929',
          900: '#332514',
        },
        accent: {
          50: '#fff4f1',
          100: '#ffe9e3',
          200: '#ffd3c7',
          300: '#ffbdaa',
          400: '#ffa78e',
          500: '#ff9172', // Main accent color
          600: '#cc745b',
          700: '#995744',
          800: '#663a2e',
          900: '#331d17',
        },
        neutral: {
          50: '#f7f7f7',
          100: '#e3e3e3',
          200: '#c8c8c8',
          300: '#a4a4a4',
          400: '#818181',
          500: '#666666',
          600: '#515151',
          700: '#434343',
          800: '#383838',
          900: '#121212',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'system-ui', 'sans-serif'],
        script: ['Great Vibes', 'cursive'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.5s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};