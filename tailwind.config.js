/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Fraunces', 'serif'],
        sans: ['IBM Plex Sans', 'sans-serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#16202c',
          2: '#556070',
          3: '#7a828e',
        },
        accent: {
          DEFAULT: '#14567a',
          hover: '#0f455f',
          soft: '#e9f1f6',
          border: '#bcd5e3',
        },
        line: '#e3e7ec',
        surface: {
          DEFAULT: '#f6f7f9',
          2: '#f0f2f5',
        },
      },
    },
  },
  plugins: [],
}
