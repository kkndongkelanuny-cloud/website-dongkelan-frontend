/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        dongkelan: {
          green: '#0B3B21',
          'green-dark': '#072816',
          'green-hover': '#135230',
          bg: '#EBF6EE',
          cream: '#FEF3C7',
          'cream-login': '#EFE6B8',
          'cream-soft': '#F8F4DF',
          link: '#4D9BFF',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
