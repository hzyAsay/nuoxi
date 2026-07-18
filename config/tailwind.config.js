/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,vue}",
  ],
  theme: {
    extend: {
      colors: {
        nuo: {
          dark: '#080606',
          darker: '#040303',
          gold: '#dcb66d',
          goldLight: '#fff0c9',
          goldDark: '#825725',
          red: '#812416',
          redDark: '#3f0e09',
        }
      },
      fontFamily: {
        title: ['"Songti SC"', '"Noto Serif SC"', '"STSong"', 'serif'],
        sans: ['"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
