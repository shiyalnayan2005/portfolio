/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      colors: {
        lavender: {
          100: '#f2ebff',
          200: '#e5d8ff',
          300: '#cdb8ff',
          500: '#9a7bea',
          700: '#6847b8',
        },
        lime: '#c9f36a',
      },
    },
  },
  plugins: [],
};
