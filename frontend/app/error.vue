<template>
  <div
    class="min-h-screen flex flex-col items-center justify-center bg-[#0f172a] text-white p-6 text-center"
  >
    <!-- 动态图标 -->
    <div class="mb-8 relative">
      <div
        class="w-20 h-20 rounded-full bg-amber-400/10 border border-amber-400/30 flex items-center justify-center animate-pulse"
      >
        <svg
          v-if="is404"
          class="w-10 h-10 text-amber-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <svg
          v-else
          class="w-10 h-10 text-amber-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.24 17 7.343 17.91 9.44 17 12 17 12s.09 2.56 1 4.657z"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 12v.01"
          />
        </svg>
      </div>
    </div>

    <!-- 文案 -->
    <h1 class="text-2xl md:text-3xl font-serif font-bold text-amber-400 mb-4">
      {{ title }}
    </h1>
    <p class="text-gray-400 max-w-md mb-8 leading-relaxed text-sm md:text-base">
      {{ message }}
    </p>

    <!-- 按钮 -->
    <button
      @click="handleError"
      class="px-8 py-3 rounded-full bg-amber-500 text-gray-900 font-bold hover:bg-amber-400 transition-all duration-300 shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]"
    >
      トップページに戻る
    </button>

    <p class="mt-6 text-xs text-gray-600">
      Error Code: {{ error?.statusCode || "Unknown" }}
    </p>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  error: Object,
});

const is404 = computed(() => props.error?.statusCode === 404);

const title = ref("ただいま暖炉の火を整理中です");
const message = ref(
  "手紙の準備に少し時間がかかっています。申し訳ありませんが、しばらくしてからもう一度お試しください。",
);

// 区分 404 和 500
if (is404.value) {
  title.value = "手紙が見つかりません";
  message.value =
    "お探しの手紙は、平行宇宙の彼方へ行ってしまったようです。トップページからもう一度お試しください。";
}

const handleError = () => clearError({ redirect: "/" });
</script>
