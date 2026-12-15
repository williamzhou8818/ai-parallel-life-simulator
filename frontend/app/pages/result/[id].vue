<!-- pages/result/[id].vue -->
<template>
  <div
    class="min-h-screen flex flex-col items-center px-4 py-12 md:py-20 bg-[#0f172a] text-white"
  >
    <div class="max-w-2xl w-full">
      <!-- 1. Loading -->
      <div v-if="loading" class="text-center py-20 animate-fade-in-up">
        <div
          class="inline-block w-8 h-8 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mb-4"
        ></div>
        <p class="text-xl text-amber-400/80 font-serif">
          {{ ui.loadingTitle }}
        </p>
        <p class="text-sm text-gray-500 mt-2">
          {{ ui.loadingDesc }}
        </p>
      </div>

      <!-- 2. 内容 -->
      <div v-else class="animate-fade-in-up space-y-8">
        <!-- ===== BLOCK A ===== -->
        <div
          class="bg-[#1e293b]/50 p-8 md:p-10 rounded-2xl border-l-4 border-amber-400/50 shadow-lg"
        >
          <div class="flex items-center gap-3 mb-6">
            <svg
              class="w-6 h-6 text-amber-400"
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
            <h1 class="font-serif text-2xl font-bold text-amber-400">
              {{ ui.letterTitle }}
            </h1>
          </div>
          <div
            class="text-lg leading-loose text-gray-200 font-serif whitespace-pre-wrap"
          >
            {{ blockAContent }}
          </div>
          <div class="mt-8 flex flex-col items-center gap-2">
            <button
              @click="copyLink"
              class="px-5 py-2.5 rounded-full border border-amber-400/40 text-amber-400 hover:bg-amber-400/10 transition-all flex items-center gap-2 text-sm"
            >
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
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
              {{ copied ? ui.copied : ui.copyLink }}
            </button>
            <p class="text-xs text-gray-500 text-center">{{ ui.copyHint }}</p>
          </div>
        </div>

        <!-- ===== BLOCK B 已付费/已领取 ===== -->
        <div
          v-if="isPaid"
          class="bg-[#1e293b]/50 p-8 md:p-10 rounded-2xl border-l-4 border-amber-400 shadow-lg animate-fade-in-up"
        >
          <div
            v-if="justUnlocked"
            class="mb-6 p-4 bg-amber-400/10 border border-amber-400/30 rounded-lg text-center"
          >
            <p class="text-amber-400 font-bold">{{ ui.unlocked }}</p>
            <p class="text-sm text-gray-400 mt-1">{{ ui.unlockedDesc }}</p>
          </div>

          <div class="flex items-center gap-3 mb-6">
            <svg
              class="w-6 h-6 text-amber-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
            <h1 class="font-serif text-2xl font-bold text-amber-400">
              {{ ui.continuationTitle }}
            </h1>
          </div>

          <div
            v-if="unlocking"
            class="text-center py-10 text-gray-400 font-serif"
          >
            <div
              class="inline-block w-6 h-6 border-2 border-amber-400 border-t-transparent rounded-full animate-spin mb-3"
            ></div>
            <p>{{ ui.writing }}</p>
          </div>

          <div v-else class="space-y-4">
            <template v-for="(part, i) in blockBParts" :key="i">
              <p
                v-if="part.type === 'text'"
                class="text-lg leading-loose text-gray-200 font-serif whitespace-pre-wrap"
              >
                {{ part.value }}
              </p>
              <img
                v-else
                :src="part.src"
                :alt="part.alt"
                loading="lazy"
                class="mx-auto my-6 w-full rounded-xl border border-amber-400/20 shadow-lg"
              />
            </template>
          </div>
        </div>

        <!-- ===== BLOCK B 付费墙 ===== -->
        <div
          v-else
          class="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#1e293b] to-[#0f172a] shadow-2xl"
        >
          <div
            class="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.15),transparent_70%)] pointer-events-none"
          ></div>

          <div
            class="relative p-6 md:p-10 flex flex-col items-center text-center"
          >
            <div class="relative mb-5">
              <div
                class="w-16 h-16 rounded-full bg-amber-400/10 border border-amber-400/30 flex items-center justify-center"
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
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <span
                class="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#0f172a] border border-amber-400/40 flex items-center justify-center"
              >
                <svg
                  class="w-3.5 h-3.5 text-amber-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </span>
            </div>

            <h2
              class="font-serif text-2xl md:text-3xl font-bold text-white mb-2"
            >
              {{ ui.paywallTitle }}
            </h2>
            <p
              class="text-sm md:text-base text-gray-400 max-w-md leading-relaxed mb-7"
            >
              {{ ui.paywallDesc }}
            </p>

            <!-- 🔥 同胞福利邮箱领取区 (中文用户 或 大陆IP 显示) -->
            <div
              v-if="letterLang === 'zh' || isChinaIp"
              class="w-full max-w-md mb-6 space-y-4"
            >
              <div
                class="bg-amber-400/10 border border-amber-400/30 rounded-xl p-5 text-center"
              >
                <p class="text-amber-400 font-bold text-sm mb-2">🎁 同胞福利</p>
                <p class="text-xs text-gray-400 mb-3">
                  填写邮箱，即可免费领取完整续篇（每天限一次）
                </p>

                <input
                  v-model="email"
                  type="email"
                  placeholder="请输入您的邮箱地址"
                  class="w-full px-4 py-2.5 rounded-lg bg-[#0f172a] border border-white/10 text-white text-sm focus:outline-none focus:border-amber-400 mb-3 placeholder-gray-600"
                />

                <button
                  @click="handleEmailUnlock"
                  :disabled="isEmailLoading || !email"
                  class="w-full px-6 py-2.5 rounded-full font-bold text-gray-900 bg-gradient-to-r from-amber-400 to-amber-500 hover:brightness-110 disabled:opacity-50 disabled:cursor-wait transition-all flex items-center justify-center gap-2"
                >
                  <span
                    v-if="isEmailLoading"
                    class="w-4 h-4 border-2 border-gray-900 border-t-transparent rounded-full animate-spin"
                  ></span>
                  <span v-else>免费领取续篇</span>
                </button>

                <p v-if="emailError" class="text-xs text-red-400 mt-2">
                  {{ emailError }}
                </p>
              </div>
            </div>

            <!-- 价值清单 -->
            <div
              class="w-full max-w-md bg-white/[0.03] border border-white/5 rounded-xl p-5 text-left mb-6"
            >
              <p
                class="text-xs uppercase tracking-widest text-amber-400/80 font-bold mb-3"
              >
                {{ ui.includesTitle }}
              </p>
              <ul class="space-y-3 text-sm text-gray-300">
                <li class="flex items-start gap-3">
                  <svg
                    class="w-4 h-4 text-amber-400 mt-0.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span v-html="ui.includes1"></span>
                </li>
                <li class="flex items-start gap-3">
                  <svg
                    class="w-4 h-4 text-amber-400 mt-0.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span v-html="ui.includes2"></span>
                </li>
                <li class="flex items-start gap-3">
                  <svg
                    class="w-4 h-4 text-amber-400 mt-0.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span v-html="ui.includes3"></span>
                </li>
                <li class="flex items-start gap-3">
                  <svg
                    class="w-4 h-4 text-amber-400 mt-0.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span v-html="ui.includes4"></span>
                </li>
              </ul>
            </div>

            <!-- CTA (Stripe) - 非中文 且 非大陆IP 才显示 -->
            <div
              v-if="letterLang !== 'zh' && !isChinaIp"
              class="w-full max-w-md"
            >
              <button
                @click="handlePayment"
                :disabled="isPaying"
                class="group relative w-full px-8 py-4 rounded-full font-bold text-gray-900 bg-gradient-to-r from-amber-400 to-amber-500 shadow-[0_0_24px_rgba(245,158,11,0.45)] hover:shadow-[0_0_36px_rgba(245,158,11,0.7)] hover:brightness-110 active:scale-[0.98] disabled:opacity-60 disabled:cursor-wait transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden"
              >
                <span
                  v-if="isPaying"
                  class="w-5 h-5 border-2 border-gray-900 border-t-transparent rounded-full animate-spin"
                ></span>
                <span v-else class="text-lg tracking-wide">{{ ui.cta }}</span>
                <svg
                  v-if="!isPaying"
                  class="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2.5"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>

              <div class="mt-4 flex flex-col items-center gap-1.5">
                <p class="text-xs text-gray-500">{{ ui.trustLine1 }}</p>
                <p class="text-xs text-gray-600 flex items-center gap-1.5">
                  <svg
                    class="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                  {{ ui.trustLine2 }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- 底部 CTA -->
        <div class="mt-12 flex flex-col sm:flex-row gap-3 justify-center">
          <NuxtLink
            to="/"
            class="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-amber-400 transition-all duration-300 flex items-center justify-center gap-2"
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
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            {{ ui.again }}
          </NuxtLink>
          <button
            @click="shareResult"
            class="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-amber-400 transition-all duration-300 flex items-center justify-center gap-2"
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
                d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
              />
            </svg>
            {{ ui.share }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";

const route = useRoute();
const id = route.params.id as string;

const blockAContent = ref("");
const blockBContent = ref("");
const loading = ref(true);
const isPaid = ref(false);
const isPaying = ref(false);
const unlocking = ref(false);
const justUnlocked = ref(false);
const letterLang = ref<"ja" | "zh" | "en">("ja");
const isChinaIp = ref(false); // 🔥 新增：大陆 IP 标记

// 🔥 邮箱领取相关状态
const email = ref("");
const isEmailLoading = ref(false);
const emailError = ref("");

let userInputCache: any = null;

const UI = {
  ja: {
    loadingTitle: "平行宇宙から手紙を受信中...",
    loadingDesc: "AI が暖炉のそばであなたへの手紙を書いています",
    letterTitle: "暖炉のそばからの手紙",
    unlocked: "封印が解かれました",
    unlockedDesc: "続きの手紙をお楽しみください",
    continuationTitle: "続きの手紙",
    writing: "続きを書いています...",
    paywallTitle: "この手紙には、まだ続きがあります",
    paywallDesc:
      "暖炉のそばで、あなただけの深い洞察と温かい物語を、もう少しだけお話ししましょう。",
    includesTitle: "続きに含まれるもの",
    includes1:
      "<strong class='text-white'>平行宇宙の完全な物語</strong> — 選ばなかった道の先にある人生",
    includes2:
      "<strong class='text-white'>内なる子供の声</strong> — 後悔の奥にある「本当の願い」",
    includes3:
      "<strong class='text-white'>五行の知恵</strong> — 木と火があなたの次の一歩をどう照らすか",
    includes4:
      "<strong class='text-white'>時空回音</strong> — 過去の選択が今のあなたをどう形作ったか",
    previewLabel: "冒頭の一部：",
    previewText:
      "「あなたが『無能だ』と感じているのは、本当に無能だからではありません。完璧を求めすぎるから、少しの失敗も自分を責めてしまうんです。その奥には、『ちゃんとやってきたことを、わかってほしい』と願う、小さな子供がいます……」",
    previewHint: "続きは",
    previewStats: "約 800 文字 · 4 つの洞察",
    previewStatsEnd: "が待っています",
    cta: "¥150 で封印を解く",
    trustLine1: "自販機のドリンクより安い · 決済後、即時に開封",
    trustLine2: "Apple Pay / クレジットカード · Stripe 安全決済",
    again: "もう一度推演する",
    share: "この手紙をシェアする",
    shareTitle: "もしも - 平行宇宙からの手紙",
    shareText:
      "平行宇宙から、炉辺の老人が『私』に手紙をくれました。あなたの並行宇宙はどうしてる？",
    empty: "手紙の内容が空です...",
    fetchError:
      "手紙を読み込めませんでした。トップページからもう一度お試しください。",
    payLinkError: "支払いリンクを作成できませんでした",
    payError: "支払い処理に失敗しました",
    unlockError: "続きを読み込めませんでした...",
    unlockErrorRetry:
      "続きを読み込めませんでした。時間をおいてお試しください。",
    copyLink: "この手紙の専用リンクをコピー",
    copyHint:
      "ブックマークするか、自分のファイル転送助手に送っておくと安心です",
    copied: "コピーしました ✓",
  },
  zh: {
    loadingTitle: "正在接收来自平行宇宙的信...",
    loadingDesc: "AI 正在炉边为你写信",
    letterTitle: "炉边的来信",
    unlocked: "封印已解开",
    unlockedDesc: "请继续阅读续篇",
    continuationTitle: "续篇",
    writing: "正在书写续篇...",
    paywallTitle: "这封信，还有续篇",
    paywallDesc: "在炉火旁，让我再多讲一些只属于你的故事与领悟。",
    includesTitle: "续篇包含",
    includes1:
      "<strong class='text-white'>平行宇宙的完整故事</strong> — 那条没选的路，后来怎样了",
    includes2:
      "<strong class='text-white'>内心小孩的声音</strong> — 后悔背后「真正的愿望」",
    includes3:
      "<strong class='text-white'>五行智慧</strong> — 木与火，如何照看你下一步",
    includes4:
      "<strong class='text-white'>时空回音</strong> — 过去的选择如何塑造了现在的你",
    previewLabel: "开头预览：",
    previewText:
      "「你觉得自己『无能』，并不是真的无能。只是你对自己要求太高，连一点小失败都要责备自己。在那之下，藏着一个小小的孩子，他只想被理解——『我已经做得很好了，希望你能看到』……」",
    previewHint: "续篇还有",
    previewStats: "约 800 字 · 4 段洞察",
    previewStatsEnd: "等你开启",
    cta: "¥150 解锁续篇",
    trustLine1: "比自动贩卖机的饮料还便宜 · 支付后立即解锁",
    trustLine2: "Apple Pay / 信用卡 · Stripe 安全支付",
    again: "再推演一次",
    share: "分享这封信",
    shareTitle: "もしも - 来自平行宇宙的信",
    shareText:
      "我收到一封来自平行宇宙的信，炉边老人写给『我』的。你也来测测你的平行宇宙在干嘛？",
    empty: "信的内容为空...",
    fetchError: "无法加载信件。请从首页重新尝试。",
    payLinkError: "无法创建支付链接",
    payError: "支付处理失败",
    unlockError: "无法加载续篇...",
    unlockErrorRetry: "无法加载续篇。请稍后再试。",
    copyLink: "复制这封信的专属链接",
    copyHint: "请收藏此链接，或发给自己的文件传输助手，以免丢失",
    copied: "已复制 ✓",
  },
  en: {
    loadingTitle: "Receiving a letter from the parallel universe...",
    loadingDesc: "AI is writing your letter by the fireplace",
    letterTitle: "A Letter by the Fireplace",
    unlocked: "The seal has been lifted",
    unlockedDesc: "Enjoy the continuation",
    continuationTitle: "Continuation",
    writing: "Writing the continuation...",
    paywallTitle: "This letter has a continuation",
    paywallDesc:
      "By the fire, I would love to share a little more — just for you.",
    includesTitle: "What the continuation holds",
    includes1:
      "<strong class='text-white'>The full parallel-universe story</strong> — the life on the road not taken",
    includes2:
      "<strong class='text-white'>Your inner child's voice</strong> — the real wish behind the regret",
    includes3:
      "<strong class='text-white'>Five-element wisdom</strong> — how wood and fire guide your next step",
    includes4:
      "<strong class='text-white'>Echoes of time</strong> — how past choices shaped who you are",
    previewLabel: "A glimpse of the opening:",
    previewText:
      "\"You feel 'incompetent' not because you are, but because you hold yourself to impossible standards. Every small failure becomes self-blame. Beneath it all is a small child who just wants to be seen — 'I've done my best, I wish you could see that'...\"",
    previewHint: "The continuation holds",
    previewStats: "~800 words · 4 insights",
    previewStatsEnd: "waiting for you",
    cta: "Unlock for ¥150",
    trustLine1:
      "Cheaper than a vending machine drink · Instant access after payment",
    trustLine2: "Apple Pay / Credit Card · Secure Stripe checkout",
    again: "Try another reading",
    share: "Share this letter",
    shareTitle: "Moshimo - A Letter from the Parallel Universe",
    shareText:
      "I got a letter from a parallel universe — written to me by the old man by the fire. Want to see yours?",
    empty: "The letter is empty...",
    fetchError:
      "Could not load the letter. Please try again from the homepage.",
    payLinkError: "Could not create payment link",
    payError: "Payment failed",
    unlockError: "Could not load the continuation...",
    unlockErrorRetry:
      "Could not load the continuation. Please try again later.",
    copyLink: "Copy this letter's link",
    copyHint: "Bookmark it or send it to yourself so you don't lose it",
    copied: "Copied ✓",
  },
} as const;

const ui = computed(() => UI[letterLang.value]);
const stripeSessionId = ref<string | null>(null);
const copied = ref(false);

const blockBParts = computed(() => {
  if (!blockBContent.value) return [];
  return blockBContent.value
    .split(/(\{\{img1\}\}|\{\{img2\}\})/)
    .filter((s) => s !== "")
    .map((s) => {
      if (s === "{{img1}}")
        return {
          type: "img",
          src: "/images/blockb-fireplace.webp",
          alt: "炉边老人",
        };
      if (s === "{{img2}}")
        return {
          type: "img",
          src: "/images/blockb-clockmaker.webp",
          alt: "修钟匠人",
        };
      return { type: "text", value: s.trim() };
    });
});

onMounted(async () => {
  try {
    const data = await $fetch<any>(`/api/result?id=${id}`);
    blockAContent.value = data.block_a || ui.value.empty;
    userInputCache = data.user_input;
    isChinaIp.value = data.is_china_ip || false; // 🔥 新增：接收大陆 IP 标记
    if (
      data.user_input?.lang &&
      ["ja", "zh", "en"].includes(data.user_input.lang)
    ) {
      letterLang.value = data.user_input.lang;
    }
    if (route.query.paid === "true" && route.query.session_id) {
      await $fetch("/api/verify-payment", {
        query: {
          session_id: route.query.session_id as string,
          simulation_id: id,
        },
      });
      isPaid.value = true;
      justUnlocked.value = true;
      await unlockBlockB();
      setTimeout(() => (justUnlocked.value = false), 3000);
    }
  } catch (err) {
    console.warn("Payment verification failed");
    blockAContent.value = ui.value.fetchError;
  } finally {
    loading.value = false;
  }
});

const handlePayment = async () => {
  isPaying.value = true;
  try {
    const { url, sessionId } = await $fetch<{ url: string; sessionId: string }>(
      "/api/create-checkout",
      { method: "POST", body: { simulationId: id } },
    );
    if (url && sessionId) {
      stripeSessionId.value = sessionId;
      window.location.href = url;
    } else {
      alert(ui.value.payLinkError);
      isPaying.value = false;
    }
  } catch (err) {
    console.error("Payment error:", err);
    alert(ui.value.payError);
    isPaying.value = false;
  }
};

// 🔥 邮箱领取逻辑
const handleEmailUnlock = async () => {
  if (!email.value) return;
  isEmailLoading.value = true;
  emailError.value = "";
  try {
    const res = await $fetch<any>("/api/generate", {
      method: "POST",
      body: { ...userInputCache, type: "free", id, email: email.value },
    });
    if (res.content) {
      blockBContent.value = res.content;
      isPaid.value = true;
      justUnlocked.value = true;
      setTimeout(() => (justUnlocked.value = false), 3000);
    }
  } catch (err: any) {
    if (err.statusCode === 409) {
      emailError.value =
        err.statusMessage || "该邮箱今天已领取过，明天再来哦！";
    } else {
      emailError.value = "领取失败，请稍后再试";
    }
  } finally {
    isEmailLoading.value = false;
  }
};

const unlockBlockB = async () => {
  if (!userInputCache) return;
  unlocking.value = true;
  try {
    const res = await $fetch<any>("/api/generate", {
      method: "POST",
      body: { ...userInputCache, type: "paid", id },
    });
    blockBContent.value = res.content || ui.value.unlockError;
    if (res.error) console.error("Block B 后端错误:", res.error);
  } catch (err) {
    console.error("Unlock error:", err);
    blockBContent.value = ui.value.unlockErrorRetry;
  } finally {
    unlocking.value = false;
  }
};

const shareResult = async () => {
  const url = window.location.href;
  const shareData = {
    title: ui.value.shareTitle,
    text: ui.value.shareText,
    url,
  };
  try {
    if (navigator.share) await navigator.share(shareData);
    else {
      await navigator.clipboard.writeText(`${ui.value.shareText}\n\n${url}`);
      alert(ui.value.copied);
    }
  } catch (err) {
    console.error("Share error:", err);
  }
};

const copyLink = async () => {
  const url = window.location.href;
  try {
    await navigator.clipboard.writeText(url);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = url;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }
  copied.value = true;
  setTimeout(() => (copied.value = false), 3000);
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
