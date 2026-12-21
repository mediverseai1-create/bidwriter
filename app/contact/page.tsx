"use client";
import { useState } from "react";
export default function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(""); setState("sending");
    const f = new FormData(e.currentTarget);
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(f)) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { setErr(j.error ?? "Something went wrong."); setState("idle"); return; }
    setState("done");
  }
  return (
    <section className="mx-auto max-w-[640px] px-6 py-24">
      <h1 className="display text-5xl sm:text-6xl">Contact us</h1>
      <p className="mt-4 text-lg text-ink/75">Questions about plans, security or getting started? Send us a note and we will reply by email.</p>
      {state === "done" ? <p className="mt-10 rounded-xl bg-teal/20 p-6 text-lg">Thanks, your message has been sent.</p> : (
        <form onSubmit={submit} className="mt-10 space-y-4">
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <input required name="name" maxLength={100} placeholder="Your name" className="w-full border rounded-lg px-4 py-3" />
          <input required type="email" name="email" maxLength={200} placeholder="Work email" className="w-full border rounded-lg px-4 py-3" />
          <textarea required name="message" rows={6} minLength={5} maxLength={5000} placeholder="How can we help?" className="w-full border rounded-lg px-4 py-3" />
          <button disabled={state === "sending"} className="rounded-full bg-teal hover:bg-teal-d px-8 py-3 font-medium disabled:opacity-60">{state === "sending" ? "Sending…" : "Send message"}</button>
          {err && <p className="text-sm text-red-600">{err}</p>}
        </form>)}
    </section>
  );
}
