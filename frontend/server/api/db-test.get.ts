// server/api/db-test.get.ts
import { createClient } from "@supabase/supabase-js";

export default defineEventHandler(async () => {
  const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );

  // 只查行数，不拉数据，最轻量
  const { count, error } = await supabase
    .from("simulations")
    .select("*", { count: "exact", head: true });

  if (error) return { ok: false, error: error.message };
  return { ok: true, rowCount: count };
});
