import crypto from "node:crypto";
import { admin } from "@/lib/server";
// Verifies Stripe's signature; activates plan only on checkout.session.completed.
const planByAmount: Record<number, string> = { 4700: "starter", 5700: "pro", 9700: "team" };
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return new Response("not configured", { status: 503 });
  const body = await req.text();
  const sig = req.headers.get("stripe-signature") ?? "";
  const parts = Object.fromEntries(sig.split(",").map((p) => p.split("=") as [string, string]));
  const expected = crypto.createHmac("sha256", secret).update(`${parts.t}.${body}`).digest("hex");
  if (!parts.v1 || parts.v1.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(parts.v1), Buffer.from(expected))) return new Response("bad signature", { status: 400 });
  const ev = JSON.parse(body);
  if (ev.type === "checkout.session.completed" && ev.data.object.payment_status === "paid") {
    const email = ev.data.object.customer_details?.email;
    const plan = planByAmount[ev.data.object.amount_total];
    const id = ev.data.object.client_reference_id;
    if (plan && (id || email)) await admin().from("profiles").update({ plan }).eq(id ? "id" : "email", id || email);
  }
  return new Response("ok");
}
