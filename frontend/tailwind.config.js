// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
  ],
  theme: {
    extend: {
      colors: {
        "space-bg": "#0B0F19", // 深邃午夜蓝
        "space-surface": "#111827", // 卡片深灰
        "text-primary": "#E5E7EB", // 柔和灰白
        "accent-gold": "#F59E0B", // 琥珀金
        "accent-gold-dark": "#D97706",
      },
      fontFamily: {
        "serif-jp": ['"Noto Serif JP"', "serif"],
        sans: ["Inter", "sans-serif"],
      },
      keyframes: {
        shimmer: {
          "100%": { transform: "translateX(100%) skewX(12deg)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.5s infinite",
      },
    },
  },
  plugins: [],
};
