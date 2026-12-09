<!-- pages/result/[id].vue -->
<template>
  <div
    class="min-h-screen flex flex-col items-center px-4 py-12 md:py-20 bg-[#0f172a] text-white"
  >
    <div class="max-w-2xl w-full">
      <!-- 1. Loading 状态 -->
      <div v-if="loading" class="text-center py-20 animate-fade-in-up">
        <div
          class="inline-block w-8 h-8 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mb-4"
        ></div>
        <p class="text-xl text-amber-400/80 font-serif">
          平行宇宙から手紙を受信中...
        </p>
        <p class="text-sm text-gray-500 mt-2">
          AI が暖炉のそばであなたへの手紙を書いています
        </p>
      </div>

      <!-- 2. 内容区域 -->
      <div v-else class="animate-fade-in-up">
        <!-- ================= BLOCK A: AI 生成的免费信 ================= -->
        <div
          class="mb-12 bg-[#1e293b]/50 p-8 rounded-2xl border border-white/5 shadow-lg"
        >
          <h1
            class="font-serif text-3xl font-bold text-amber-400 mb-8 text-center"
          >
            暖炉のそばからの手紙
          </h1>
          <div
            class="text-lg leading-relaxed text-gray-200 font-serif whitespace-pre-wrap"
          >
            {{ blockAContent }}
          </div>
        </div>

        <!-- 优雅的分割线 -->
        <div
          class="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-12"
        ></div>

        <!-- ================= BLOCK B: 已付费 → 显示真内容 ================= -->
        <div
          v-if="isPaid"
          class="bg-[#1e293b]/50 p-8 rounded-2xl border border-amber-400/20 shadow-lg"
        >
          <h1
            class="font-serif text-3xl font-bold text-amber-400 mb-8 text-center"
          >
            続きの手紙
          </h1>
          <div
            v-if="unlocking"
            class="text-center py-10 text-gray-400 font-serif"
          >
            続きを書いています...
          </div>
          <div
            v-else
            class="text-lg leading-relaxed text-gray-200 font-serif whitespace-pre-wrap"
          >
            {{ blockBContent }}
          </div>
        </div>

        <!-- ================= BLOCK B: 未付费 → 付费墙 ================= -->
        <div
          v-else
          class="bg-[#1e293b] rounded-2xl shadow-2xl border border-white/5 relative overflow-hidden min-h-[300px]"
        >
          <!-- 底层：模糊诱饵 -->
          <div
            class="p-8 space-y-4 blur-[4px] select-none opacity-30 pointer-events-none"
          >
            <h3 class="text-xl font-bold text-white">続きの手紙</h3>
            <p class="text-gray-300 leading-relaxed">
              もし、あの時あなたが選んだ道が、本当に正しかったとしたら。
              その先には、どんな風景が広がっていたのでしょうか。
            </p>
            <p class="text-gray-300 leading-relaxed">
              あなたの内なる子供が、ずっと言いたかったこと。
              それが今、暖炉のそばでようやく口を開こうとしています。
            </p>
            <p class="text-gray-300 leading-relaxed">
              五行の知恵が、あなたの「今」にどう応えるか。
              木と火のエネルギーが、あなたの次の一歩をどう照らすか。
            </p>
          </div>

          <!-- 顶层：毛玻璃遮罩 + 解锁按钮 -->
          <div
            class="absolute inset-0 bg-[#0f172a]/80 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center z-10"
          >
            <div
              class="mb-6 p-4 rounded-full bg-white/5 border border-white/10"
            >
              <svg
                class="w-8 h-8 text-amber-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                ></path>
              </svg>
            </div>

            <h3 class="text-2xl font-bold text-white mb-2 font-serif">
              続きの手紙を読む
            </h3>
            <p class="text-gray-400 text-sm mb-8 max-w-xs leading-relaxed">
              この手紙の続きには、あなただけの深い洞察と、<br />
              暖炉のそばで語るような温かい物語が待っています。
            </p>

            <!-- 解锁按钮：绑定支付 -->
            <button
              @click="handlePayment"
              :disabled="isPaying"
              class="group relative px-8 py-4 rounded-full font-bold text-gray-900 bg-gradient-to-r from-amber-400 to-amber-600 shadow-[0_0_20px_rgba(245,158,11,0.5)] hover:shadow-[0_0_30px_rgba(245,158,11,0.8)] hover:scale-105 disabled:opacity-60 disabled:cursor-wait transition-all duration-300 flex items-center gap-2 overflow-hidden"
            >
              <div
                class="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
              ></div>
              <span
                v-if="isPaying"
                class="relative z-10 w-5 h-5 border-2 border-gray-900 border-t-transparent rounded-full animate-spin"
              ></span>
              <span v-else class="relative z-10 text-lg tracking-wide">
                ¥300 で続きを読む
              </span>
              <svg
                v-if="!isPaying"
                class="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2.5"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                ></path>
              </svg>
            </button>

            <p class="mt-4 text-xs text-gray-500">
              Apple Pay / クレジットカード対応・安全決済
            </p>
          </div>
        </div>

        <!-- 底部链接 -->
        <div class="mt-12 text-center">
          <NuxtLink
            to="/"
            class="text-gray-400 hover:text-amber-400 transition-colors text-sm flex items-center justify-center gap-1"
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
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              ></path>
            </svg>
            もう一度推演する
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";

const route = useRoute();
const id = route.params.id as string;

const blockAContent = ref("");
const blockBContent = ref("");
const loading = ref(true);
const isPaid = ref(false);
const isPaying = ref(false);
const unlocking = ref(false);

// 读取后端存的 user_input（用于 paid 时重新生成 Block B）
let userInputCache: any = null;

onMounted(async () => {
  try {
    const data = await $fetch<any>(`/api/result?id=${id}`);
    blockAContent.value = data.block_a || "手紙の内容が空です...";
    userInputCache = data.user_input;

    // 🚨 支付成功回来：解锁 Block B
    if (route.query.paid === "true") {
      isPaid.value = true;
      await unlockBlockB();
    }
  } catch (err) {
    console.error("Fetch error:", err);
    blockAContent.value =
      "手紙を読み込めませんでした。トップページからもう一度お試しください。";
  } finally {
    loading.value = false;
  }
});

// 点击付费 → 调后端拿 Stripe 收银台地址 → 直接跳转
const handlePayment = async () => {
  isPaying.value = true;
  try {
    const { url } = await $fetch<{ url: string }>("/api/create-checkout", {
      method: "POST",
      body: { simulationId: id },
    });
    if (url) {
      window.location.href = url; // 跳转 Stripe 托管收银台
    } else {
      alert("支払いリンクを作成できませんでした");
      isPaying.value = false;
    }
  } catch (err) {
    console.error("Payment error:", err);
    alert("支払い処理に失敗しました");
    isPaying.value = false;
  }
};

// 解锁 Block B（调用后端 type=paid 生成）
const unlockBlockB = async () => {
  if (!userInputCache) return;
  unlocking.value = true;
  try {
    const res = await $fetch<any>("/api/generate", {
      method: "POST",
      body: { ...userInputCache, type: "paid", id }, // ⭐ 加上 id
    });
    blockBContent.value = res.content || "続きを読み込めませんでした...";
    if (res.error) console.error("Block B 后端错误:", res.error); // 调试用
  } catch (err) {
    console.error("Unlock error:", err);
    blockBContent.value =
      "続きを読み込めませんでした。時間をおいてお試しください。";
  } finally {
    unlocking.value = false;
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
@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}
</style>
