import { site } from "@/content/site";
const hits = new Map<string, number>();
export async function POST(req: Request) {
  const { RESEND_API_KEY: key, CONTACT_FROM: from } = process.env;
  if (!key || !from) return new Response(null, { status: 503 });
  const d = await req.json().catch(() => null);
  const ok = (v: unknown, n: number) => typeof v === "string" && v.trim().length > 0 && v.length <= n;
  if (!d || d.website || !ok(d.name, 150) || !ok(d.subject, 150) || !ok(d.message, 3000) || !ok(d.email, 150) || !/^\S+@\S+\.\S+$/.test(d.email)) return new Response(null, { status: 400 });
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  if (Date.now() - (hits.get(ip) ?? 0) < 30000) return new Response(null, { status: 429 });
  hits.set(ip, Date.now());
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: site.email, reply_to: d.email, subject: `Portfolio: ${d.subject}`, text: `${d.name} <${d.email}>\n\n${d.message}` }) });
  return new Response(null, { status: r.ok ? 200 : 502 });
}
