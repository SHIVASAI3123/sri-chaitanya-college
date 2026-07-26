/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#102D8F',
          red: '#D41414',
          ink: '#101828',
          soft: '#F4F7FF'
        }
      },
      boxShadow: {
        soft: '0 18px 50px rgba(16,45,143,0.10)',
        card: '0 8px 30px rgba(15,23,42,0.055)',
        premium: '0 28px 80px rgba(16,45,143,0.15)'
      }
    }
  },
  plugins: []
}
