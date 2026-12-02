/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          700: '#12304a',
          800: '#0d263b',
        },
      },
    },
  },
  plugins: [],
};
