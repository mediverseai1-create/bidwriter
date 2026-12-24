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
  if (ok === null) return <p className="p-12">Loading workspace</p>;
  if (!ok) return <p className="p-12">The dashboard is temporarily unavailable. Please try again shortly.</p>;
  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-110px)]">
      <aside className="md:w-56 bg-ink text-white p-4 md:p-6 flex flex-wrap items-center gap-x-5 gap-y-2 md:block md:space-y-3 shrink-0">
        {[["Overview", "/dashboard"], ["Projects", "/dashboard/projects"], ["Answer Library", "/dashboard/library"], ["Billing", "/dashboard/billing"], ["Settings", "/dashboard/settings"]].map(([l, h]) => <Link key={h} href={h} className="block hover:text-teal">{l}</Link>)}
        <button className="text-sm underline md:pt-6" onClick={async () => { await supabaseBrowser()?.auth.signOut(); window.location.href = "/"; }}>Sign out</button>
      </aside>
      <div className="flex-1 min-w-0 p-4 md:p-8 bg-paper">{children}</div>
    </div>
  );
}
