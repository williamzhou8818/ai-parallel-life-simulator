// server/api/verify-payment.get.ts
import { createClient } from "@supabase/supabase-js";
import Stripe from "stripe";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const sessionId = query.session_id as string;
  const simulationId = query.simulation_id as string;

  if (!sessionId || !simulationId) {
    throw createError({ statusCode: 400, statusMessage: "Missing params" });
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  const session = await stripe.checkout.sessions.retrieve(sessionId);

  const isPaid =
    session.payment_status === "paid" &&
    session.client_reference_id === simulationId;

  if (!isPaid) {
    throw createError({ statusCode: 403, statusMessage: "Not paid" });
  }

  // ✅ 验证通过后，存 stripe_session_id 到数据库
  const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );

  await supabase
    .from("simulations")
    .update({ stripe_session_id: sessionId })
    .eq("id", simulationId);

  return { verified: true };
});
