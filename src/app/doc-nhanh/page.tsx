export const dynamic = 'force-dynamic';
import Link from "next/link";
import { publishedBriefs } from "./briefs";
import { getCanonicalSiteUrl } from "@/lib/seo-url";

export const metadata = { title: "Đọc nhanh", description: "Bài ngắn tiếng Việt để thử ngay trong công việc, học tập và sáng tạo.", alternates: { canonical: getCanonicalSiteUrl() + "/doc-nhanh" } };

export default function Page() {
  return <main className="mx-auto max-w-3xl px-6 py-12"><h1 className="text-4xl font-bold">Đọc nhanh</h1>
    {publishedBriefs().map(b => <article key={b.slug} className="border-b py-6"><p>{b.category}</p><h2 className="my-2 text-2xl font-bold"><Link href={`/doc-nhanh/${b.slug}`}>{b.title}</Link></h2><p>{b.summary}</p></article>)}
  </main>;
}

