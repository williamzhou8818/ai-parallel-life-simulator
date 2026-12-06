<!-- components/AppHeader.vue -->
<template>
  <header
    class="fixed top-0 left-0 w-full z-50 px-6 py-5 flex justify-between items-center bg-gradient-to-b from-space-bg/90 to-transparent backdrop-blur-sm pointer-events-none"
  >
    <BrandLogo />

    <div class="flex gap-6 text-sm font-medium pointer-events-auto">
      <button
        v-for="lang in languages"
        :key="lang.code"
        @click="setLocale(lang.code)"
        class="transition-all duration-300 focus:outline-none"
        :class="
          locale === lang.code
            ? 'text-accent-gold scale-110'
            : 'text-text-primary opacity-40 hover:opacity-80'
        "
      >
        {{ lang.label }}
      </button>
    </div>
  </header>
</template>

<script setup>
const { locale, setLocale } = useLocale();
const languages = [
  { code: "jp", label: "JP" },
  { code: "cn", label: "中" },
  { code: "en", label: "EN" },
];
</script>
