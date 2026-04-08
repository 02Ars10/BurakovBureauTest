// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: ['@/assets/styles/global.scss'],
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  runtimeConfig: {
    public: {
      apiPrefix: "http://api-tgames.twc1.net/api/v1/",
    },
  },

  modules: ["nuxt-swiper", "@nuxt/image"],
});