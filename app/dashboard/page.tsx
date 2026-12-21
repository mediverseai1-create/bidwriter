"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase";
export default function Overview() {
  const [s, setS] = useState({ projects: 0, library: 0, drafts: 0, plan: "free" });
  useEffect(() => { (async () => {
    const sb = supabaseBrowser()!;
    const c = async (t: string) => (await sb.from(t).select("id", { count: "exact", head: true })).count ?? 0;
    const { data: p } = await sb.from("profiles").select("plan").single();
    setS({ projects: await c("projects"), library: await c("library_items"), drafts: await c("ai_usage"), plan: p?.plan ?? "free" });
  })(); }, []);
  return <div><h1 className="display text-4xl mb-6">Overview</h1>
    <div className="grid sm:grid-cols-4 gap-4">{Object.entries(s).map(([k, v]) => <div key={k} className="bg-white rounded-xl p-6"><div className="text-sm capitalize text-ink/60">{k === "drafts" ? "AI drafts used" : k}</div><div className="text-3xl font-semibold capitalize">{v}</div></div>)}</div></div>;
}
