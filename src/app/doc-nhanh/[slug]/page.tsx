import { campaignBriefs } from '../campaign-briefs';
export const dynamic = 'force-dynamic';
import Link from "next/link";
import { notFound } from "next/navigation";
import { publishedBriefs } from "../briefs";
import { getCanonicalSiteUrl } from "@/lib/seo-url";

type Props = { params: Promise<{ slug: string }> };

type Brief = ReturnType<typeof publishedBriefs>[number] & { source?: { url: string; label: string } };

async function getBrief({ params }: Props): Promise<Brief> {
  const { slug } = await params;
  return publishedBriefs().find(b => b.slug === slug) ?? notFound();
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
    {b.source && <p className="my-5">Tài liệu chính thức: <a className="underline" href={b.source.url}>{b.source.label}</a></p>}
    {campaignBriefs.some(guide => guide.slug === b.slug) && <div className="space-y-4"><p>Nguồn kỹ thuật: <a className="underline" href="https://support.google.com/analytics/answer/10917952?hl=vi">Google Analytics – tham số chiến dịch UTM</a></p><Link className="font-bold underline" href="/doc-nhanh/tao-link-utm">Tạo link UTM cho chiến dịch của bạn →</Link></div>}
  </article><aside className="mt-10 border-t pt-5"><Link className="underline" href="/contact">Liên hệ tài trợ chuyên mục Đọc nhanh</Link></aside></main>;
}

