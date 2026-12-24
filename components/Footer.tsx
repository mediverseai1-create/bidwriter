import Link from "next/link";
import Logo from "./Logo";
import { menus } from "@/lib/content";
export default function Footer() {
  const cols: [string, { label: string; href: string }[]][] = [
    ["Platform", menus.Platform], ["Use Cases", menus["Use Cases"]],
    ["Company", [...menus.Company, ...menus.Resources, { label: "Pricing", href: "/pricing" }]],
  ];
  return (
    <footer className="bg-ink text-white/75 pt-16 pb-8">
      <div className="mx-auto max-w-[1340px] px-6 lg:px-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm">
        <div><Logo size="text-4xl" /><p className="mt-4 max-w-xs">The AI response engine for B2B revenue teams.</p></div>
        {cols.map(([t, items]) => (
          <div key={t}><div className="text-white mb-4 font-semibold">{t}</div>
            <ul className="space-y-2.5">{items.map((i) => <li key={i.href}><Link href={i.href} className="hover:text-teal">{i.label}</Link></li>)}</ul></div>
        ))}
      </div>
      <div className="mx-auto max-w-[1340px] px-6 lg:px-12 mt-12 pt-6 border-t border-white/10 text-xs">© {new Date().getFullYear()} BidWriter. All rights reserved.</div>
    </footer>
  );
}
