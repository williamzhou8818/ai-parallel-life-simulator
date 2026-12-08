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

          <!-- 这里显示 AI 生成的 block_a -->
          <!-- whitespace-pre-wrap 保证 AI 的换行格式正确 -->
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

        <!-- ================= BLOCK B: 付费墙 (毛玻璃拦截) ================= -->
        <div
          class="bg-[#1e293b] rounded-2xl shadow-2xl border border-white/5 relative overflow-hidden min-h-[300px]"
        >
          <!-- 1. 底层：模糊的诱饵内容 -->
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
            <p class="text-gray-300 leading-relaxed">
              ここには、あなただけの物語が続いています。
              誰も知らない、あなたの本当の姿が。
            </p>
          </div>

          <!-- 2. 顶层：毛玻璃遮罩 + 解锁按钮 -->
          <div
            class="absolute inset-0 bg-[#0f172a]/80 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center z-10"
          >
            <!-- 锁图标 -->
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

            <!-- 标题：改成"继续读这封信" -->
            <h3 class="text-2xl font-bold text-white mb-2 font-serif">
              続きの手紙を読む
            </h3>

            <!-- 副标题：改成温暖描述 -->
            <p class="text-gray-400 text-sm mb-8 max-w-xs leading-relaxed">
              この手紙の続きには、あなただけの深い洞察と、<br />
              暖炉のそばで語るような温かい物語が待っています。
            </p>

            <!-- 解锁按钮：改成"300 日元继续阅读" -->
            <button
              class="group relative px-8 py-4 rounded-full font-bold text-gray-900 bg-gradient-to-r from-amber-400 to-amber-600 shadow-[0_0_20px_rgba(245,158,11,0.5)] hover:shadow-[0_0_30px_rgba(245,158,11,0.8)] hover:scale-105 transition-all duration-300 flex items-center gap-2 overflow-hidden"
            >
              <div
                class="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
              ></div>
              <span class="relative z-10 text-lg tracking-wide"
                >¥300 で続きを読む</span
              >
              <svg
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

            <!-- 支付方式 -->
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
const loading = ref(true);

onMounted(async () => {
  try {
    // 调用后端 API 获取数据
    const data = await $fetch<any>(`/api/result?id=${id}`);

    // 把 AI 生成的内容赋值给变量
    blockAContent.value = data.block_a || "手紙の内容が空です...";
  } catch (err) {
    console.error("Fetch error:", err);
    blockAContent.value =
      "手紙を読み込めませんでした。トップページからもう一度お試しください。";
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
/* 简单的淡入动画 */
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

/* 按钮扫光动画 */
@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}
</style>
