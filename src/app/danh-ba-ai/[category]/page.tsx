import Link from "next/link";
import { notFound } from "next/navigation";
import groups from "@/lib/ai-directory/catalog.json";
import { getCanonicalSiteUrl } from "@/lib/seo-url";
type Props = { params: Promise<{ category: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return groups.map((g) => ({ category: g.slug }));
}
async function group({ params }: Props) {
  const { category } = await params;
  return groups.find((g) => g.slug === category) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const g = await group(props);
  return {
    title: g.title + " · Danh bạ AI",
    description: `Khám phá ${g.items.length} công cụ AI trong nhóm ${g.title.toLowerCase()}, kèm mô tả chức năng và website sản phẩm.`,
    alternates: { canonical: getCanonicalSiteUrl() + "/danh-ba-ai/" + g.slug },
  };
}
export default async function Page(props: Props) {
  const g = await group(props);
  return (
    <main className="mx-auto max-w-3xl px-6 pb-20 pt-14">
      <Link href="/danh-ba-ai" className="underline">
        ← Danh bạ AI
      </Link>
      <h1 className="mt-5 text-4xl font-bold">{g.title}</h1>
      <p className="mt-3">{g.items.length} công cụ AI</p>
      <ul className="mt-8 space-y-6">
        {g.items.map((t) => (
          <li key={t.url}>
            <h2 className="text-lg font-semibold">
              <a
                className="underline underline-offset-4"
                href={t.url}
                rel="external"
              >
                {t.name}
              </a>
            </h2>
            <p className="mt-1 leading-relaxed" lang="en">
              {t.description}
            </p>
          </li>
        ))}
      </ul>
      <Link className="mt-8 block underline" href="/danh-ba-ai">
        Tìm trong toàn bộ danh bạ
      </Link>
    </main>
  );
}
