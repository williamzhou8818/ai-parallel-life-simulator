<template>
  <div
    class="min-h-screen pt-32 pb-20 px-4 max-w-3xl mx-auto text-text-primary"
  >
    <h1
      class="text-3xl font-serif-jp font-bold text-accent-gold mb-8 border-b border-white/10 pb-4"
    >
      特定商取引法に基づく表記
    </h1>

    <div class="space-y-4 text-sm leading-relaxed opacity-80">
      <div
        class="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-white/5 pb-4"
      >
        <div class="font-bold text-white">販売業者</div>
        <div class="md:col-span-2">CandSystem (個人事業主)</div>
      </div>

      <div
        class="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-white/5 pb-4"
      >
        <div class="font-bold text-white">運営責任者</div>
        <div class="md:col-span-2">Li.Z</div>
      </div>

      <div
        class="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-white/5 pb-4"
      >
        <div class="font-bold text-white">所在地</div>
        <div class="md:col-span-2">東京都 (詳細は問い合わせにより開示)</div>
      </div>

      <div
        class="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-white/5 pb-4"
      >
        <div class="font-bold text-white">連絡先</div>
        <div class="md:col-span-2">
          <a
            href="mailto:customerservice@candsystem.com"
            class="text-accent-gold hover:underline"
          >
            customerservice@candsystem.com
          </a>
        </div>
      </div>

      <div
        class="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-white/5 pb-4"
      >
        <div class="font-bold text-white">販売価格</div>
        <div class="md:col-span-2">300円 / 回 (税込)</div>
      </div>

      <div
        class="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-white/5 pb-4"
      >
        <div class="font-bold text-white">商品代金以外の必要料金</div>
        <div class="md:col-span-2">なし（決済手数料は当社が負担）</div>
      </div>

      <div
        class="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-white/5 pb-4"
      >
        <div class="font-bold text-white">引き渡し時期</div>
        <div class="md:col-span-2">
          決済完了後、即時にコンテンツを提供いたします。
        </div>
      </div>

      <div
        class="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-white/5 pb-4"
      >
        <div class="font-bold text-white">支払方法</div>
        <div class="md:col-span-2">
          クレジットカード（Stripe による安全決済）
        </div>
      </div>

      <div
        class="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-white/5 pb-4"
      >
        <div class="font-bold text-white">返品・キャンセル</div>
        <div class="md:col-span-2">
          本サービスはデジタルコンテンツ（AI 生成文章）の性質上、<strong
            class="text-white"
            >生成後の返品・返金は原則として受け付けておりません。</strong
          >
          ただし、システムエラーによる未生成や重複課金が発生した場合は、メールにてご連絡ください。速やかに対応いたします。
        </div>
      </div>
    </div>

    <NuxtLink to="/" class="inline-block mt-12 text-accent-gold hover:underline"
      >← ホームへ戻る</NuxtLink
    >
  </div>
</template>
