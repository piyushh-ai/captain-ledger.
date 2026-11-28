/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090d12",
        panel: "#111821",
        line: "#202b38",
        muted: "#8b9aaa",
        mint: "#5ee0ad",
        sky: "#7db8ff",
        coral: "#ff987d"
      }
    }
  },
  plugins: []
};
