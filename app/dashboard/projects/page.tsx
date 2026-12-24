"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase";
type Proj = { id: string; name: string; status: string; due_date: string | null };
type Q = { id: string; prompt: string; answer: string | null; confidence: string | null };
export default function Projects() {
  const sb = supabaseBrowser()!;
  const [projects, setProjects] = useState<Proj[]>([]);
  const [name, setName] = useState("");
  const [open, setOpen] = useState<Proj | null>(null);
  const [qs, setQs] = useState<Q[]>([]);
  const [prompt, setPrompt] = useState("");
  const [busy, setBusy] = useState("");
  const [err, setErr] = useState("");
  const [filter, setFilter] = useState("");
  const load = async () => setProjects((await sb.from("projects").select("*").order("created_at", { ascending: false })).data ?? []);
  const loadQs = async (p: Proj) => setQs((await sb.from("questions").select("id,prompt,answer,confidence").eq("project_id", p.id).order("created_at")).data ?? []);
  useEffect(() => { load(); }, []);
  async function create(e: React.FormEvent) { e.preventDefault(); const { data: u } = await sb.auth.getUser(); const { error } = await sb.from("projects").insert({ name, user_id: u.user!.id }); if (error) setErr(error.message); setName(""); load(); }
  async function addQ(e: React.FormEvent) { e.preventDefault(); if (!open) return; const { data: u } = await sb.auth.getUser(); await sb.from("questions").insert({ project_id: open.id, user_id: u.user!.id, prompt }); setPrompt(""); loadQs(open); }
  async function draft(q: Q) {
    setBusy(q.id); setErr("");
    const { data: s } = await sb.auth.getSession();
    const r = await fetch("/api/ai/draft", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${s.session!.access_token}` }, body: JSON.stringify({ question: q.prompt, questionId: q.id }) });
    const j = await r.json(); if (!r.ok) setErr(j.error); setBusy(""); if (open) loadQs(open);
  }
  async function importQs(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; if (!f || !open) return;
    if (f.size > 1_000_000) { setErr("File too large (max 1 MB)."); return; }
    const lines = (await f.text()).split(/\r?\n/).map((l) => l.trim().replace(/^"|"$/g, "")).filter((l) => l.length > 3).slice(0, 500);
    if (!lines.length) { setErr("No questions found. Use .txt or .csv with one question per line."); return; }
    const { data: u } = await sb.auth.getUser();
    const { error } = await sb.from("questions").insert(lines.map((prompt) => ({ project_id: open.id, user_id: u.user!.id, prompt })));
    setErr(error ? error.message : ""); e.target.value = ""; loadQs(open);
  }
  async function uploadRfp(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target, f = input.files?.[0]; if (!f || !open) return;
    setBusy("upload"); setErr("");
    try {
      const { data: s } = await sb.auth.getSession();
      const body = new FormData(); body.append("file", f);
      const r = await fetch("/api/ai/extract", { method: "POST", headers: { Authorization: `Bearer ${s.session!.access_token}` }, body });
      const j = await r.json();
      if (!r.ok) { setErr(j.error); return; }
      if (!j.questions.length) { setErr("No questions were found in that document."); return; }
      const { error } = await sb.from("questions").insert(j.questions.map((prompt: string) => ({ project_id: open.id, user_id: s.session!.user.id, prompt })));
      if (error) setErr(error.message); else loadQs(open);
    } catch { setErr("Upload failed. Please try again."); }
    finally { setBusy(""); input.value = ""; }
  }
  async function del(p: Proj) { await sb.from("projects").delete().eq("id", p.id); setOpen(null); load(); }
  async function exportCsv() { const rows = [["Question", "Answer"], ...qs.map((q) => [q.prompt, q.answer ?? ""])]; const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n"); const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = `${open!.name}.csv`; a.click(); }
  return (
    <div><h1 className="display text-4xl mb-6">Projects</h1>
      {err && <p className="text-red-600 mb-3">{err}</p>}
      {!open ? <>
        <form onSubmit={create} className="flex gap-3 mb-6"><input required value={name} onChange={(e) => setName(e.target.value)} placeholder="New project name" className="border rounded-lg px-4 py-2 flex-1" /><button className="rounded-full bg-teal px-6">Create</button></form>
        <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filter projects" className="border rounded-lg px-4 py-2 mb-4 w-full" />
        <ul className="space-y-2">{projects.filter((p) => p.name.toLowerCase().includes(filter.toLowerCase())).map((p) => <li key={p.id}><button onClick={() => { setOpen(p); loadQs(p); }} className="bg-white rounded-xl p-4 w-full text-left">{p.name} <span className="text-sm text-ink/50 capitalize ml-2">{p.status}</span></button></li>)}
          {!projects.length && <li className="text-ink/60">No projects yet. Name your first bid above to start.</li>}</ul></> :
      <>
        <div className="flex flex-wrap gap-4 mb-4"><button onClick={() => setOpen(null)} className="underline">Back to projects</button><h2 className="font-semibold text-xl">{open.name}</h2><label className="ml-auto underline cursor-pointer">{busy === "upload" ? "Reading document" : "Upload RFP (PDF)"}<input type="file" accept=".pdf,.txt,application/pdf,text/plain" className="hidden" disabled={busy === "upload"} onChange={uploadRfp} /></label><label className="underline cursor-pointer">Import questions<input type="file" accept=".txt,.csv,text/plain,text/csv" className="hidden" onChange={importQs} /></label><button onClick={exportCsv} className="underline">Export CSV</button><button onClick={() => del(open)} className="text-red-600 underline">Delete</button></div>
        <form onSubmit={addQ} className="flex gap-3 mb-6"><input required value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Paste a question from the RFP" className="border rounded-lg px-4 py-2 flex-1" /><button className="rounded-full bg-teal px-6">Add</button></form>
        <ul className="space-y-4">{qs.map((q) => <li key={q.id} className="bg-white rounded-xl p-5"><p className="font-medium">{q.prompt}</p>
          {q.answer && <p className="mt-3 whitespace-pre-wrap">{q.answer} <span className="text-xs rounded-full bg-teal/30 px-2 py-0.5 ml-2">{q.confidence} confidence</span></p>}
          <button disabled={busy === q.id} onClick={() => draft(q)} className="mt-3 rounded-full border px-4 py-1 text-sm">{busy === q.id ? "Drafting" : q.answer ? "Redraft with AI" : "Draft with AI"}</button></li>)}</ul></>}
    </div>
  );
}
