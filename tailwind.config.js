/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0a0e1a",
        foreground: "#f0f2f5",
        primary: "#00f2ff",
        secondary: "#1e293b",
        card: "#111827",
        muted: "#334155",
        accent: "#00f2ff",
        destructive: "#ef4444",
        success: "#22c55e",
      },
    },
  },
  plugins: [],
}
