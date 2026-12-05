<!-- pages/result/[id].vue -->
<template>
  <div class="min-h-screen flex flex-col items-center px-4 py-12 md:py-20">
    <div class="max-w-2xl w-full">
      <!-- ================= BLOCK A: 免费摘要 (仪式感展示) ================= -->
      <div class="text-center mb-12 animate-fade-in-up">
        <!-- 诗意标题 -->
        <h1
          class="font-serif-jp text-3xl md:text-4xl font-bold text-accent-gold mb-6 leading-tight"
        >
          未被推开的那扇深秋之门
        </h1>

        <!-- 感官场景 -->
        <p class="text-text-primary text-lg leading-relaxed opacity-90 mb-8">
          在那个时空的东京，你闻到的不是电车里的咖啡味，而是塞纳河畔潮湿的松节油香气。你刚刚完成了一幅画，手上还沾着颜料，窗外是蒙蒙细雨。
        </p>

        <!-- 悬念之问 (高亮) -->
        <p
          class="text-accent-gold font-serif-jp text-xl italic border-l-4 border-accent-gold/30 pl-4 text-left md:text-center md:border-l-0 md:pl-0"
        >
          “然而，当那通改变一切的电话在深夜响起时，你才意识到，自由的代价，远比想象中沉重……”
        </p>
      </div>

      <!-- 优雅的分割线 -->
      <div
        class="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-12"
      ></div>

      <!-- ================= BLOCK B: 付费墙 (毛玻璃拦截) ================= -->
      <div
        class="bg-space-surface rounded-2xl shadow-2xl border border-white/5 relative overflow-hidden min-h-[300px]"
      >
        <!-- 1. 底层：模糊的诱饵内容 (让用户知道下面有东西) -->
        <div
          class="p-8 space-y-4 blur-[4px] select-none opacity-30 pointer-events-none"
        >
          <h3 class="text-xl font-bold text-text-primary">
            完整剧本：巴黎的雨季
          </h3>
          <p class="text-text-primary leading-relaxed">
            你搬进了蒙马特高地的一间阁楼，虽然寒冷，但每天都能看到日出。你遇到了一个同样迷茫的画家...
          </p>
          <p class="text-text-primary leading-relaxed">
            心理镜像：作为
            ENFP，你当下的内耗，或许正是因为现实的水泥森林，暂时困住了你内心那棵渴望伸展的树。
          </p>
          <p class="text-text-primary leading-relaxed">
            时空回音：就像作家村上春树曾在《挪威的森林》中所隐喻的，失去与未选择，本身就是塑造我们当下轮廓的凿子。
          </p>
          <p class="text-text-primary leading-relaxed">
            这里还有更多的文字用来填充高度，让模糊效果看起来更真实，像是一篇长文...
          </p>
          <p class="text-text-primary leading-relaxed">更多文字...</p>
        </div>

        <!-- 2. 顶层：毛玻璃遮罩 + 解锁按钮 (绝对定位覆盖在上面) -->
        <div
          class="absolute inset-0 bg-space-bg/80 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center z-10"
        >
          <!-- 锁图标 -->
          <div class="mb-6 p-4 rounded-full bg-white/5 border border-white/10">
            <svg
              class="w-8 h-8 text-accent-gold"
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

          <h3 class="text-2xl font-bold text-text-primary mb-2 font-serif-jp">
            解锁完整人生剧本
          </h3>
          <p class="text-text-primary opacity-70 text-sm mb-8 max-w-xs">
            包含完整叙事推演、深度心理镜像分析与时空回音
          </p>

          <!-- 解锁按钮 (最终优化版：自带发光与渐变) -->
          <button
            class="group relative px-8 py-4 rounded-full font-bold text-gray-900 bg-gradient-to-r from-amber-400 to-amber-600 shadow-[0_0_20px_rgba(245,158,11,0.5)] hover:shadow-[0_0_30px_rgba(245,158,11,0.8)] hover:scale-105 transition-all duration-300 flex items-center gap-2 overflow-hidden"
          >
            <!-- 扫光效果层 -->
            <div
              class="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
            ></div>

            <!-- 按钮文字与图标 -->
            <span class="relative z-10 text-lg tracking-wide"
              >支付 ¥300 立即解锁</span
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
          <p class="mt-4 text-xs text-text-primary opacity-40">
            支持 Apple Pay / 信用卡 · 安全支付
          </p>
        </div>
      </div>

      <!-- 底部链接 -->
      <div class="mt-12 text-center">
        <NuxtLink
          to="/"
          class="text-text-primary opacity-60 hover:opacity-100 hover:text-accent-gold transition-colors text-sm flex items-center justify-center gap-1"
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
          重新推演
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
// 这里以后会用来获取 ID: route.params.id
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
</style>
