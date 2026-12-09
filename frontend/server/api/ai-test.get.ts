import Anthropic from "@anthropic-ai/sdk";

export default defineEventHandler(async () => {
  try {
    const anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
      defaultHeaders: {
        "anthropic-workspace-id": process.env.ANTHROPIC_WORKSPACE_ID,
      },
    });

    const message = await anthropic.messages.create({
      model: "claude-sonnet-5-5",
      max_tokens: 100,
      messages: [
        {
          role: "user",
          content: "你好，请用一句话介绍自己。",
        },
      ],
    });

    return {
      ok: true,
      content:
        message.content[0].type === "text" ? message.content[0].text : "未知",
    };
  } catch (error) {
    return { ok: false, error: error.message };
  }
});
