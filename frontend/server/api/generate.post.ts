import { createClient } from "@supabase/supabase-js";
import Anthropic from "@anthropic-ai/sdk";
import { blockAPrompt } from "../prompts/blockA";
import { blockBPrompt } from "../prompts/blockB";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { regret, currentStatus, mbti, wuxing, type = "free", id } = body;

  // 🛡️ 后端字数拦截（防止恶意刷 Token）
  if (regret && regret.length > 1000) {
    throw createError({
      statusCode: 400,
      statusMessage: "Regret content too long",
    });
  }
  if (currentStatus && currentStatus.length > 1000) {
    throw createError({
      statusCode: 400,
      statusMessage: "Status content too long",
    });
  }
  if (wuxing && wuxing.length > 50) {
    throw createError({
      statusCode: 400,
      statusMessage: "Wuxing content too long",
    });
  }
  if (!regret || !currentStatus || !mbti) {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing required fields",
    });
  }

  // 🌍 语言检测函数
  function detectLanguage(text: string): "ja" | "zh" | "en" {
    if (/[\u3040-\u30FF]/.test(text)) return "ja"; // 假名 → 日文
    if (/[\u4E00-\u9FFF]/.test(text)) return "zh"; // 汉字 → 中文
    if (/[a-zA-Z]/.test(text)) return "en"; // 拉丁 → 英文
    return "ja"; // 兜底
  }

  const userInput = `${regret} ${currentStatus}`;
  const isPaid = type === "paid";

  // 🌍 语言检测：付费请求用前端传来的 lang，免费请求重新检测
  let lang: "ja" | "zh" | "en";
  if (isPaid && body.lang) {
    lang = body.lang as "ja" | "zh" | "en";
  } else {
    lang = detectLanguage(userInput);
  }

  // 🚨 危机关键词硬拦截（中日英三语）
  const CRISIS_KEYWORDS = [
    // 日文
    "死にたい",
    "消えたい",
    "いなくなりたい",
    "自殺",
    "殺したい",
    "終わらせたい",
    // 中文
    "想死",
    "不想活",
    "自杀",
    "结束生命",
    "活不下去",
    "去死",
    // 英文
    "kill myself",
    "suicide",
    "end my life",
    "want to die",
  ];

  if (
    CRISIS_KEYWORDS.some((keyword) => userInput.toLowerCase().includes(keyword))
  ) {
    const crisisMessages = {
      ja: "あなたのその重さを、一人にさせたくありません。今すぐ誰かに話したくてたまらないなら、よりそいホットライン（0120-279-338・24時間・無料）へ。あなたの言葉を、ただ静かに聞いてくれる場所です。",
      zh: "你现在的感受很重要，请不要独自承受。如果你在中国，可以拨打希望 24 小时热线：400-161-9995（24 小时免费）。你的话，有人愿意静静听。",
      en: "You don't have to carry this alone. If you're in the US, please call or text 988 (Suicide & Crisis Lifeline, 24/7, free). Someone is ready to listen.",
    };
    return {
      id: "crisis",
      content: crisisMessages[lang],
      isCrisis: true,
      lang,
    };
  }

  const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );

  const ip = getRequestIP(event, { xForwardedFor: true }) || "unknown";

  // 🛡️ IP 限流（只限制免费请求，付费用户绝不拦截）
  if (!isPaid) {
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const { count, error: countError } = await supabase
      .from("simulations")
      .select("*", { count: "exact", head: true })
      .eq("ip_address", ip)
      .gte("created_at", oneDayAgo)
      .in("status", ["free_generated", "pending"]);
    if (countError) {
      console.error("Rate limit check error:", countError);
    } else if (count && count > 0) {
      throw createError({
        statusCode: 429,
        statusMessage:
          "本日の無料推演回数は終了しました。明日再度お試し頂くか、完整版のロックを解除してください。",
      });
    }
  }

  // 1. 记录 ID：付费时复用前端传来的 id，免费时才新建
  let recordId: string;
  if (isPaid && id) {
    recordId = id; // ✅ 直接更新原行，不再 INSERT
  } else {
    const { data: record, error: insertError } = await supabase
      .from("simulations")
      .insert([
        {
          user_input: { regret, currentStatus, mbti, wuxing, lang }, // 🌍 存语言
          ip_address: ip,
          status: "pending",
        },
      ])
      .select()
      .single();

    if (insertError)
      throw createError({ statusCode: 500, statusMessage: "DB Error" });

    recordId = record.id;
  }

  // 2. 调用 AI
  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
    maxRetries: 3, // 🔥 强制重试 3 次（默认是 2 次），解决偶发网络抖动
    timeout: 120000, // 🔥 超时设为 120 秒（2 分钟），防止长文本生成被切断
    defaultHeaders: {
      "anthropic-workspace-id": process.env.ANTHROPIC_WORKSPACE_ID,
    },
  });

  const prompt = isPaid ? blockBPrompt : blockAPrompt;
  const model = isPaid ? "claude-sonnet-5-5" : "claude-haiku-5-5";
  const maxTokens = isPaid ? 3072 : 1024;

  // 🌍 语言指令（代码检测，不让 AI 猜）
  const langInstruction = {
    ja: "【出力言語：日本語】必ず日本語で手紙を書いてください。",
    zh: "【输出语言：中文】请用中文写这封信，不要翻译腔，像炉边老人讲故事一样自然温暖。",
    en: "【Output language: English】Write this letter in English, in a warm storyteller voice.",
  }[lang];

  try {
    const message = await anthropic.messages.create({
      model,
      max_tokens: maxTokens,
      thinking: (isPaid
        ? { type: "between_tools" }
        : { type: "disabled" }) as any,
      messages: [
        {
          role: "user",
          content: `${langInstruction}

【ユーザー情報】
- 後悔/選ばなかった道：${regret}
- 現在の状態：${currentStatus}
- MBTI: ${mbti}
- 五行の喜用：${wuxing || "不明"}

【タスク】
以下のシステム指示に従って、ユーザーへの手紙を生成してください。

【システム指示】
${prompt}
`,
        },
      ],
    });

    // 调试日志
    console.log("=== AI 返回块数量 ===", message.content.length);
    message.content.forEach((block, i) => {
      console.log(`块 ${i}: type=${block.type}`);
    });

    // 提取文本
    const textBlocks = message.content
      .filter((block) => block.type === "text")
      .map((block) => (block as any).text)
      .filter(Boolean);

    const generatedText =
      textBlocks.length > 0
        ? textBlocks.join("\n\n")
        : "平行宇宙の電波が弱いようです。少し時間をおいてもう一度お試しください...";

    console.log("✅ 提取文本长度:", generatedText.length);

    // 3. 更新数据库（写进同一行）
    const updateData: any = {
      status: isPaid ? "paid" : "free_generated",
    };
    if (isPaid) {
      updateData.block_b = generatedText;
      // ✅ 如果前端传了 sessionId，就存进去
      if (body.stripeSessionId) {
        updateData.stripe_session_id = body.stripeSessionId;
      }
    } else {
      updateData.block_a = generatedText;
    }

    await supabase.from("simulations").update(updateData).eq("id", recordId);

    return { id: recordId, content: generatedText, lang }; // 🌍 返回 lang 给前端
  } catch (aiError: any) {
    console.error("AI Error:", aiError);
    // 🔥 1. 删除这条 pending 记录，把免费额度还给用户
    await supabase.from("simulations").delete().eq("id", recordId);
    // 🔥 2. 返回失败信号，不返回 id，阻止前端跳转
    return {
      id: null,
      content: "",
      error: String(aiError?.message || aiError), // 🔥 改这里：返回真实错误信息, // 告诉前端这次失败了
      lang,
    };
  }
});
