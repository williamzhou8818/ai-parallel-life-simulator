<!-- components/BrandLogo.vue -->
<template>
  <NuxtLink to="/" class="inline-flex items-center gap-2 group">
    <svg
      class="w-7 h-7 text-accent-gold transition-transform group-hover:scale-110"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9 31 Q15 27 20 20"
        stroke="currentColor"
        stroke-width="2.2"
        stroke-linecap="round"
      />
      <path
        d="M20 20 Q25 13 31 8"
        stroke="currentColor"
        stroke-width="2.2"
        stroke-linecap="round"
      />
      <path
        d="M20 20 Q27 18 33 21"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-dasharray="1.5 3.5"
        opacity="0.45"
      />
      <circle cx="20" cy="20" r="4.5" fill="currentColor" opacity="0.18" />
      <circle cx="20" cy="20" r="2.4" fill="currentColor" />
    </svg>
    <span
      class="font-serif-jp text-xl font-bold text-accent-gold tracking-wide"
      >{{ t("brand") }}</span
    >
  </NuxtLink>
</template>

<script setup>
const { t } = useLocale();
</script>
