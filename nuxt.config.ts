// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  ssr: true,
  modules: ["@nuxt/ui", "@nuxtjs/i18n"],
  i18n: {
    lazy: true,
    langDir: "locales",
    strategy: "no_prefix",
    locales: [
      { code: "en-US", iso: "en-US", name: "English-US", file: "en-US.json" },
      { code: "ru-RU", iso: "ru-RU", name: "Russian-RU", file: "ru-RU.json" },
    ],
    defaultLocale: "ru-RU",
  },
});
