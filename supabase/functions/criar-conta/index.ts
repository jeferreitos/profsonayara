// Cria a senha da professora no primeiro acesso. Só aceita e-mails da tabela professoras
// e nunca troca a senha de uma conta que já foi usada.
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
};
const responder = (corpo: object, status = 200) => Response.json(corpo, { status, headers: cors });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return responder({ erro: "Método não permitido." }, 405);
  const { email, senha } = await req.json().catch(() => ({}));
  if (typeof email !== "string" || typeof senha !== "string" || senha.length < 8 || senha.length > 72) {
    return responder({ erro: "A senha precisa ter pelo menos 8 caracteres." }, 400);
  }
  const endereco = email.trim().toLowerCase();
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data, error } = await sb.rpc("conta_da_professora", { endereco });
  if (error) return responder({ erro: "Erro no servidor. Tente de novo." }, 500);
  if (!data.length) return responder({ erro: "Este e-mail não está liberado." }, 403);
  const [{ id, ja_entrou }] = data;
  if (ja_entrou) return responder({ erro: "Essa conta já tem senha. Use Entrar." }, 409);
  const conta = { password: senha, email_confirm: true };
  const { error: falha } = id
    ? await sb.auth.admin.updateUserById(id, conta)
    : await sb.auth.admin.createUser({ email: endereco, ...conta });
  if (falha) return responder({ erro: "Não foi possível criar a senha. Tente outra." }, 400);
  return responder({ ok: true });
});
