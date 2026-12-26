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

    <!-- ===== 示例信预览卡（插在标题与表单之间） ===== -->
    <div
      class="w-full max-w-lg mb-6 animate-fade-in-up"
      style="animation-delay: 0.1s"
    >
      <div class="flex items-center gap-2 mb-2 text-xs text-accent-gold/80">
        <svg
          class="w-4 h-4 shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
        <span>{{ sampleCopy.previewLabel }}</span>
      </div>
      <div
        class="bg-space-surface/60 backdrop-blur-sm border border-white/5 border-l-4 border-l-accent-gold/50 rounded-r-xl p-5 cursor-pointer hover:bg-space-surface/90 transition-all"
        @click="showDemo = true"
      >
        <p
          class="font-serif-jp italic text-text-primary/80 leading-relaxed text-sm line-clamp-2"
        >
          「{{ sampleCopy.previewLine }}」
        </p>
        <span
          class="mt-3 inline-flex items-center gap-1 text-accent-gold text-xs font-bold"
        >
          {{ sampleCopy.readFull }}
          <svg
            class="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </span>
      </div>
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
            ref="regretInput"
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
        <!-- 第二个输入框：现状（已修引号） -->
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
          <!-- 字数提示 -->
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

    <!-- ===== 完整示例信弹窗 ===== -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="showDemo"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        @click.self="showDemo = false"
      >
        <div
          class="relative w-full max-w-lg bg-space-surface rounded-2xl border border-white/5 border-l-4 border-l-accent-gold shadow-2xl p-8 max-h-[82vh] overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <button
            @click="showDemo = false"
            class="absolute top-4 right-4 text-text-primary/40 hover:text-text-primary transition"
            aria-label="close"
          >
            <svg
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <h2 class="font-serif-jp text-2xl font-bold text-accent-gold mb-6">
            {{ sampleCopy.title }}
          </h2>

          <div
            class="font-serif-jp text-text-primary/90 leading-loose whitespace-pre-wrap text-base md:text-lg"
          >
            {{ sampleCopy.body }}
          </div>

          <button
            @click="goWrite"
            class="mt-8 w-full py-3 rounded-full border border-accent-gold text-accent-gold font-bold hover:bg-accent-gold/10 transition-all flex items-center justify-center gap-2"
          >
            <span>✨</span>
            <span>{{ sampleCopy.cta }}</span>
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
const router = useRouter();
const { t, locale } = useLocale();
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

// ===== 示例信状态 + 三语文案 + 滚动聚焦 =====
const showDemo = ref(false);
const regretInput = ref<HTMLTextAreaElement | null>(null);

const sampleCopy = computed(() => {
  const lang = locale.value; // 按你 locale 实际 key 调整，如 'ja'/'zh'/'en'
  if (lang === "zh" || lang === "cn") {
    return {
      previewLabel: "信件示例",
      previewLine:
        "人们总以为，没走的那条路上，铺着光溜溜的青石板，没有泥，也没有雨。",
      readFull: "阅读全文",
      title: "炉边的来信",
      body: `嘿，谢谢你，把那个「如果」讲给我听。

人们总以为，没走的那条路上，铺着光溜溜的青石板，没有泥，也没有雨。

可你知道吗，那条路上，也会下另一种雨。你现在扛着的这份重，那边的你，或许正以另一种方式，默默背着。

炉火在安静地噼啪作响。今夜，就在这里，歇一会儿也好。❤️`,
      cta: "我也要写一封",
    };
  }
  if (lang === "en") {
    return {
      previewLabel: "A sample letter",
      previewLine:
        "We imagine the road not taken is paved with smooth stones — no mud, no rain.",
      readFull: "Read the full letter",
      title: "A Letter from the Hearth",
      body: `Hey. Thank you for telling me that "what if".

We imagine the road not taken is paved with smooth stones — no mud, no rain.

But that road has its own rain, too. The weight you carry now, your other self may be carrying in a different shape.

The fire crackles softly. Tonight, you can rest here a little. ❤️`,
      cta: "Write me one too",
    };
  }
  // 默认 ja
  return {
    previewLabel: "手紙のサンプル",
    previewLine:
      "選ばなかった道の先には、光り輝く石畳が敷かれていると思いがちだ。泥もなく、雨もない、と。",
    readFull: "全文を読む",
    title: "炉辺からの手紙",
    body: `ねえ、その「もしも」を、少しだけ教えてくれたね。

選ばなかった道の先には、光り輝く石畳が敷かれていると思いがちだ。泥もなく、雨もない、と。

でもね、あの道にも、別の雨が降るんだよ。あなたが今抱えているこの重さを、あちらのあなたは、また別の形で抱えているかもしれない。

火が、静かに音を立てている。今夜はここで、少し休んでいってもいいんだよ。❤️`,
    cta: "私も手紙を書く",
  };
});

// 弹窗打开时锁背景滚动（SSR 安全）
watch(showDemo, (val) => {
  if (import.meta.client) {
    document.body.style.overflow = val ? "hidden" : "";
  }
});
onUnmounted(() => {
  if (import.meta.client) document.body.style.overflow = "";
});

// 点 CTA：关弹窗 → 平滑滚到输入框 → 聚焦
const goWrite = async () => {
  showDemo.value = false;
  await nextTick();
  const el = regretInput.value;
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => el.focus({ preventScroll: true }), 350);
};

// ===== 原有逻辑，未改动 =====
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
    if (response.isCrisis) {
      crisisMessage.value = response.content || "";
      return;
    }
    if (response.error) {
      alert(response.error);
      return;
    }
    if (response.id) {
      localStorage.removeItem("moshimo_form");
      router.push(`/result/${response.id}`);
    }
  } catch (error) {
    console.error("Submission failed:", error);
    alert("提交失败，请重试");
  } finally {
    isLoading.value = false;
  }
};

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
