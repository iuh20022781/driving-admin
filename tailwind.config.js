module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brandBg: "#0b0d10",
        brandSurface: "#0f131a",
        brandBorder: "rgba(255,255,255,0.10)",
        brandText: "#e5e7eb",
        brandMuted: "#9ca3af",
        brandPink: "#ff4da6",
        brandPinkHover: "#ff2f98",
        backgroundAccount: "#f5f5fa"
      },
      borderRadius: {
        xl: "16px",
        "2xl": "20px"
      }
    }
  },
  plugins: []
};
