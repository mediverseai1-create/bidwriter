"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { menus } from "@/lib/content";
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  return (
    <div className="lg:hidden relative">
      <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="flex flex-col gap-1.5 p-2">
        {[0, 1, 2].map((i) => <span key={i} className="block h-0.5 w-6 bg-ink" />)}
      </button>
      {open && (
        <div className="absolute right-0 top-12 w-64 max-h-[75vh] overflow-y-auto bg-white shadow-xl rounded-xl p-4 space-y-2">
          {[...Object.values(menus).flat(), { label: "Pricing", href: "/pricing" }].map((m) => <Link key={m.href} href={m.href} className="block">{m.label}</Link>)}
          <Link href="/login" className="block font-medium">Sign in</Link>
          <Link href="/signup" className="block rounded-full bg-teal text-center py-2">Sign up</Link>
        </div>
      )}
    </div>
  );
}
