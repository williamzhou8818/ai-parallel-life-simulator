<template>
  <div class="flex flex-col min-h-screen">
    <UniverseBackground />
    <!-- 顶部导航栏 -->
    <AppHeader />
    <main class="flex-1 w-full pt-24">
      <NuxtPage />
    </main>

    <AppFooter />
  </div>
</template>
