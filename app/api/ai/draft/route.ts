import { admin, userFromRequest } from "@/lib/server";
import { limits } from "@/lib/content";
export async function POST(req: Request) {
  try {
    const user = await userFromRequest(req);
    if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const key = process.env.GEMINI_API_KEY;
    if (!key) return Response.json({ error: "AI is temporarily unavailable." }, { status: 503 });
    const { question, questionId } = await req.json();
    if (typeof question !== "string" || question.length < 3 || question.length > 4000) return Response.json({ error: "Invalid question" }, { status: 400 });
    const db = admin();
    const { data: prof } = await db.from("profiles").select("plan").eq("id", user.id).single();
    const since = new Date(); since.setDate(1); since.setHours(0, 0, 0, 0);
    const { count } = await db.from("ai_usage").select("id", { count: "exact", head: true }).eq("user_id", user.id).gte("created_at", since.toISOString());
    if ((count ?? 0) >= (limits[prof?.plan ?? "free"] ?? 25)) return Response.json({ error: "Monthly AI action limit reached. Choose a larger plan in Billing." }, { status: 402 });
    const { data: lib } = await db.from("library_items").select("question,answer").eq("user_id", user.id).textSearch("question", question.split(/\s+/).slice(0, 8).join(" or "), { type: "websearch" }).limit(5);
    const context = (lib ?? []).map((l) => `Q: ${l.question}\nA: ${l.answer}`).join("\n\n") || "(no library matches)";
    const prompt = `You draft RFP answers. Use only facts from the library below; if they are insufficient, say what information is missing instead of inventing facts.\n\nLibrary:\n${context}\n\nQuestion: ${question}\n\nReturn JSON: {"answer": string, "confidence": "high"|"medium"|"low", "reason": string}`;
    const ask = (model: string) => fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      signal: AbortSignal.timeout(15_000),
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json" } }),
    });
    let r = await ask(process.env.GEMINI_MODEL || "gemini-flash-latest").catch(() => null);
    if (!r || r.status === 503 || r.status === 429) r = await ask("gemini-flash-lite-latest").catch(() => null);
    if (!r) return Response.json({ error: "The AI service is taking too long. Please try again." }, { status: 504 });
    if (!r.ok) return Response.json({ error: "AI provider error" }, { status: 502 });
    const j = await r.json();
    const out = JSON.parse(j.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}");
    await db.from("ai_usage").insert({ user_id: user.id });
    if (questionId) await db.from("questions").update({ answer: out.answer, confidence: out.confidence }).eq("id", questionId).eq("user_id", user.id);
    return Response.json(out);
  } catch (e) {
    console.error("ai draft failed", e instanceof Error ? e.message : e);
    return Response.json({ error: "Draft failed" }, { status: 500 });
  }
}
