"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase";
export default function DashLayout({ children }: { children: React.ReactNode }) {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    const sb = supabaseBrowser();
    if (!sb) { setOk(false); return; }
    sb.auth.getSession().then(({ data }) => { if (!data.session) window.location.href = "/login"; else setOk(true); });
  }, []);
  if (ok === null) return <p className="p-12">Loading…</p>;
  if (!ok) return <p className="p-12">Supabase is not configured, so the dashboard cannot load. See .env.example.</p>;
  return (
    <div className="flex min-h-[calc(100vh-110px)]">
      <aside className="w-56 bg-ink text-white p-6 space-y-3 shrink-0">
        {[["Overview", "/dashboard"], ["Projects", "/dashboard/projects"], ["Answer Library", "/dashboard/library"], ["Billing", "/dashboard/billing"]].map(([l, h]) => <Link key={h} href={h} className="block hover:text-teal">{l}</Link>)}
        <button className="text-sm underline pt-6" onClick={async () => { await supabaseBrowser()?.auth.signOut(); window.location.href = "/"; }}>Sign out</button>
      </aside>
      <div className="flex-1 p-8 bg-paper">{children}</div>
    </div>
  );
}
