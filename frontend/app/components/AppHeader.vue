<!-- components/AppHeader.vue -->
<template>
  <header
    class="fixed top-0 left-0 w-full z-50 px-6 py-5 flex justify-between items-center bg-gradient-to-b from-space-bg/90 to-transparent backdrop-blur-sm pointer-events-none"
  >
    <!-- 左侧：品牌 Logo (可点击回首页) -->
    <NuxtLink
      to="/"
      class="font-serif-jp text-xl font-bold text-accent-gold tracking-wide pointer-events-auto hover:opacity-80 transition-opacity"
    >
      平行宇宙推演所
    </NuxtLink>

    <!-- 右侧：语言切换器 -->
    <div class="flex gap-6 text-sm font-medium pointer-events-auto">
      <button
        v-for="lang in languages"
        :key="lang.code"
        @click="currentLang = lang.code"
        class="transition-all duration-300 focus:outline-none"
        :class="
          currentLang === lang.code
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
// MVP 阶段先做 UI 状态，后续可对接 i18n
const currentLang = ref("jp"); // 默认选中日语（面向日本市场）

const languages = [
  { code: "jp", label: "JP" },
  { code: "cn", label: "中" },
  { code: "en", label: "EN" },
];
</script>
