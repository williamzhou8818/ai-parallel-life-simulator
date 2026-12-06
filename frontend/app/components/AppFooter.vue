<!-- components/AppFooter.vue -->
<template>
  <footer
    class="w-full border-t border-white/5 bg-space-bg/80 backdrop-blur-md mt-auto"
  >
    <div class="max-w-6xl mx-auto px-6 py-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
        <div class="flex flex-col">
          <BrandLogo />
          <p class="text-sm text-text-primary opacity-40 leading-relaxed mt-3">
            © 2026 Parallel Life Studio.<br />All rights reserved.
          </p>
        </div>

        <div class="flex flex-col">
          <h4
            class="text-xs font-semibold text-text-primary opacity-50 uppercase tracking-widest mb-4"
          >
            Legal & Info
          </h4>
          <div class="flex flex-col gap-3">
            <NuxtLink
              to="/legal/terms"
              class="text-sm text-text-primary opacity-60 hover:text-accent-gold hover:opacity-100 transition-all duration-300"
              >{{ t("terms") }}</NuxtLink
            >
            <NuxtLink
              to="/legal/privacy"
              class="text-sm text-text-primary opacity-60 hover:text-accent-gold hover:opacity-100 transition-all duration-300"
              >{{ t("privacy") }}</NuxtLink
            >
            <NuxtLink
              to="/legal/commerce"
              class="text-sm text-text-primary opacity-60 hover:text-accent-gold hover:opacity-100 transition-all duration-300"
              >{{ t("commerce") }}</NuxtLink
            >
          </div>
        </div>

        <div class="flex flex-col">
          <h4
            class="text-xs font-semibold text-text-primary opacity-50 uppercase tracking-widest mb-4"
          >
            {{ t("contact") }}
          </h4>
          <a
            href="mailto:support@parallellife.studio"
            class="text-sm text-text-primary opacity-60 hover:text-accent-gold transition-all duration-300 flex items-center gap-2"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              ></path>
            </svg>
            support@parallellife.studio
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const { t } = useLocale();
</script>
