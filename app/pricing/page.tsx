import Link from "next/link";
import { plans } from "@/lib/content";
export const metadata = { title: "Pricing — BidWriter" };
export default function Pricing() {
  return (
    <section className="bg-paper py-24"><div className="mx-auto max-w-[1200px] px-6">
      <h1 className="display text-6xl text-center">Simple plans for every bid team</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
        {plans.map((p) => (
          <div key={p.name} className="bg-white rounded-2xl p-8 flex flex-col">
            <h2 className="display text-3xl">{p.name}</h2>
            <div className="mt-4 text-5xl font-semibold">{p.price}</div><div className="text-sm text-ink/60">{p.note}</div>
            <ul className="mt-6 space-y-2 flex-1">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
            <Link href={p.href} className="mt-8 rounded-full bg-teal text-center py-3 font-medium">{p.cta}</Link>
          </div>
        ))}
      </div>
      <p className="text-center text-sm mt-8 text-ink/60">Paid access is activated only after payment is confirmed by our payment webhook. Payment links are in Stripe test mode.</p>
    </div></section>
  );
}
