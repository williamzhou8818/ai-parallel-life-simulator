// server/api/create-checkout.post.ts
import Stripe from "stripe";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { simulationId } = body;

  // 1. 校验 simulationId
  if (!simulationId) {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing simulationId",
    });
  }

  // 2. 初始化 Stripe（不传 apiVersion，用 SDK 默认，避免版本冲突）
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    typescript: true,
  });

  // 3. 创建 Checkout Session
  const session = await stripe.checkout.sessions.create({
    // 方案① 最干净：整行删掉，让 Stripe 按地区自动展示已启用的方式
    // 方案② 显式写：
    //allowed_payment_method_types: ["card", "wechat_pay", "alipay"],
    line_items: [
      {
        price_data: {
          currency: "jpy",
          product_data: {
            name: "続きの手紙（完全版）",
            description:
              "暖炉のそばで、あなただけの深い洞察と温かい物語を。平行宇宙の完全な物語、内なる子供の声、五行の知恵、时空回音をお届けします。",
          },
          unit_amount: 150, // ¥150（Stripe 单位是“分”，300 日元 = 150 单位）
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    // ✅ 关键：加上 {CHECKOUT_SESSION_ID} 占位符
    success_url: `${process.env.FRONTEND_URL || "http://localhost:3000"}/result/${simulationId}?paid=true&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.FRONTEND_URL || "http://localhost:3000"}/result/${simulationId}?paid=false`,
    // 元数据：关联 simulationId，方便后续 webhook 处理
    metadata: {
      simulationId: simulationId,
    },
    client_reference_id: simulationId,
  });

  // 4. 返回 sessionId 和 url
  return {
    sessionId: session.id,
    url: session.url,
  };
});
