<!-- components/UniverseBackground.vue -->
<template>
  <div class="universe-bg" aria-hidden="true">
    <div class="orb orb-gold"></div>
    <div class="orb orb-purple"></div>
    <div class="orb orb-blue"></div>
  </div>
</template>

<style scoped>
.universe-bg {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}

.orb {
  position: absolute;
  border-radius: 9999px;
  filter: blur(90px);
}

/* 金色光晕 —— 主角，亮一点、大一点 */
.orb-gold {
  width: 550px;
  height: 550px;
  background: radial-gradient(
    circle,
    rgba(245, 158, 11, 0.45),
    transparent 70%
  );
  top: -8%;
  left: -8%;
  animation: drift-gold 16s ease-in-out infinite;
}

/* 紫色光晕 */
.orb-purple {
  width: 600px;
  height: 600px;
  background: radial-gradient(
    circle,
    rgba(139, 92, 246, 0.35),
    transparent 70%
  );
  bottom: -15%;
  right: -10%;
  animation: drift-purple 20s ease-in-out infinite;
}

/* 蓝色光晕（中间点缀） */
.orb-blue {
  width: 400px;
  height: 400px;
  background: radial-gradient(
    circle,
    rgba(56, 189, 248, 0.25),
    transparent 70%
  );
  top: 45%;
  left: 55%;
  animation: drift-blue 24s ease-in-out infinite;
}

/* 大幅漂浮，确保肉眼能看见"在动" */
@keyframes drift-gold {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(120px, 80px) scale(1.2);
  }
}
@keyframes drift-purple {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(-140px, -100px) scale(1.15);
  }
}
@keyframes drift-blue {
  0%,
  100% {
    transform: translate(-50%, 0) scale(1);
  }
  50% {
    transform: translate(-50%, -90px) scale(1.25);
  }
}
</style>
