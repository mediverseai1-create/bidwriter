import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-ink text-white/80 py-16">
      <div className="mx-auto max-w-[1340px] px-12 grid md:grid-cols-4 gap-10 text-sm">
        <div><div className="display text-3xl text-teal mb-3">bidwriter</div><p>Proposal and RFP software for the people behind every bid.</p></div>
        {[["Platform", ["Response Intelligence", "Answer Library", "Collaboration"]], ["Company", ["About", "Contact", "Pricing"]], ["Account", ["Sign In", "Sign Up"]]].map(([t, items]) => (
          <div key={t as string}><div className="text-white mb-3 font-semibold">{t as string}</div>
            <ul className="space-y-2">{(items as string[]).map((i) => <li key={i}><Link href={i === "Sign In" ? "/login" : i === "Sign Up" ? "/signup" : "/"}>{i}</Link></li>)}</ul></div>
        ))}
      </div>
    </footer>
  );
}
