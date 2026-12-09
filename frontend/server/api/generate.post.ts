import { createClient } from "@supabase/supabase-js";
import Anthropic from "@anthropic-ai/sdk";
import { blockAPrompt } from "../prompts/blockA";
import { blockBPrompt } from "../prompts/blockB";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { regret, currentStatus, mbti, wuxing, type = "free", id } = body;

  if (!regret || !currentStatus || !mbti) {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing required fields",
    });
  }

  // 🚨 危机关键词硬拦截
  const CRISIS_KEYWORDS = [
    "死にたい",
    "消えたい",
    "いなくなりたい",
    "自殺",
    "殺したい",
    "終わらせたい",
  ];
  const userInput = `${regret} ${currentStatus}`;

  if (CRISIS_KEYWORDS.some((keyword) => userInput.includes(keyword))) {
    return {
      id: "crisis",
      content:
        "あなたのその重さを、一人にさせたくありません。今すぐ誰かに話したくてたまらないなら、よりそいホットライン（0120-279-338・24時間・無料）へ。あなたの言葉を、ただ静かに聞いてくれる場所です。",
      isCrisis: true,
    };
  }

  const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );

  const ip = getRequestIP(event, { xForwardedFor: true }) || "unknown";

  const isPaid = type === "paid";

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
          user_input: { regret, currentStatus, mbti, wuxing },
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
    defaultHeaders: {
      "anthropic-workspace-id": process.env.ANTHROPIC_WORKSPACE_ID,
    },
  });

  const prompt = isPaid ? blockBPrompt : blockAPrompt;
  const model = isPaid ? "claude-sonnet-5-5" : "claude-haiku-5-5";
  const maxTokens = isPaid ? 2048 : 1024;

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
          content: `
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
    const updateData: any = { status: isPaid ? "paid" : "free_generated" };
    if (isPaid) {
      updateData.block_b = generatedText;
    } else {
      updateData.block_a = generatedText;
    }

    await supabase.from("simulations").update(updateData).eq("id", recordId);

    return { id: recordId, content: generatedText };
  } catch (aiError: any) {
    console.error("AI Error:", aiError);
    return {
      id: recordId,
      content:
        "平行宇宙の電波が弱いようです。少し時間をおいてもう一度お試しください...",
      error: String(aiError?.message || aiError),
    };
  }
});
