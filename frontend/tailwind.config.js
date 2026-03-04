/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6",
        dark: "#0B1220",
        section: "#111827",
        card: "#1F2937",
        light: "#F9FAFB",
        muted: "#9CA3AF"
      },
      backgroundImage: {
        'gradient': 'linear-gradient(135deg, #2563EB, #4F46E5)',
      }
    },
  },
  plugins: [],
}
