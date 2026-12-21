import Link from "next/link";
import { menus } from "@/lib/content";
export default function Footer() {
  const cols: [string, { label: string; href: string }[]][] = [
    ["Platform", menus.Platform], ["Use Cases", menus["Use Cases"]], ["Company", menus.Company], ["Resources", menus.Resources],
    ["Account", [{ label: "Sign In", href: "/login" }, { label: "Sign Up", href: "/signup" }, { label: "Pricing", href: "/pricing" }]],
  ];
  return (
    <footer className="bg-ink text-white/75 pt-20 pb-10">
      <div className="mx-auto max-w-[1340px] px-6 lg:px-12 grid sm:grid-cols-2 lg:grid-cols-[1.3fr_repeat(5,1fr)] gap-10 text-sm">
        <div><div className="display text-4xl text-teal mb-4">bidwriter</div><p className="max-w-xs">Proposal and RFP software for the people behind every bid.</p></div>
        {cols.map(([t, items]) => (
          <div key={t}><div className="text-white mb-4 font-semibold">{t}</div>
            <ul className="space-y-2.5">{items.map((i) => <li key={i.href}><Link href={i.href} className="hover:text-teal">{i.label}</Link></li>)}</ul></div>
        ))}
      </div>
      <div className="mx-auto max-w-[1340px] px-6 lg:px-12 mt-14 pt-6 border-t border-white/10 text-xs flex flex-wrap justify-between gap-3">
        <span>© {new Date().getFullYear()} BidWriter. All rights reserved.</span><span>AI drafts should always be reviewed by a person before submission.</span>
      </div>
    </footer>
  );
}
