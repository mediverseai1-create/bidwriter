import Link from "next/link";
import { menus, pages, plans } from "@/lib/content";

const Tag = ({ children }: { children: React.ReactNode }) => (
  <div className="text-sm font-semibold border-b-2 border-teal inline-block pb-2 mb-8">{children}</div>
);
const CTA = () => (
  <div className="flex flex-wrap gap-4">
    <Link href="/signup" className="rounded-full bg-teal hover:bg-teal-d text-ink px-8 py-3.5 font-medium transition-colors">Sign up</Link>
    <Link href="/login" className="rounded-full border border-white/40 hover:bg-white/10 px-8 py-3.5 transition-colors">Sign in</Link>
  </div>
);
const Card = ({ q, a, level, why }: { q: string; a: string; level: string; why: string }) => (
  <div className="rounded-2xl bg-white text-ink p-6 shadow-2xl">
    <div className="flex items-center justify-between gap-3"><span className="rounded-full bg-teal/30 px-4 py-1 text-sm font-semibold">{level} confidence</span><span className="text-xs text-ink/50">Illustrative example</span></div>
    <p className="mt-4 font-semibold">{q}</p><p className="mt-2 text-sm text-ink/75">{a}</p><p className="mt-3 border-t pt-3 text-xs text-ink/60">{why}</p>
  </div>
);

export default function Home() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-[1340px] px-6 lg:px-12 py-16 lg:py-24 grid lg:grid-cols-[1.05fr_1fr] gap-14 items-center">
          <div>
            <Tag>AI-native RFP platform for B2B</Tag>
            <h1 className="display text-5xl sm:text-6xl lg:text-[72px] leading-[1.05]">Win more revenue from every <em className="text-teal">RFP</em></h1>
            <p className="mt-8 text-lg max-w-xl text-white/80">BidWriter&apos;s AI analyzes the buyer&apos;s document, drafts each answer from your approved evidence and flags the risk in every claim, so your team submits faster and bids more.</p>
            <div className="mt-10"><CTA /></div>
          </div>
          <div className="rounded-[28px] bg-gradient-to-br from-[#2b5a5c] via-[#1f4446] to-[#142629] p-6 sm:p-10 space-y-5">
            <Card q="Describe how customer data is protected at rest." a="Customer data is encrypted at rest using AES-256." level="High" why="Why: the Answer Library contains an approved statement that answers this directly." />
            <Card q="State your guaranteed uptime commitment." a="No approved uptime figure is available. Add your service level before submitting." level="Low" why="Why: the engine will not invent a number the library does not support." />
          </div>
        </div>
      </section>

      <section className="bg-paper py-24">
        <div className="mx-auto max-w-[1340px] px-6 lg:px-12">
          <Tag>The AI engine</Tag>
          <h2 className="display text-4xl sm:text-5xl max-w-3xl">Analyze, predict, decide, automate</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[["Analyzes", "Reads the RFP and isolates every question the bidder must answer."], ["Predicts", "Rates how well your evidence supports each draft: high, medium or low."], ["Decides", "Selects the approved content that bears on each question, and says when none does."], ["Automates", "Turns documents into question lists and questions into first drafts."]].map(([t, d]) => (
              <div key={t} className="bg-white rounded-2xl p-8"><h3 className="display text-3xl">{t}</h3><p className="mt-3 text-lg text-ink/75">{d}</p></div>))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1340px] px-6 lg:px-12 grid lg:grid-cols-3 gap-10">
          {[["Revenue", "Pursue more opportunities", "Automated extraction and drafting raise bid capacity without new headcount."], ["Cost", "Cut rework", "Approved answers are reused by the AI instead of rewritten by your experts."], ["Risk", "Submit claims you can defend", "Confidence ratings send reviewers to weakly supported statements first."]].map(([k, t, d]) => (
            <div key={k} className="border-t-2 border-teal pt-6"><div className="text-sm font-semibold">{k}</div><h3 className="display text-3xl mt-2">{t}</h3><p className="mt-3 text-lg text-ink/75">{d}</p></div>))}
        </div>
      </section>

      <section className="bg-paper py-24">
        <div className="mx-auto max-w-[1340px] px-6 lg:px-12">
          <Tag>Platform</Tag>
          <h2 className="display text-4xl sm:text-5xl max-w-3xl">One system from buyer document to finished response</h2>
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {menus.Platform.map((m) => (
              <Link key={m.href} href={m.href} className="bg-white rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <h3 className="display text-3xl">{m.label}</h3><p className="mt-3 text-lg text-ink/75">{pages.find((p) => m.href === `/${p.section}/${p.slug}`)?.blurb}</p>
              </Link>))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1340px] px-6 lg:px-12">
          <Tag>Use cases</Tag>
          <h2 className="display text-4xl sm:text-5xl max-w-3xl">Every formal evaluation your buyers run</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {menus["Use Cases"].map((m) => <Link key={m.href} href={m.href} className="rounded-2xl bg-ink text-paper p-8 min-h-[160px] flex items-end display text-3xl hover:bg-ink-2 transition-colors">{m.label}</Link>)}
          </div>
        </div>
      </section>

      <section className="bg-paper py-24">
        <div className="mx-auto max-w-[1340px] px-6 lg:px-12">
          <Tag>Pricing</Tag>
          <h2 className="display text-4xl sm:text-5xl">Scale AI capacity with your pipeline</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {plans.map((p) => (
              <div key={p.name} className="rounded-2xl bg-white p-7"><h3 className="display text-3xl">{p.name}</h3><div className="text-4xl font-semibold mt-3">{p.price}</div><div className="text-sm text-ink/60">{p.note}</div><p className="mt-3">{p.features[0]}</p><Link href={p.href} className="mt-6 block rounded-full bg-teal text-center py-3 font-medium">Sign up</Link></div>))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-paper py-24">
        <div className="mx-auto max-w-3xl px-6 text-center flex flex-col items-center gap-8"><h2 className="display text-4xl sm:text-5xl">Make response speed your competitive advantage</h2><CTA /></div>
      </section>
    </>
  );
}
