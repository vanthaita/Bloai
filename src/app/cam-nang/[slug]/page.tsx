import {GuideEntry} from "@/components/workbench/GuideEntry";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findTool, tools, articleTitle } from "@/lib/workbench/tools";
import refs from "@/lib/workbench/references.json";
import { article } from "@/lib/workbench/guide";
import { getCanonicalSiteUrl } from "@/lib/seo-url";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return tools.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const t = findTool((await params).slug) ?? notFound();
  return {
    title: articleTitle(t),
    description: t.editorial.note,
    alternates: { canonical: getCanonicalSiteUrl() + "/cam-nang/" + t.slug },
  };
}
export default async function Page({ params }: Props) {
  const t = findTool((await params).slug) ?? notFound();
  const sections = article(t);
  const reference = refs[t.slug as keyof typeof refs];
  const minutes = Math.max(
    1,
    Math.round(
      sections
        .flatMap((s) => s.paragraphs)
        .join(" ")
        .split(/\s+/).length / 200,
    ),
  );
  return (
    <main className="mx-auto max-w-3xl px-5 pb-16 pt-28"><GuideEntry slug={t.slug} />
      <Link className="text-blue-800" href="/cam-nang">
        ← Cẩm nang thực hành
      </Link>
      <article>
        <header className="my-7 border-b pb-5">
          <p className="text-sm text-slate-600">
            {t.group} · Khoảng {minutes} phút đọc
          </p>
          <h1 className="my-3 text-4xl font-extrabold">{articleTitle(t)}</h1>
          <Link href={"/cong-cu/" + t.slug} className="text-blue-800 underline">
            Mở công cụ để thử với dữ liệu mẫu
          </Link>
        </header>
        {sections.map((s) => (
          <section key={s.heading} className="mb-7">
            <h2 className="mb-3 text-2xl font-bold">{s.heading}</h2>
            {s.paragraphs.map((p) => (
              <p key={p} className="my-3 text-lg leading-relaxed">
                {p}
              </p>
            ))}
          </section>
        ))}
        {reference && (
          <p className="mb-6">
            Tài liệu liên quan:{" "}
            <a className="underline" href={reference.url}>
              {reference.label}
            </a>
          </p>
        )}
      </article>
      <Link
        className="font-bold text-blue-800 underline"
        href={"/cong-cu/" + t.slug}
      >
        {t.title} →
      </Link>
    </main>
  );
}
