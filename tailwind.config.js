/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0064FF',
          dark: '#0050CC',
          light: '#E8F0FF',
        },
      },
    },
  },
  plugins: [],
};
