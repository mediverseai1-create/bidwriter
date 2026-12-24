import Link from "next/link";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import { menus } from "@/lib/content";
export default function Header() {
  const drop = (n: string) => (
    <div key={n} className="group relative py-6">
      <button type="button" className="inline-flex items-center gap-1.5">{n}<span className="h-1.5 w-1.5 -mt-1 rotate-45 border-b border-r border-current" /></button>
      <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition absolute left-0 top-full w-60 bg-white shadow-xl rounded-xl p-3 border border-black/5">
        {menus[n].map((m) => <Link key={m.href} href={m.href} className="block px-3 py-2 rounded-lg hover:bg-paper">{m.label}</Link>)}
      </div>
    </div>
  );
  return (
    <header className="sticky top-0 z-50 bg-white h-[78px] border-b border-black/5">
      <div className="mx-auto max-w-[1340px] h-full px-6 lg:px-12 flex items-center justify-between">
        <Logo />
        <nav className="hidden lg:flex items-center gap-6 xl:gap-9 text-base xl:text-[17px]">
          {drop("Platform")}{drop("Use Cases")}
          <Link href="/pricing" className="hover:text-teal-d">Pricing</Link>
          {drop("Company")}{drop("Resources")}
          <Link href="/login" className="font-medium border-b-2 border-ink pb-0.5">Sign in</Link>
          <Link href="/signup" className="rounded-full bg-teal hover:bg-teal-d px-5 py-2 text-base transition-colors">Sign up</Link>
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
