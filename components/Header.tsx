import Link from "next/link";
import { menus } from "@/lib/content";
const items = ["Platform", "Use Cases", "Pricing", "Customers", "Company", "Resources"];
export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white h-[78px] border-b border-black/5">
      <div className="mx-auto max-w-[1340px] h-full px-6 lg:px-12 flex items-center justify-between">
        <Link href="/" className="display text-[34px] text-teal leading-none">bidwriter</Link>
        <nav className="hidden lg:flex items-center gap-9 text-[17px]">
          {items.map((n) => menus[n] && n !== "Customers" ? (
            <div key={n} className="group relative py-6">
              <span className="cursor-pointer">{n} <span className="text-xs">⌄</span></span>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition absolute left-0 top-full w-60 bg-white shadow-xl rounded-xl p-3 border border-black/5">
                {menus[n].map((m) => <Link key={m.href} href={m.href} className="block px-3 py-2 rounded-lg hover:bg-paper">{m.label}</Link>)}
              </div>
            </div>
          ) : <Link key={n} href={n === "Pricing" ? "/pricing" : "/customers"} className="hover:text-teal-d">{n}</Link>)}
          <Link href="/login" className="font-medium border-b-2 border-ink pb-0.5">Sign In</Link>
          <Link href="/signup" className="rounded-full bg-teal hover:bg-teal-d px-5 py-2 text-base text-ink transition-colors">Sign Up</Link>
        </nav>
        <details className="lg:hidden relative">
          <summary className="list-none cursor-pointer text-2xl">☰</summary>
          <div className="absolute right-0 top-10 w-64 max-h-[75vh] overflow-y-auto bg-white shadow-xl rounded-xl p-4 space-y-2">
            {Object.values(menus).flat().map((m) => <Link key={m.href} href={m.href} className="block">{m.label}</Link>)}
            <Link href="/pricing" className="block">Pricing</Link>
            <Link href="/login" className="block font-medium">Sign In</Link>
            <Link href="/signup" className="block rounded-full bg-teal text-center py-2">Sign Up</Link>
          </div>
        </details>
      </div>
    </header>
  );
}
