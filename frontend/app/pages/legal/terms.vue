<template>
  <div
    class="min-h-screen pt-32 pb-20 px-4 max-w-3xl mx-auto text-text-primary"
  >
    <h1
      class="text-3xl font-serif-jp font-bold text-accent-gold mb-8 border-b border-white/10 pb-4"
    >
      利用規約・免責事項
    </h1>
    <p class="text-xs text-text-primary opacity-50 mb-8">
      最終更新日：2026年12月8日
    </p>

    <div class="space-y-6 text-sm leading-relaxed opacity-80">
      <section>
        <h2 class="text-lg font-bold text-white mb-2">第1条（適用）</h2>
        <p>
          本利用規約は、Candsystem（以下「運営者」）が提供する「もしも /
          moshimo.studio」サービス（以下「本サービス」）の利用条件を定めるものです。
        </p>
      </section>

      <section>
        <h2 class="text-lg font-bold text-white mb-2">
          第2条（サービスの性質と免責）
        </h2>
        <p>
          本サービスは、AI 技術を用いた<strong class="text-accent-gold"
            >文学的・娯楽的なコンテンツの生成</strong
          >を目的としており、医療行為、心理診断、カウンセリング、法律・財務の専門的助言を提供するものではありません。
        </p>
        <p class="mt-2">
          本サービスの出力結果を、現実の意思決定、自己診断、または治療の根拠として使用しないでください。運営者は、本サービスの利用により生じたいかなる損害についても責任を負いません。
        </p>
      </section>

      <!-- 🚨 核心新增：生命危机免责 + 官方热线 -->
      <section class="bg-red-900/10 border border-red-500/20 rounded-lg p-4">
        <h2 class="text-lg font-bold text-red-400 mb-2">
          第3条（生命の危機と公的窓口）
        </h2>
        <p class="text-red-200/80">
          本サービスは<strong class="text-white"
            >危機介入ツールではありません</strong
          >。
          命に関わる強い苦しみ、自傷・他害の衝動、または緊急の心理的危機を感じている場合は、本サービスに依存せず、直ちに下記の公的相談窓口または緊急通報（119番）をご利用ください。
        </p>
        <ul class="list-disc pl-6 mt-3 space-y-1 text-red-100/90">
          <li>
            よりそいホットライン：<strong>0120-279-338</strong>（24時間・無料）
          </li>
          <li>
            #いのちSOS：<strong>0120-061-338</strong>（24時間365日・無料）
          </li>
          <li>こころの健康相談統一ダイヤル：<strong>0570-064-556</strong></li>
          <li>緊急時：<strong>119番</strong></li>
        </ul>
      </section>

      <section>
        <h2 class="text-lg font-bold text-white mb-2">
          第4条（AI 出力の限界）
        </h2>
        <p>
          本サービスは AI モデル（Anthropic
          Claude）を使用しており、出力内容の正確性、完全性、適切性を保証するものではありません。AI
          は誤った情報、偏見、または不適切な内容を生成する可能性があります。
        </p>
      </section>

      <section>
        <h2 class="text-lg font-bold text-white mb-2">第5条（禁止事項）</h2>
        <p>
          ユーザーは、本サービスの利用にあたり、法令に違反する行為、他者の権利を侵害する行為、公序良俗に反する行為、または本サービスの正常な運営を妨害する行為を行ってはなりません。
        </p>
      </section>

      <section>
        <h2 class="text-lg font-bold text-white mb-2">第6条（責任の限定）</h2>
        <p>
          法令により運営者の免責が認められない場合（運営者の故意または重大な過失による損害等）を除き、運営者は本サービスに関連して生じたいかなる損害についても責任を負いません。
        </p>
      </section>
    </div>

    <NuxtLink to="/" class="inline-block mt-12 text-accent-gold hover:underline"
      >← ホームへ戻る</NuxtLink
    >
  </div>
</template>
