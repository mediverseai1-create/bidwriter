"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase";
export default function Forgot() {
  const [email, setEmail] = useState(""); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const sb = supabaseBrowser();
    if (!sb) return setMsg("Password reset is temporarily unavailable. Please try again shortly.");
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
    setMsg(error ? error.message : "If that email has an account, a reset link is on its way.");
  }
  return (
    <div className="mx-auto max-w-md py-24 px-6">
      <h1 className="display text-5xl mb-8">Reset password</h1>
      <form onSubmit={submit} className="space-y-4">
        <input required type="email" placeholder="Work email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-lg px-4 py-3" />
        <button className="w-full rounded-full bg-teal py-3 font-medium">Send reset link</button>
        {msg && <p className="text-sm">{msg}</p>}
      </form>
    </div>
  );
}
