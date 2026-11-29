/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        alabaster: '#FAF7F2',
        ivory: '#FFFDF9',
        cashmere: '#F2EDE4',
        espresso: '#26221E',
        sage: '#4E6E58',
        terracotta: '#A64E36',
      },
      fontFamily: {
        serif: ['Fraunces', 'ui-serif', 'New York', 'Georgia', 'serif'],
        display: ['Fraunces', 'ui-serif', 'New York', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'SF Pro Text', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        'soft-card': '0 2px 12px -4px rgba(38, 34, 30, 0.06)',
        'floating': '0 10px 30px -10px rgba(38, 34, 30, 0.12)',
      },
    },
  },
  plugins: [],
}
