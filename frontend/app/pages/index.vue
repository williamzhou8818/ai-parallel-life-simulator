<!-- pages/index.vue -->
<template>
  <div class="min-h-screen flex flex-col items-center px-4 py-12 md:py-20">
    <!-- Hero 区域 -->
    <div class="text-center max-w-2xl mb-10 animate-fade-in-up">
      <h1
        class="font-serif-jp text-3xl md:text-5xl font-bold text-accent-gold mb-4 leading-tight"
      >
        如果当初选了另一条路，<br />现在的你会在哪里？
      </h1>
      <p class="text-text-primary text-lg opacity-80">
        一次基于心理学与东方哲学的平行时空推演。<br
          class="hidden md:block"
        />寻找你的未竟之梦。
      </p>
    </div>

    <!-- 表单卡片 -->
    <div
      class="w-full max-w-lg bg-space-surface/80 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/5 animate-fade-in-up"
      style="animation-delay: 0.2s"
    >
      <!-- 信任背书 -->
      <div
        class="flex items-center gap-2 text-xs text-text-primary opacity-60 mb-6"
      >
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
            clip-rule="evenodd"
          />
        </svg>
        <span>您的故事仅用于本次生成，结束后将彻底抹除</span>
      </div>

      <!-- 表单 -->
      <form @submit.prevent="handleSubmit" class="space-y-5">
        <!-- 1. 遗憾/未选择的路 -->
        <div>
          <label class="block text-sm font-medium text-text-primary mb-2">
            未选择的路 / 遗憾 <span class="text-accent-gold">*</span>
          </label>
          <textarea
            v-model="form.regret"
            rows="3"
            placeholder="例如：当年放弃了去巴黎学艺术的机会..."
            class="w-full px-4 py-3 bg-space-bg border border-white/10 rounded-lg text-text-primary placeholder-gray-500 focus:outline-none focus:border-accent-gold/50 focus:ring-1 focus:ring-accent-gold/50 transition-all resize-none"
            required
          ></textarea>
        </div>

        <!-- 2. 当前状态 -->
        <div>
          <label class="block text-sm font-medium text-text-primary mb-2">
            当前的状态 <span class="text-accent-gold">*</span>
          </label>
          <textarea
            v-model="form.currentStatus"
            rows="3"
            placeholder="例如：35岁，在东京做着安稳但内耗的工作..."
            class="w-full px-4 py-3 bg-space-bg border border-white/10 rounded-lg text-text-primary placeholder-gray-500 focus:outline-none focus:border-accent-gold/50 focus:ring-1 focus:ring-accent-gold/50 transition-all resize-none"
            required
          ></textarea>
        </div>

        <!-- 3. MBTI 性格 -->
        <div>
          <label class="block text-sm font-medium text-text-primary mb-2">
            MBTI 性格 <span class="text-accent-gold">*</span>
          </label>
          <select
            v-model="form.mbti"
            class="w-full px-4 py-3 bg-space-bg border border-white/10 rounded-lg text-text-primary focus:outline-none focus:border-accent-gold/50 focus:ring-1 focus:ring-accent-gold/50 transition-all appearance-none"
            required
          >
            <option value="" disabled>请选择您的 MBTI 类型</option>
            <option v-for="type in mbtiTypes" :key="type" :value="type">
              {{ type }}
            </option>
            <option value="unknown">我不确定，请 AI 帮我感知</option>
          </select>
        </div>

        <!-- 4. 五行喜用 (选填) -->
        <div>
          <label class="block text-sm font-medium text-text-primary mb-2">
            五行喜用 <span class="text-xs opacity-50">(选填)</span>
          </label>
          <input
            v-model="form.wuxing"
            type="text"
            placeholder="若不确定可留空（例如：喜木火 / 缺水）"
            class="w-full px-4 py-3 bg-space-bg border border-white/10 rounded-lg text-text-primary placeholder-gray-500 focus:outline-none focus:border-accent-gold/50 focus:ring-1 focus:ring-accent-gold/50 transition-all"
          />
        </div>

        <!-- 5. 免责声明 -->
        <div class="flex items-start gap-3 pt-2">
          <input
            v-model="form.agreed"
            type="checkbox"
            id="disclaimer"
            class="mt-1 w-4 h-4 rounded border-white/20 bg-space-bg text-accent-gold focus:ring-accent-gold/50 cursor-pointer"
            required
          />
          <label
            for="disclaimer"
            class="text-xs text-text-primary opacity-70 cursor-pointer select-none"
          >
            我理解本推演基于文学叙事与性格分析，<span
              class="text-accent-gold/80"
              >不构成医疗诊断或人生建议</span
            >，且我的输入将被安全处理。
          </label>
        </div>

        <!-- 提交按钮 -->
        <button
          type="submit"
          :disabled="!form.agreed || isLoading"
          class="w-full py-4 mt-4 bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-space-bg font-bold rounded-lg shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.5)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <svg
            v-if="isLoading"
            class="animate-spin h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            ></circle>
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <span>{{
            isLoading ? "正在连接平行宇宙..." : "开启平行宇宙推演"
          }}</span>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter();
const isLoading = ref(false);

const form = ref({
  regret: "",
  currentStatus: "",
  mbti: "",
  wuxing: "", // 加回五行字段
  agreed: false,
});

const mbtiTypes = [
  "INTJ",
  "INTP",
  "ENTJ",
  "ENTP",
  "INFJ",
  "INFP",
  "ENFJ",
  "ENFP",
  "ISTJ",
  "ISTP",
  "ESTJ",
  "ESTP",
  "ISFJ",
  "ISFP",
  "ESFJ",
  "ESFP",
];

const handleSubmit = async () => {
  if (!form.value.agreed) return;

  isLoading.value = true;

  // 模拟 API 请求延迟
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // 模拟生成 ID 并跳转
  const mockId = "demo-" + Math.random().toString(36).substr(2, 9);
  router.push(`/result/${mockId}`);
};
</script>

<style scoped>
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in-up {
  animation: fade-in-up 0.8s ease-out forwards;
}
</style>
