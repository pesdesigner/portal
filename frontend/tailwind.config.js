/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Preparando a fonte Pixel para o estilo Retro
        retro: ['"Press Start 2P"', 'cursive'],
      },
    },
  },
  plugins: [],
}