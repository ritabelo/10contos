/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4c41e0',
          dark: '#3d34b8',
          light: '#6b5ff5',
        },
      },
      maxWidth: {
        'mobile': '428px',
      },
    },
  },
  plugins: [],
}