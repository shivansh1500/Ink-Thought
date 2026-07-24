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
        light: {
          bg: '#FFFDF8',
          surface: '#FFFFFF',
          primary: '#F97316',
          secondary: '#2563EB',
          success: '#16A34A',
          text: '#1F2937'
        },
        dark: {
          bg: '#0F172A',
          surface: '#1E293B',
          primary: '#FB923C',
          secondary: '#60A5FA',
          text: '#F8FAFC'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Outfit', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'soft-lg': '0 10px 30px -4px rgba(0, 0, 0, 0.08)'
      }
    },
  },
  plugins: [],
}
