<!-- pages/index.vue -->
<template>
  <div class="min-h-screen flex flex-col items-center px-4 py-12 md:py-20">
    <div class="text-center max-w-2xl mb-10 animate-fade-in-up">
      <h1
        class="font-serif-jp text-3xl md:text-5xl font-bold text-accent-gold mb-4 leading-tight whitespace-pre-line"
      >
        {{ t("heroTitle") }}
      </h1>
      <p class="text-text-primary text-lg opacity-80 whitespace-pre-line">
        {{ t("heroSub") }}
      </p>
    </div>

    <div
      class="w-full max-w-lg bg-space-surface/80 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/5 animate-fade-in-up"
      style="animation-delay: 0.2s"
    >
      <div
        class="flex items-center gap-2 text-xs text-text-primary opacity-60 mb-6"
      >
        <svg class="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
            clip-rule="evenodd"
          />
        </svg>
        <span>{{ t("privacyNote") }}</span>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-5">
        <!-- 第一个输入框：遗憾/没走的路 -->
        <div>
          <label class="block text-sm font-medium text-text-primary mb-2"
            >{{ t("labelRegret") }}
            <span class="text-accent-gold">*</span></label
          >
          <textarea
            v-model="form.regret"
            @input="handleInputLimit('regret', 1000)"
            rows="3"
            :placeholder="t('placeholderRegret')"
            class="w-full px-4 py-3 bg-space-bg border border-white/10 rounded-lg text-text-primary placeholder-gray-500 focus:outline-none focus:border-accent-gold/50 focus:ring-1 focus:ring-accent-gold/50 transition-all resize-none"
            required
          ></textarea>
          <!-- 字数提示 -->
          <p
            class="text-right text-xs mt-1"
            :class="
              form.regret.length >= 1000 ? 'text-red-400' : 'text-gray-500'
            "
          >
            {{ 1000 - form.regret.length }} / 1000
            <span v-if="form.regret.length >= 1000">（已达上限）</span>
          </p>
        </div>
        <!-- 第二个输入框：现状 -->
        <div>
          <label class="block text-sm font-medium text-text-primary mb-2"
            >{{ t("labelStatus") }}
            <span class="text-accent-gold">*</span></label
          >
          <textarea
            v-model="form.currentStatus"
            @input="handleInputLimit('currentStatus', 1000)"
            rows="3"
            :placeholder="t('placeholderStatus')"
            class="w-full px-4 py-3 bg-space-bg border border-white/10 rounded-lg text-text-primary placeholder-gray-500 focus:outline-none focus:border-accent-gold/50 focus:ring-1 focus:ring-accent-gold/50 transition-all resize-none"
            required
          ></textarea>
          <!-- 字数提示 -->
          <p
            class="text-right text-xs mt-1"
            :class="
              form.currentStatus.length >= 1000
                ? 'text-red-400'
                : 'text-gray-500'
            "
          >
            {{ 1000 - form.currentStatus.length }} / 1000
            <span v-if="form.currentStatus.length >= 1000">（已达上限）</span>
          </p>
        </div>

        <div>
          <label class="block text-sm font-medium text-text-primary mb-2"
            >{{ t("labelMbti") }} <span class="text-accent-gold">*</span></label
          >
          <select
            v-model="form.mbti"
            class="w-full px-4 py-3 bg-space-bg border border-white/10 rounded-lg text-text-primary focus:outline-none focus:border-accent-gold/50 focus:ring-1 focus:ring-accent-gold/50 transition-all"
            required
          >
            <option value="" disabled>{{ t("mbtiDefault") }}</option>
            <option v-for="type in mbtiTypes" :key="type" :value="type">
              {{ type }}
            </option>
            <option value="unknown">{{ t("mbtiUnknown") }}</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-text-primary mb-2">{{
            t("labelWuxing")
          }}</label>
          <input
            v-model="form.wuxing"
            @input="handleInputLimit('wuxing', 50)"
            type="text"
            :placeholder="t('placeholderWuxing')"
            class="w-full px-4 py-3 bg-space-bg border border-white/10 rounded-lg text-text-primary placeholder-gray-500 focus:outline-none focus:border-accent-gold/50 focus:ring-1 focus:ring-accent-gold/50 transition-all"
          />
          <!-- 加上字数提示 -->

          <p
            class="text-right text-xs mt-1"
            :class="form.wuxing.length >= 50 ? 'text-red-400' : 'text-gray-500'"
          >
            {{ 50 - form.wuxing.length }} / 50
            <span v-if="form.wuxing.length >= 50">（已达上限）</span>
          </p>
        </div>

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
            >{{ t("disclaimer") }}</label
          >
        </div>

        <button
          type="submit"
          :disabled="
            !form.agreed ||
            isLoading ||
            form.regret.length > 1000 ||
            form.currentStatus.length > 1000 ||
            form.wuxing.length > 50
          "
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
          <span>{{ isLoading ? t("submitting") : t("submitBtn") }}</span>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter();
const { t } = useLocale();
const isLoading = ref(false);

const form = ref({
  regret: "",
  currentStatus: "",
  mbti: "",
  wuxing: "",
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

const crisisMessage = ref("");

// 后端 /api/generate 的返回结构
type GenerateResponse = {
  id?: string;
  content?: string;
  isCrisis?: boolean;
  error?: boolean;
};
const handleSubmit = async () => {
  if (!form.value.agreed) return;
  isLoading.value = true;
  crisisMessage.value = "";

  try {
    const response = await $fetch<GenerateResponse>("/api/generate", {
      method: "POST",
      body: {
        regret: form.value.regret,
        currentStatus: form.value.currentStatus,
        mbti: form.value.mbti,
        wuxing: form.value.wuxing,
      },
    });

    // 🚨 命中危机词：不跳转，原地显示温暖提示
    if (response.isCrisis) {
      crisisMessage.value = response.content || "";
      return;
    }
    // 🔥 新增：如果后端返回失败（比如超时），不跳转，提示用户重试
    if (response.error) {
      alert("平行宇宙的电波有点弱，生成失败了。请再试一次！");
      return; // 阻止下面的跳转
    }

    if (response.id) {
      localStorage.removeItem("moshimo_form"); // 🔥 清草稿，下次进来是空白页
      router.push(`/result/${response.id}`);
    }
  } catch (error) {
    console.error("Submission failed:", error);
    alert("提交失败，请重试");
  } finally {
    isLoading.value = false;
  }
};

// 🛡️ 手动截断函数：每次输入都检查，超了就砍掉
const handleInputLimit = (
  field: "regret" | "currentStatus" | "wuxing",
  limit: number,
) => {
  if (form.value[field].length > limit) {
    form.value[field] = form.value[field].slice(0, limit);
  }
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
