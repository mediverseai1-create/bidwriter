"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase";
type Item = { id: string; question: string; answer: string };
export default function Library() {
  const sb = supabaseBrowser()!;
  const [items, setItems] = useState<Item[]>([]);
  const [q, setQ] = useState(""); const [a, setA] = useState(""); const [search, setSearch] = useState("");
  const load = async () => setItems((await sb.from("library_items").select("id,question,answer").order("created_at", { ascending: false })).data ?? []);
  useEffect(() => { load(); }, []);
  async function add(e: React.FormEvent) { e.preventDefault(); const { data: u } = await sb.auth.getUser(); await sb.from("library_items").insert({ question: q, answer: a, user_id: u.user!.id }); setQ(""); setA(""); load(); }
  const [note, setNote] = useState("");
  function parseCsv(t: string) { const rows: string[][] = []; let r: string[] = [], c = "", q = false; for (let i = 0; i < t.length; i++) { const ch = t[i]; if (q) { if (ch === '"' && t[i + 1] === '"') { c += '"'; i++; } else if (ch === '"') q = false; else c += ch; } else if (ch === '"') q = true; else if (ch === ",") { r.push(c); c = ""; } else if (ch === "\n" || ch === "\r") { if (ch === "\r" && t[i + 1] === "\n") i++; r.push(c); c = ""; if (r.some(Boolean)) rows.push(r); r = []; } else c += ch; } if (c || r.length) { r.push(c); rows.push(r); } return rows; }
  async function importCsv(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; if (!f) return;
    if (f.size > 1_000_000) return setNote("File too large (max 1 MB).");
    const rows = parseCsv(await f.text()).filter((r) => r[0] && r[1]);
    if (rows[0]?.[0].toLowerCase() === "question") rows.shift();
    if (!rows.length) return setNote("No rows found. Use two columns: question, answer.");
    const { data: u } = await sb.auth.getUser();
    const { error } = await sb.from("library_items").insert(rows.map((r) => ({ question: r[0], answer: r[1], user_id: u.user!.id })));
    setNote(error ? error.message : `Imported ${rows.length} answers.`); e.target.value = ""; load();
  }
  return <div><h1 className="display text-4xl mb-6">Answer Library</h1>
    <div className="mb-6 text-sm"><label className="underline cursor-pointer">Import CSV (question, answer)<input type="file" accept=".csv,text/csv" className="hidden" onChange={importCsv} /></label>{note && <span className="ml-3">{note}</span>}</div>
    <form onSubmit={add} className="grid gap-3 mb-6"><input required value={q} onChange={(e) => setQ(e.target.value)} placeholder="Question" className="border rounded-lg px-4 py-2" /><textarea required value={a} onChange={(e) => setA(e.target.value)} placeholder="Approved answer" className="border rounded-lg px-4 py-2" rows={3} /><button className="rounded-full bg-teal py-2 w-40">Save to library</button></form>
    <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search library" className="border rounded-lg px-4 py-2 mb-4 w-full" />
    <ul className="space-y-3">{items.filter((i) => (i.question + i.answer).toLowerCase().includes(search.toLowerCase())).map((i) => <li key={i.id} className="bg-white rounded-xl p-4"><p className="font-medium">{i.question}</p><p className="mt-1">{i.answer}</p><button className="text-sm text-red-600 underline mt-2" onClick={async () => { await sb.from("library_items").delete().eq("id", i.id); load(); }}>Delete</button></li>)}</ul></div>;
}
