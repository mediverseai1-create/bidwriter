"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase";
import { plans, limits } from "@/lib/content";
export default function Billing() {
  const [plan, setPlan] = useState("free");
  useEffect(() => { supabaseBrowser()!.from("profiles").select("plan").single().then(({ data }) => setPlan(data?.plan ?? "free")); }, []);
  return <div><h1 className="display text-4xl mb-4">Billing</h1>
    <p className="mb-6">Current plan: <b className="capitalize">{plan}</b> — {limits[plan]} AI drafts per month. Plans change only after Stripe confirms payment.</p>
    <div className="grid sm:grid-cols-3 gap-4">{plans.filter((p) => p.name !== "Free").map((p) => <div key={p.name} className="bg-white rounded-xl p-6"><h2 className="font-semibold">{p.name} · {p.price}</h2><Link href={p.href} className="mt-4 inline-block rounded-full bg-teal px-5 py-2">Upgrade</Link></div>)}</div></div>;
}
