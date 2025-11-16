/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'maroon': '#800000',
      },
      fontFamily: {
        'nightside': ['Nightside', 'sans-serif'],
        'rubik': ['Rubik Wet Paint', 'sans-serif'],
      },
      animation: {
        'zoomIn': 'zoomIn 10s ease-in-out infinite alternate',
        'fadeInGlow': 'fadeInGlow 3s ease-in-out alternate',
        'changeBg': 'changeBg 20s infinite ease-in-out',
      },
      keyframes: {
        zoomIn: {
          'from': { transform: 'scale(1)' },
          'to': { transform: 'scale(1.1)' },
        },
        fadeInGlow: {
          '0%': { opacity: '0', textShadow: '0 0 5px black' },
          '50%': { opacity: '1', textShadow: '0 0 15px black, 0 0 30px black' },
          '100%': { opacity: '1', textShadow: '0 0 25px black, 0 0 50px black' },
        },
        changeBg: {
          '0%': { backgroundImage: "url('/src/assets/images/b1.jpeg')" },
          '16.66%': { backgroundImage: "url('/src/assets/images/b2.jpeg')" },
          '33.33%': { backgroundImage: "url('/src/assets/images/b3.jpeg')" },
          '50%': { backgroundImage: "url('/src/assets/images/b4.jpeg')" },
          '66.66%': { backgroundImage: "url('/src/assets/images/b5.jpeg')" },
          '83.33%': { backgroundImage: "url('/src/assets/images/b6.jpeg')" },
          '100%': { backgroundImage: "url('/src/assets/images/b1.jpeg')" },
        },
      },
    },
  },
  plugins: [],
}

