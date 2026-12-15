// server/api/result.get.ts
import { createClient } from "@supabase/supabase-js";

export default defineEventHandler(async (event) => {
  // 获取 URL 参数里的 id (例如 /api/result?id=xxx)
  const query = getQuery(event);
  const id = query.id as string;

  if (!id) {
    throw createError({ statusCode: 400, statusMessage: "Missing ID" });
  }

  const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );

  // 根据 ID 查询数据
  const { data, error } = await supabase
    .from("simulations")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    throw createError({ statusCode: 404, statusMessage: "Record not found" });
  }

  // 🔥 新增：判断是否大陆 IP
  const headers = getRequestHeaders(event);
  const country = headers["cf-ipcountry"] || "US";
  const is_china_ip = country === "CN";

  // 🔥 返回数据 + IP 标记
  return {
    ...data,
    is_china_ip,
  };
});
