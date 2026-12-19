import Link from "next/link";
import { notFound } from "next/navigation";
import { Calculator } from "@/components/workbench/Calculator";
import { tools, findTool, formula, articleTitle } from "@/lib/workbench/tools";
import { getCanonicalSiteUrl } from "@/lib/seo-url";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return tools.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const t = findTool((await params).slug) ?? notFound();
  return {
    title: t.title,
    description: t.scenario,
    alternates: { canonical: getCanonicalSiteUrl() + "/cong-cu/" + t.slug },
  };
}
export default async function Page({ params }: Props) {
  const t = findTool((await params).slug) ?? notFound();
  const api = "/api/tools/" + t.slug + "?a=" + t.a.value + "&b=" + t.b.value;
  return (
    <main className="mx-auto max-w-3xl px-5 pb-16 pt-28">
      <Link className="text-blue-800" href="/cong-cu">
        ← Công cụ Bloai
      </Link>
      <p className="mt-6 text-sm font-bold text-slate-600">{t.group}</p>
      <h1 className="mt-2 text-4xl font-extrabold">{t.title}</h1>
      <p className="mt-4">{t.scenario}</p>
      <Calculator tool={{ slug: t.slug, a: t.a, b: t.b }} />
      <h2 className="text-xl font-bold">Cách tính</h2>
      <p className="my-3">
        {formula(t)}. Đơn vị kết quả: {t.unit}. A là {t.a.label.toLowerCase()},
        B là {t.b.label.toLowerCase()}.
      </p>
      <p>{t.caution}</p>
      <h2 className="mt-8 text-xl font-bold">Gọi từ AI agent</h2>
      <p className="my-2">
        Gửi GET với hai tham số số, dùng dấu chấm cho phần thập phân. Phản hồi
        JSON có giá trị và đơn vị.
      </p>
      <a
        href={api}
        className="font-mono block break-all rounded bg-slate-100 p-3 text-sm text-blue-800"
      >
        {getCanonicalSiteUrl() + api}
      </a>
      <h2 className="mt-8 text-xl font-bold">Bài hướng dẫn</h2>
      <Link className="text-blue-800 underline" href={"/cam-nang/" + t.slug}>
        {articleTitle(t)}
      </Link>
    </main>
  );
}
