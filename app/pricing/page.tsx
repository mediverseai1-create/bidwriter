import Link from "next/link";
import { plans } from "@/lib/content";
export const metadata = { title: "Pricing | BidWriter" };
export default function Pricing() {
  return (
    <section className="bg-paper py-24"><div className="mx-auto max-w-[1200px] px-6">
      <h1 className="display text-4xl sm:text-6xl text-center">Response capacity that scales with revenue</h1>
      <p className="mt-6 text-center text-lg text-ink/75">Every plan includes the full AI engine. One AI action is one drafted answer or one analyzed document.</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
        {plans.map((p) => (
          <div key={p.name} className="bg-white rounded-2xl p-8 flex flex-col">
            <h2 className="display text-3xl">{p.name}</h2><p className="mt-1 text-sm text-ink/60">{p.audience}</p>
            <div className="mt-4 text-5xl font-semibold">{p.price}</div><div className="text-sm text-ink/60">{p.note}</div>
            <ul className="mt-6 space-y-2 flex-1 list-disc pl-5">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <Link href={p.href} className="mt-8 rounded-full bg-teal text-center py-3 font-medium">Sign up</Link>
          </div>
        ))}
      </div>
    </div></section>
  );
}
