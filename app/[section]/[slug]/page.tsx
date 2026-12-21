import Link from "next/link";
import { notFound } from "next/navigation";
import { pages } from "@/lib/content";
export function generateStaticParams() { return pages.map((p) => ({ section: p.section, slug: p.slug })); }
export default async function Page({ params }: { params: Promise<{ section: string; slug: string }> }) {
  const { section, slug } = await params;
  const p = pages.find((x) => x.section === section && x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <section className="bg-ink text-paper"><div className="mx-auto max-w-[1100px] px-6 py-24">
        <div className="text-sm font-semibold border-b-2 border-teal inline-block pb-2 mb-8 capitalize">{section.replace("-", " ")}</div>
        <h1 className="display text-5xl md:text-6xl leading-tight">{p.title}</h1>
        <p className="mt-6 text-lg max-w-2xl text-white/80">{p.blurb}</p>
        <Link href="/signup" className="mt-8 inline-block rounded-full bg-teal text-ink px-7 py-3.5 font-medium">Sign Up Free</Link>
      </div></section>
      <section className="mx-auto max-w-[1100px] px-6 py-20 grid sm:grid-cols-2 gap-6">
        {p.points.map((x) => <div key={x} className="rounded-2xl bg-paper p-8 text-lg">{x}</div>)}
      </section>
    </>
  );
}
