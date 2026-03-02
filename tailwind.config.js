/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#ecfdf5',
          100: '#d1fae5',
          500: '#10b981',
          600: '#059669',
          700: '#047857'
        },
        accent: {
          500: '#3b82f6',
          600: '#2563eb'
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    }
  },
  plugins: []
};
