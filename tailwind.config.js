/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fff4df',
          100: '#ffe7bf',
          500: '#ff8a1f',
          600: '#f06d0c',
          700: '#c95508',
        },
        accent: {
          50: '#eefcf6',
          100: '#d5f7e7',
          300: '#7be0b0',
          500: '#14b86a',
          700: '#0d8a4f',
        },
        ink: {
          400: '#6b7280',
          500: '#4b5563',
          700: '#1f2937',
          900: '#0f172a',
        },
      },
    },
  },
  plugins: [],
}
