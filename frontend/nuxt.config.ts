// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  ssr: true,
  modules: ["@nuxtjs/tailwindcss"],
  tailwindcss: {
    cssPath: "./app/assets/css/main.css",
    configPath: "tailwind.config.js",
  },
  app: {
    head: {
      title: "もしも - 平行宇宙からの手紙",
      meta: [
        // ===== Open Graph (微信/Line/Facebook) =====
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "もしも" },
        { property: "og:title", content: "もしも - 来自平行宇宙的一封信" },
        {
          property: "og:description",
          content:
            '炉边的老人，根据你的 MBTI 和五行，给你写一封关于"没选的那条路"的信。第一封免费。',
        },
        {
          property: "og:image",
          content: "https://moshimohub.com/images/og-image.png",
        }, // 确保域名正确
        { property: "og:url", content: "https://moshimohub.com" },

        // ===== Twitter / X =====
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "もしも - 来自平行宇宙的一封信" },
        {
          name: "twitter:description",
          content:
            '炉边的老人，根据你的 MBTI 和五行，给你写一封关于"没选的那条路"的信。',
        },
        {
          name: "twitter:image",
          content: "https://moshimohub.com/images/og-image.png",
        },
      ],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=Noto+Serif+JP:wght@400;700&display=swap",
        },
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      ],
    },
  },
});
