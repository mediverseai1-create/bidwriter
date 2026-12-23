"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase";

export default function Page() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const sb = supabaseBrowser();
    if (!sb) return setMsg("Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.");
    const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/dashboard` } });
    if (error) return setMsg(error.message);
    if (!data.session) return setMsg("Check your email and click the confirmation link, then sign in.");
    window.location.href = "/dashboard";
  }
  return (
    <div className="mx-auto max-w-md py-24 px-6">
      <h1 className="display text-5xl mb-8">Create your account</h1>
      <form onSubmit={submit} className="space-y-4">
        <input required type="email" placeholder="Work email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-lg px-4 py-3" />
        <input required type="password" minLength={8} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-lg px-4 py-3" />
        <button className="w-full rounded-full bg-teal py-3 font-medium">Create your account</button>
        {msg && <p className="text-sm text-red-600">{msg}</p>}
      </form>
    </div>
  );
}
