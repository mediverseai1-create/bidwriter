import Link from "next/link";
import { notFound } from "next/navigation";
import { pages } from "@/lib/content";
export const dynamicParams = false;
export function generateStaticParams() { return pages.map((p) => ({ section: p.section, slug: p.slug })); }
const find = async (params: Promise<{ section: string; slug: string }>) => { const { section, slug } = await params; return pages.find((x) => x.section === section && x.slug === slug); };
export async function generateMetadata({ params }: { params: Promise<{ section: string; slug: string }> }) {
  const p = await find(params);
  return p ? { title: `${p.title} | BidWriter`, description: p.blurb } : {};
}
export default async function Page({ params }: { params: Promise<{ section: string; slug: string }> }) {
  const p = await find(params);
  if (!p) notFound();
  return (
    <>
      <section className="bg-ink text-paper"><div className="mx-auto max-w-[1100px] px-6 py-24">
        <div className="text-sm font-semibold border-b-2 border-teal inline-block pb-2 mb-8 capitalize">{p.section.replace("-", " ")}</div>
        <h1 className="display text-4xl md:text-6xl leading-tight">{p.title}</h1>
        <p className="mt-6 text-lg max-w-2xl text-white/80">{p.blurb}</p>
        <Link href="/signup" className="mt-8 inline-block rounded-full bg-teal text-ink px-7 py-3.5 font-medium">Sign up</Link>
      </div></section>
      <section className="mx-auto max-w-[1100px] px-6 py-20 grid sm:grid-cols-2 gap-6">
        {p.points.map(([t, d]) => <div key={t} className="rounded-2xl bg-paper p-8"><h2 className="display text-2xl">{t}</h2><p className="mt-3 text-lg text-ink/75">{d}</p></div>)}
      </section>
    </>
  );
}
