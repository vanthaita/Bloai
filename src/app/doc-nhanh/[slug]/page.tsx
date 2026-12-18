import Link from "next/link";
import { notFound } from "next/navigation";
import { briefs } from "../briefs";
import { getCanonicalSiteUrl } from "@/lib/seo-url";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return briefs.map(({ slug }) => ({ slug }));
}
async function getBrief({ params }: Props) {
  const { slug } = await params;
  return briefs.find(b => b.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const b = await getBrief(props);
  return { title: b.title, description: b.summary, alternates: { canonical: getCanonicalSiteUrl() + "/doc-nhanh/" + b.slug } };
}
export default async function Page(props: Props) {
  const b = await getBrief(props);
  return <main className="mx-auto max-w-2xl px-6 py-12"><Link href="/doc-nhanh">← Đọc nhanh</Link><article>
    <p className="mt-8">{b.category}</p><h1 className="my-4 text-4xl font-bold">{b.title}</h1>
    {b.paragraphs.map(p => <p key={p} className="my-5 text-lg leading-relaxed">{p}</p>)}
  </article><aside className="mt-10 border-t pt-5"><Link className="underline" href="/contact">Liên hệ tài trợ chuyên mục Đọc nhanh</Link></aside></main>;
}
