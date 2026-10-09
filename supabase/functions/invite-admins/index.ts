import { createClient } from "npm:@supabase/supabase-js@2";

const ALLOWED = ["florent.katamna@gmail.com", "borgesmarlon0609@gmail.com", "ignacri@gmail.com"];
const REDIRECT = "https://archidiocesedelome.tg/reinitialiser-mot-de-passe";

Deno.serve(async (req) => {
  const secret = req.headers.get("x-invite-key");
  if (!secret || secret !== Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")?.slice(-16)) {
    // also allow internal invocation by service role bearer
    const auth = req.headers.get("authorization") ?? "";
    if (auth !== `Bearer ${Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")}`) {
      return new Response(JSON.stringify({ error: "forbidden" }), { status: 403 });
    }
  }
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const results: Record<string, unknown>[] = [];
  for (const email of ALLOWED) {
    const { data, error } = await admin.auth.admin.inviteUserByEmail(email, { redirectTo: REDIRECT });
    if (error) {
      // already exists -> send recovery
      const { error: e2 } = await admin.auth.resetPasswordForEmail(email, { redirectTo: REDIRECT });
      results.push({ email, invited: false, inviteError: error.message, resetSent: !e2, resetError: e2?.message });
    } else {
      results.push({ email, invited: true, user_id: data.user?.id });
    }
  }
  return new Response(JSON.stringify(results), { headers: { "Content-Type": "application/json" } });
});
