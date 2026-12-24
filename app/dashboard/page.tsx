"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase";
export default function Overview() {
  const [days, setDays] = useState<number[]>(Array(14).fill(0));
  const [s, setS] = useState({ projects: 0, library: 0, drafts: 0, plan: "free" });
  useEffect(() => { (async () => {
    const sb = supabaseBrowser()!;
    const c = async (t: string) => (await sb.from(t).select("id", { count: "exact", head: true })).count ?? 0;
    const { data: p } = await sb.from("profiles").select("plan").single();
    const since = new Date(); since.setDate(since.getDate() - 13); since.setHours(0, 0, 0, 0);
    const { data: u } = await sb.from("ai_usage").select("created_at").gte("created_at", since.toISOString());
    const buckets = Array(14).fill(0); (u ?? []).forEach((r) => { const i = Math.floor((new Date(r.created_at).getTime() - since.getTime()) / 864e5); if (i >= 0 && i < 14) buckets[i]++; }); setDays(buckets);
    setS({ projects: await c("projects"), library: await c("library_items"), drafts: (await sb.from("ai_usage").select("id", { count: "exact", head: true }).gte("created_at", new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString())).count ?? 0, plan: p?.plan ?? "free" });
  })(); }, []);
  return <div><h1 className="display text-4xl mb-6">Overview</h1>
    <div className="grid sm:grid-cols-4 gap-4">{Object.entries(s).map(([k, v]) => <div key={k} className="bg-white rounded-xl p-6"><div className="text-sm capitalize text-ink/60">{k === "drafts" ? "AI actions this month" : k}</div><div className="text-3xl font-semibold capitalize">{v}</div></div>)}</div>
    <h2 className="font-semibold mt-10 mb-3">AI actions, last 14 days</h2>
    <div className="bg-white rounded-xl p-6 flex items-end gap-2 h-40">{days.map((n, i) => <div key={i} title={`${n} AI actions`} className="flex-1 bg-teal rounded-t" style={{ height: `${Math.max(4, (n / Math.max(1, ...days)) * 100)}%`, opacity: n ? 1 : 0.25 }} />)}</div></div>;
}
