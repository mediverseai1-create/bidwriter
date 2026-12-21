import Link from "next/link";
import { plans } from "@/lib/content";

const Tag = ({ children }: { children: React.ReactNode }) => (
  <div className="text-sm font-semibold border-b-2 border-teal inline-block pb-2 mb-8">{children}</div>
);
const Bar = ({ label, level }: { label: string; level: 1 | 2 | 3 }) => (
  <div className="flex items-center gap-4 text-sm py-1.5">
    <span className="w-20">{label}</span>
    <span className="flex gap-1 flex-1">{[1, 2, 3].map((i) => <i key={i} className={`h-2 flex-1 rounded ${i <= level ? "bg-teal" : "bg-ink/10"}`} />)}</span>
    <span className="text-xs w-14 text-right font-semibold">{["", "LOW", "MEDIUM", "HIGH"][level]}</span>
  </div>
);

export default function Home() {
  return (
    <>
      <section className="bg-ink text-paper overflow-hidden">
        <div className="mx-auto max-w-[1340px] px-6 lg:px-12 pt-12 pb-0 lg:pt-12 grid lg:grid-cols-[1.05fr_1fr] gap-14 items-center">
          <div>
            <Tag>AI RFP Software</Tag>
            <h1 className="display text-5xl sm:text-7xl lg:text-[78px] leading-[1.05]">Built for the People Behind Every <em className="text-teal">Bid</em></h1>
            <p className="mt-8 text-lg max-w-xl text-white/75">BidWriter turns your approved answers into first drafts in seconds, so proposal teams spend their time on strategy instead of copy and paste.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/signup" className="rounded-full bg-teal hover:bg-teal-d text-ink px-8 py-3.5 font-medium transition-colors">Sign Up Free</Link>
              <Link href="/login" className="rounded-full border border-white/40 hover:bg-white/10 px-8 py-3.5 transition-colors">Sign In</Link>
            </div>
          </div>
          <div className="relative h-[380px] sm:h-[480px] lg:h-[640px] rounded-[28px] lg:rounded-b-none bg-gradient-to-br from-[#2b5a5c] via-[#1f4446] to-[#142629]">
            <div className="absolute -right-6 bottom-10 left-10 rounded-2xl bg-white text-ink p-6 shadow-2xl">
              <span className="rounded-full bg-teal/30 px-4 py-1 text-sm font-semibold">High Confidence</span>
              <p className="mt-4 font-semibold">1.0 &nbsp;Do you encrypt customer data at rest?</p>
              <p className="mt-2 text-sm text-ink/70">Yes. All stored data is encrypted at rest and access is limited by role.</p>
            </div>
            <div className="absolute left-8 top-8 rounded-xl bg-white/10 backdrop-blur px-4 py-3 text-sm">3 sources used</div>
          </div>
        </div>
      </section>

      <section className="bg-ink text-paper border-t border-white/10">
        <div className="mx-auto max-w-[1340px] px-6 lg:px-12 py-24 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <Tag>Response Intelligence</Tag>
            <h2 className="display text-4xl sm:text-6xl leading-tight">The Only AI <em>Specifically</em> Built for Winning Proposals</h2>
            <p className="mt-6 text-lg text-white/75 max-w-xl">Drafts come only from content your team has approved, and each one shows how much you can rely on it.</p>
            <ul className="list-disc pl-5 mt-6 space-y-2 text-lg"><li>One searchable library of approved answers</li><li>Fits each step of the response process</li><li>Never invents facts it cannot source</li></ul>
          </div>
          <div className="rounded-2xl bg-white text-ink p-7 shadow-xl">
            <span className="rounded-full bg-teal/30 px-4 py-1 text-sm font-semibold">High Confidence</span>
            <p className="mt-4 font-semibold">1.0 &nbsp;Does the platform integrate with SharePoint?</p>
            <p className="mt-3 text-sm">Yes, documents can be pulled in from connected sources and cited in each draft.</p>
            <div className="mt-6 border-t pt-4"><Bar label="Accurate" level={3} /><Bar label="Trusted" level={1} /><Bar label="Complete" level={2} /></div>
          </div>
        </div>
      </section>

      <section className="bg-paper py-24">
        <div className="mx-auto max-w-[1340px] px-6 lg:px-12">
          <Tag>Platform</Tag>
          <h2 className="display text-4xl sm:text-5xl max-w-3xl">Everything a bid team needs in one workspace</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {[["Response Intelligence", "AI drafts grounded in your library.", "/platform/response-intelligence"], ["Answer Library", "Tag, search and reuse approved answers.", "/platform/answer-library"], ["Collaboration", "Assign questions and track review status.", "/platform/collaboration"], ["Integrations", "Connect document stores and export results.", "/platform/integrations"], ["Security", "Per-user data isolation and server-side keys.", "/platform/security"], ["Exports", "Download finished responses as CSV.", "/use-cases/rfp-responses"]].map(([t, d, h]) => (
              <Link key={t} href={h} className="bg-white rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <h3 className="display text-3xl">{t}</h3><p className="mt-3 text-lg text-ink/75">{d}</p><span className="mt-5 inline-block text-teal-d font-medium">Learn more →</span>
              </Link>))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1340px] px-6 lg:px-12">
          <Tag>How it works</Tag>
          <h2 className="display text-4xl sm:text-5xl max-w-3xl">From kickoff to submission in three steps</h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[["1", "Import", "Add each question from the bid to a project."], ["2", "Draft", "Generate answers from your library with a confidence note."], ["3", "Review", "Edit, save the best answers back, and export."]].map(([n, t, d]) => (
              <div key={t}><div className="display text-7xl text-teal">{n}</div><h3 className="display text-3xl mt-2">{t}</h3><p className="mt-3 text-lg text-ink/75">{d}</p></div>))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-24">
        <div className="mx-auto max-w-[1340px] px-6 lg:px-12">
          <Tag>Use cases</Tag>
          <h2 className="display text-4xl sm:text-5xl max-w-3xl">One tool for every questionnaire</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[["RFP Responses", "/use-cases/rfp-responses"], ["Security Questionnaires", "/use-cases/security-questionnaires"], ["DDQs", "/use-cases/ddq"], ["Sales Teams", "/use-cases/sales-teams"]].map(([t, h]) => (
              <Link key={t} href={h} className="rounded-2xl bg-ink text-paper p-8 min-h-[160px] flex items-end display text-3xl hover:bg-ink-2 transition-colors">{t}</Link>))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1340px] px-6 lg:px-12">
          <Tag>Pricing</Tag>
          <h2 className="display text-4xl sm:text-5xl">Start free, upgrade when you win</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {plans.map((p) => (
              <div key={p.name} className="rounded-2xl border border-ink/10 p-7"><h3 className="display text-3xl">{p.name}</h3><div className="text-4xl font-semibold mt-3">{p.price}</div><div className="text-sm text-ink/60">{p.note}</div></div>))}
          </div>
          <Link href="/pricing" className="mt-8 inline-block rounded-full border border-ink px-7 py-3">Compare plans</Link>
        </div>
      </section>

      <section className="bg-ink text-paper py-24 text-center">
        <h2 className="display text-4xl sm:text-5xl px-6">Ready to write your next bid faster?</h2>
        <div className="mt-8 flex gap-4 justify-center"><Link href="/signup" className="rounded-full bg-teal text-ink px-8 py-3.5 font-medium">Sign Up Free</Link><Link href="/login" className="rounded-full border border-white/40 px-8 py-3.5">Sign In</Link></div>
      </section>
    </>
  );
}
