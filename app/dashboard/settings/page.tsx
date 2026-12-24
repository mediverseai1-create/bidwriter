"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase";
import { limits } from "@/lib/content";
export default function Settings() {
  const sb = supabaseBrowser()!;
  const [email, setEmail] = useState(""); const [plan, setPlan] = useState("free"); const [used, setUsed] = useState(0);
  const [pw, setPw] = useState(""); const [msg, setMsg] = useState("");
  useEffect(() => { (async () => {
    const { data: u } = await sb.auth.getUser(); setEmail(u.user?.email ?? "");
    const { data: p } = await sb.from("profiles").select("plan").single(); setPlan(p?.plan ?? "free");
    const m = new Date(); m.setDate(1); m.setHours(0, 0, 0, 0);
    const { count } = await sb.from("ai_usage").select("id", { count: "exact", head: true }).gte("created_at", m.toISOString()); setUsed(count ?? 0);
  })(); }, []);
  async function change(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await sb.auth.updateUser({ password: pw });
    setMsg(error ? error.message : "Password updated."); if (!error) setPw("");
  }
  const cap = limits[plan] ?? 25;
  return (
    <div className="max-w-xl"><h1 className="display text-4xl mb-6">Settings</h1>
      <div className="bg-white rounded-xl p-6 mb-6 space-y-2">
        <div><span className="text-ink/60 text-sm">Email</span><div>{email}</div></div>
        <div><span className="text-ink/60 text-sm">Plan</span><div className="capitalize">{plan}</div></div>
        <div><span className="text-ink/60 text-sm">AI actions this month</span><div>{used} of {cap}</div>
          <div className="h-2 bg-ink/10 rounded mt-2"><div className="h-2 bg-teal rounded" style={{ width: `${Math.min(100, (used / cap) * 100)}%` }} /></div></div>
      </div>
      <form onSubmit={change} className="bg-white rounded-xl p-6 space-y-3">
        <h2 className="font-semibold">Change password</h2>
        <input required type="password" minLength={8} value={pw} onChange={(e) => setPw(e.target.value)} placeholder="New password (8+ characters)" className="w-full border rounded-lg px-4 py-2" />
        <button className="rounded-full bg-teal px-6 py-2">Update password</button>
        {msg && <p className="text-sm">{msg}</p>}
      </form>
    </div>
  );
}
