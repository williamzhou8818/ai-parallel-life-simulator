import { createClient } from "@supabase/supabase-js";
import Anthropic from "@anthropic-ai/sdk";
import { blockAPrompt } from "../prompts/blockA";
import { blockBPrompt } from "../prompts/blockB";

// 🔥 DeepSeek 调用函数
// 🔧 改动①：函数签名加 model 参数，不再写死
async function callDeepSeek(messages: any[], maxTokens: number, model: string) {
  const res = await fetch("https://api.deepseek.com/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      model, // 🔧 改动①：用传进来的 model
      messages,
      temperature: 0.8,
      max_tokens: maxTokens,
      stream: false,
      enable_thinking: false,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`DeepSeek API Error ${res.status}: ${errText}`);
  }

  const data = await res.json();
  return data.choices[0].message.content;
}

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
    if (/[\u3040-\u30FF]/.test(text)) return "ja";
    if (/[\u4E00-\u9FFF]/.test(text)) return "zh";
    if (/[a-zA-Z]/.test(text)) return "en";
    return "ja";
  }

  const userInput = `${regret} ${currentStatus}`;
  const isPaid = type === "paid";

  let lang: "ja" | "zh" | "en";
  if (isPaid && body.lang) {
    lang = body.lang as "ja" | "zh" | "en";
  } else {
    lang = detectLanguage(userInput);
  }

  // 🚨 危机关键词硬拦截（中日英三语）
  const CRISIS_KEYWORDS = [
    "死にたい",
    "消えたい",
    "いなくなりたい",
    "自殺",
    "殺したい",
    "終わらせたい",
    "想死",
    "不想活",
    "自杀",
    "结束生命",
    "活不下去",
    "去死",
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

  // 🔥 IP 分流依据
  // 🔥 改动：只要是中国 IP，或者用户选了"中文"，都走 DeepSeek
  const headers = getRequestHeaders(event);
  const country = headers["cf-ipcountry"] || "US";
  const isChinaUser = country === "CN" || lang === "zh"; //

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

  // 1. 记录 ID
  let recordId: string;
  if (isPaid && id) {
    recordId = id;
  } else {
    const { data: record, error: insertError } = await supabase
      .from("simulations")
      .insert([
        {
          user_input: { regret, currentStatus, mbti, wuxing, lang },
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
  const prompt = isPaid ? blockBPrompt : blockAPrompt;
  const maxTokens = isPaid ? 3072 : 1024;

  const langInstruction = {
    ja: "【出力言語：日本語】必ず日本語で手紙を書いてください。",
    zh: "【输出语言：中文】请用中文写这封信，不要翻译腔，像炉边老人讲故事一样自然温暖。",
    en: "【Output language: English】Write this letter in English, in a warm storyteller voice.",
  }[lang];

  const userMessage = `${langInstruction}

【ユーザー情報】
- 後悔/選ばなかった道：${regret}
- 現在の状態：${currentStatus}
- MBTI: ${mbti}
- 五行の喜用：${wuxing || "不明"}

【タスク】
以下のシステム指示に従って、ユーザーへの手紙を生成してください。

【システム指示】
${prompt}
`;

  let generatedText = "";

  try {
    // 🔥 IP 分流：中国走 DeepSeek，海外走 Claude
    if (isChinaUser) {
      console.log(`[CN User] Using DeepSeek for IP: ${country}`);

      const messages = [{ role: "user", content: userMessage }];

      // 🔧 改动②：按免费/付费选 DeepSeek 模型
      const dsModel = isPaid ? "deepseek-flash" : "deepseek-flash";
      console.log(`[CN User] model = ${dsModel}`);
      generatedText = await callDeepSeek(messages, maxTokens, dsModel);
    } else {
      console.log(`[Global User] Using Claude for IP: ${country}`);

      const anthropic = new Anthropic({
        apiKey: process.env.ANTHROPIC_API_KEY,
        maxRetries: 3,
        timeout: 120000,
        defaultHeaders: {
          "anthropic-workspace-id": process.env.ANTHROPIC_WORKSPACE_ID,
        },
      });

      const model = isPaid ? "claude-sonnet-5-5" : "claude-haiku-5-5";

      const message = await anthropic.messages.create({
        model,
        max_tokens: maxTokens,
        thinking: (isPaid
          ? { type: "between_tools" }
          : { type: "disabled" }) as any,
        messages: [{ role: "user", content: userMessage }],
      });

      console.log("=== AI 返回块数量 ===", message.content.length);
      message.content.forEach((block, i) => {
        console.log(`块 ${i}: type=${block.type}`);
      });

      const textBlocks = message.content
        .filter((block) => block.type === "text")
        .map((block) => (block as any).text)
        .filter(Boolean);

      generatedText =
        textBlocks.length > 0
          ? textBlocks.join("\n\n")
          : "平行宇宙の電波が弱いようです。少し時間をおいてもう一度お試しください...";
    }

    console.log("✅ 提取文本长度:", generatedText.length);

    // 3. 更新数据库
    const updateData: any = { status: isPaid ? "paid" : "free_generated" };
    if (isPaid) {
      updateData.block_b = generatedText;
      if (body.stripeSessionId) {
        updateData.stripe_session_id = body.stripeSessionId;
      }
    } else {
      updateData.block_a = generatedText;
    }

    await supabase.from("simulations").update(updateData).eq("id", recordId);

    return { id: recordId, content: generatedText, lang };
  } catch (aiError: any) {
    console.error("AI Error:", aiError);
    await supabase.from("simulations").delete().eq("id", recordId);
    return {
      id: null,
      content: "",
      error: String(aiError?.message || aiError),
      lang,
    };
  }
});
