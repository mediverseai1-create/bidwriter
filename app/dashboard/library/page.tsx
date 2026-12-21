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
  return <div><h1 className="display text-4xl mb-6">Answer Library</h1>
    <form onSubmit={add} className="grid gap-3 mb-6"><input required value={q} onChange={(e) => setQ(e.target.value)} placeholder="Question" className="border rounded-lg px-4 py-2" /><textarea required value={a} onChange={(e) => setA(e.target.value)} placeholder="Approved answer" className="border rounded-lg px-4 py-2" rows={3} /><button className="rounded-full bg-teal py-2 w-40">Save to library</button></form>
    <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search library" className="border rounded-lg px-4 py-2 mb-4 w-full" />
    <ul className="space-y-3">{items.filter((i) => (i.question + i.answer).toLowerCase().includes(search.toLowerCase())).map((i) => <li key={i.id} className="bg-white rounded-xl p-4"><p className="font-medium">{i.question}</p><p className="mt-1">{i.answer}</p><button className="text-sm text-red-600 underline mt-2" onClick={async () => { await sb.from("library_items").delete().eq("id", i.id); load(); }}>Delete</button></li>)}</ul></div>;
}
