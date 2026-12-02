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
          500: '#00af91',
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
          500: '#ffb766',
          600: '#cc9252',
          700: '#996e3d',
          800: '#664929',
          900: '#332514',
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
      },
    },
  },
  plugins: [],
};
