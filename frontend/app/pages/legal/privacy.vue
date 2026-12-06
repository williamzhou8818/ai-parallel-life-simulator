<template>
  <div
    class="min-h-screen pt-32 pb-20 px-4 max-w-3xl mx-auto text-text-primary"
  >
    <h1
      class="text-3xl font-serif-jp font-bold text-accent-gold mb-8 border-b border-white/10 pb-4"
    >
      プライバシーポリシー
    </h1>

    <div class="space-y-6 text-sm leading-relaxed opacity-80">
      <section>
        <h2 class="text-lg font-bold text-white mb-2">1. 個人情報の収集</h2>
        <p>
          当社は、本サービスの利用において、ユーザーが入力した「後悔」「現状」「MBTI」等の情報（以下「入力データ」）を収集します。
        </p>
      </section>

      <section>
        <h2 class="text-lg font-bold text-white mb-2">2. データの利用目的</h2>
        <p>
          入力データは、AI による平行宇宙の物語生成のためにのみ使用されます。
        </p>
      </section>

      <section>
        <h2 class="text-lg font-bold text-white mb-2">3. データの削除と保持</h2>
        <p>
          当社は、ユーザーのプライバシーを最大限に尊重します。生成された物語の表示後、入力データは<strong
            class="text-accent-gold"
            >24時間以内にサーバーから完全に削除</strong
          >されます。また、これらのデータは AI
          モデルの学習や第三者への提供には決して使用されません。
        </p>
      </section>
    </div>

    <NuxtLink to="/" class="inline-block mt-12 text-accent-gold hover:underline"
      >← ホームへ戻る</NuxtLink
    >
  </div>
</template>
