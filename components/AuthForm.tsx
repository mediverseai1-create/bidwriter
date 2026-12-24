"use client";
import Link from "next/link";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase";
import { nextPath, planQuery, siteUrl } from "@/lib/auth";
export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [msg, setMsg] = useState(""); const [ok, setOk] = useState(false); const [busy, setBusy] = useState(false);
  const signup = mode === "signup";
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg(""); setOk(false);
    const sb = supabaseBrowser();
    if (!sb) return setMsg("Accounts are temporarily unavailable. Please try again shortly.");
    setBusy(true);
    try {
      const { data, error } = signup
        ? await sb.auth.signUp({ email, password, options: { emailRedirectTo: `${siteUrl()}${nextPath()}` } })
        : await sb.auth.signInWithPassword({ email, password });
      if (error) setMsg(error.message);
      else if (!data.session) { setOk(true); setMsg("Check your email and open the confirmation link to activate your account."); }
      else { window.location.href = nextPath(); return; }
    } catch { setMsg("We could not reach the server. Check your connection and try again."); }
    setBusy(false);
  }
  const title = signup ? "Create account" : "Sign in";
  return (
    <div className="mx-auto max-w-md py-24 px-6">
      <h1 className="display text-5xl mb-8">{title}</h1>
      <form onSubmit={submit} className="space-y-4">
        <input required type="email" aria-label="Work email" placeholder="Work email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-lg px-4 py-3" />
        <input required type="password" aria-label="Password" minLength={8} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-lg px-4 py-3" />
        <button disabled={busy} className="w-full rounded-full bg-teal hover:bg-teal-d py-3 font-medium disabled:opacity-60">{title}</button>
        {msg && <p role="status" className={`text-sm ${ok ? "" : "text-red-600"}`}>{msg}</p>}
      </form>
      <div className="mt-6 space-y-2 text-sm">
        {!signup && <Link href="/forgot-password" className="block underline">Forgot your password?</Link>}
        <p>{signup ? "Already have an account? " : "New to BidWriter? "}
          <Link href={signup ? "/login" : "/signup"} onClick={(e) => { e.preventDefault(); window.location.href = (signup ? "/login" : "/signup") + planQuery(); }} className="underline">{signup ? "Sign in" : "Create account"}</Link></p>
      </div>
    </div>
  );
}
