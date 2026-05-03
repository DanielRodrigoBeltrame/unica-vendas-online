/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      colors: {
        premium: {
          nude: '#F5EFE8',
          soft: '#E7D8C9',
          rose: '#D4B49E',
          gold: '#C9A27E',
          bronze: '#B88A6A',
          ink: '#222222',
          muted: '#555555',
        },
      },
      boxShadow: {
        soft: '0 2px 12px rgba(34,34,34,.07)',
        card: '0 4px 24px rgba(34,34,34,.09)',
        hover: '0 8px 32px rgba(34,34,34,.13)',
      },
    },
  },
  plugins: [],
};