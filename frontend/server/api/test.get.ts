// server/api/test.get.ts
export default defineEventHandler(() => {
  return {
    ok: true,
    message: "Nuxt Server API 正常工作！",
    time: new Date().toISOString(),
    env: {
      hasSupabaseUrl: !!process.env.SUPABASE_URL,
      hasServiceKey: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
    },
  };
});
