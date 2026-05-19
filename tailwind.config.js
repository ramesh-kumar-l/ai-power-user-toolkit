/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 10px 40px -20px rgba(2, 8, 23, 0.45)',
      },
    },
  },
  plugins: [],
}
