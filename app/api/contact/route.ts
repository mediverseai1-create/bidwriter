import { admin } from "@/lib/server";
const hits = new Map<string, number[]>();
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3600_000);
  if (recent.length >= 5) return Response.json({ error: "Too many messages. Try again later." }, { status: 429 });
  let b: { name?: unknown; email?: unknown; message?: unknown; website?: unknown };
  try { b = await req.json(); } catch { return Response.json({ error: "Invalid request" }, { status: 400 }); }
  if (b.website) return Response.json({ ok: true }); // honeypot
  const name = typeof b.name === "string" ? b.name.trim() : "";
  const email = typeof b.email === "string" ? b.email.trim() : "";
  const message = typeof b.message === "string" ? b.message.trim() : "";
  if (name.length < 1 || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200 || message.length < 5 || message.length > 5000)
    return Response.json({ error: "Please check your name, email and message." }, { status: 400 });
  try {
    const { error } = await admin().from("contact_messages").insert({ name, email, message });
    if (error) throw error;
  } catch { return Response.json({ error: "Could not send your message right now." }, { status: 503 }); }
  hits.set(ip, [...recent, now]);
  return Response.json({ ok: true });
}
