"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase";
export default function Reset() {
  const [password, setPassword] = useState(""); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const sb = supabaseBrowser();
    if (!sb) return setMsg("Password reset is temporarily unavailable. Please try again shortly.");
    const { error } = await sb.auth.updateUser({ password });
    if (error) return setMsg(error.message);
    window.location.href = "/dashboard";
  }
  return (
    <div className="mx-auto max-w-md py-24 px-6">
      <h1 className="display text-5xl mb-8">Choose a new password</h1>
      <form onSubmit={submit} className="space-y-4">
        <input required type="password" minLength={8} placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-lg px-4 py-3" />
        <button className="w-full rounded-full bg-teal py-3 font-medium">Update password</button>
        {msg && <p className="text-sm text-red-600">{msg}</p>}
      </form>
    </div>
  );
}
