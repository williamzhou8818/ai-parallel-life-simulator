import { createClient } from "@supabase/supabase-js";
import Anthropic from "@anthropic-ai/sdk";
import { blockAPrompt } from "../prompts/blockA";
import { blockBPrompt } from "../prompts/blockB";

// 🔥 DeepSeek 调用函数
async function callDeepSeek(messages: any[], maxTokens: number, model: string) {
  const res = await fetch("https://api.deepseek.com/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.8,
      max_tokens: maxTokens,
      stream: false,
      //enable_thinking: false, // 🔥 强制关闭思考模式，确保 content 有值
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
  // 🔥 改动①：解构出 email
  const {
    regret,
    currentStatus,
    mbti,
    wuxing,
    type = "free",
    id,
    email,
  } = body;

  // 🛡️ 后端字数拦截
  if (regret && regret.length > 1000)
    throw createError({
      statusCode: 400,
      statusMessage: "Regret content too long",
    });
  if (currentStatus && currentStatus.length > 1000)
    throw createError({
      statusCode: 400,
      statusMessage: "Status content too long",
    });
  if (wuxing && wuxing.length > 50)
    throw createError({
      statusCode: 400,
      statusMessage: "Wuxing content too long",
    });
  if (!regret || !currentStatus || !mbti)
    throw createError({
      statusCode: 400,
      statusMessage: "Missing required fields",
    });
  // 🛡️ 输入质量校验（挡机器人/手滑：真人不会只填"1"或"40"）
  if (regret.trim().length < 5) {
    throw createError({
      statusCode: 400,
      statusMessage: "内容太短啦，请多写几句你的故事～",
    });
  }
  if (currentStatus.trim().length < 5) {
    throw createError({
      statusCode: 400,
      statusMessage: "内容太短啦，请多写几句你的现状～",
    });
  }
  // 🌍 语言检测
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

  // 🚨 危机关键词拦截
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
      ja: "あなたのその重さを、一人にさせたくありません。今すぐ誰かに話したくてたまらないなら、よりそいホットライン（0120-279-338・24時間・無料）へ。",
      zh: "你现在的感受很重要，请不要独自承受。如果你在中国，可以拨打希望 24 小时热线：400-161-9995（24 小时免费）。",
      en: "You don't have to carry this alone. If you're in the US, please call or text 988.",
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
  const headers = getRequestHeaders(event);
  const country = headers["cf-ipcountry"] || "US";
  const isChinaUser = country === "CN" || lang === "zh";

  // 🔥 改动②：核心判断！只有真付费 或者 (大陆用户且填了邮箱) 才生成 Block B
  const generateBlockB = isPaid || (isChinaUser && !!email);

  // 🔗 新增①：这条记录已经生成过 Block B，直接返回，不再重复生成
  // （省钱；用户刷新页面时信的内容也不会变）
  // 注意：测试 Block B 的 prompt 时，同一个 id 只会生成一次。
  // 想重新生成，请新做一封 Block A（得到新 id），或在 Supabase 里把这条记录的 block_b 清空。
  if (generateBlockB && id) {
    const { data: existing } = await supabase
      .from("simulations")
      .select("block_b")
      .eq("id", id)
      .maybeSingle();
    if (existing?.block_b) {
      return { id, content: existing.block_b, lang };
    }
  }

  // 🔥 改动③：邮箱去重检查 (同一个邮箱，每天只能领一次 Block B)
  if (isChinaUser && email && !isPaid) {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayStartISO = todayStart.toISOString();

    const { data: claimedToday, error: claimErr } = await supabase
      .from("simulations")
      .select("id")
      .eq("email", email)
      .not("block_b", "is", null)
      .gte("created_at", todayStartISO) // 🔥 只查今天的记录
      .maybeSingle();

    if (claimErr) console.error("Email dedup check error:", claimErr);

    if (claimedToday) {
      throw createError({
        statusCode: 409,
        statusMessage: "该邮箱今天已领取过免费续篇，明天再来哦！",
      });
    }
  }

  // 🛡️ IP 限流（只限制纯免费请求，付费和带邮箱领 B 的绝不拦截）
  if (!isPaid && !(isChinaUser && email)) {
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const { count, error: countError } = await supabase
      .from("simulations")
      .select("*", { count: "exact", head: true })
      .eq("ip_address", ip)
      .gte("created_at", oneDayAgo)
      .in("status", ["free_generated", "pending"]);
    if (countError) {
      console.error("Rate limit check error:", countError);
    } else if (count && count > 1) {
      throw createError({
        statusCode: 429,
        statusMessage: "本日の無料推演回数は終了しました。",
      });
    }
  }

  // 1. 记录 ID (如果是领 Block B，复用之前的 id；否则新建)
  let recordId: string;
  if (generateBlockB && id) {
    recordId = id; // 🔥 领 B 时，更新同一条记录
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

  // 🔗 新增②：生成 Block B 时，取出这条记录已有的 Block A，作为"前の手紙"传给 B
  let previousLetter = "";
  if (generateBlockB && id) {
    const { data: prev } = await supabase
      .from("simulations")
      .select("block_a")
      .eq("id", id)
      .maybeSingle();
    previousLetter = prev?.block_a || "";
  }

  // 2. 调用 AI (根据 generateBlockB 决定 Prompt 和 Token)
  const prompt = generateBlockB ? blockBPrompt : blockAPrompt;
  const maxTokens = generateBlockB ? 3072 : 1024;

  const langInstruction = {
    ja: "【出力言語：日本語】必ず日本語で手紙を書いてください。",
    zh: "【输出语言：中文】请用中文写这封信，不要翻译腔，像炉边老人讲故事一样自然温暖。",
    en: "【Output language: English】Write this letter in English, in a warm storyteller voice.",
  }[lang];

  // 🔗 新增③：【前の手紙】必须放在消息的最末尾（blockB.ts 里是这样约定的）
  const previousLetterSection = previousLetter
    ? `\n【前の手紙】\n${previousLetter}\n`
    : "";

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
${previousLetterSection}`;

  let generatedText = "";

  try {
    // 🔥 IP 分流
    if (isChinaUser) {
      console.log(
        `[CN User] Using DeepSeek. unlockB=${generateBlockB}, email=${email || "none"}, hasA=${!!previousLetter}`,
      );
      const messages = [{ role: "user", content: userMessage }];
      const dsModel = "deepseek-chat";
      generatedText = await callDeepSeek(messages, maxTokens, dsModel);
    } else {
      console.log(`[Global User] Using Claude. hasA=${!!previousLetter}`);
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
      const textBlocks = message.content
        .filter((b) => b.type === "text")
        .map((b) => (b as any).text)
        .filter(Boolean);
      generatedText =
        textBlocks.length > 0
          ? textBlocks.join("\n\n")
          : "平行宇宙の電波が弱いようです...";
    }

    console.log("✅ 提取文本长度:", generatedText.length);

    // 3. 更新数据库 (🔥 关键：只改这里，Block A 逻辑完全不动)
    const updateData: any = {
      status: generateBlockB ? "paid" : "free_generated",
    };

    if (generateBlockB) {
      updateData.block_b = generatedText; // 🔥 写 Block B
      if (isChinaUser && email) {
        updateData.email = email; // 🔥 存邮箱
      }
      if (isPaid && body.stripeSessionId) {
        updateData.stripe_session_id = body.stripeSessionId;
      }
    } else {
      updateData.block_a = generatedText; // 🔥 写 Block A (原封不动)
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
