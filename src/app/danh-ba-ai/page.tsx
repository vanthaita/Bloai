import { DirectoryItem, auditDate } from "@/components/directory/DirectoryItem";
import Link from "next/link";
import groups from "@/lib/ai-directory/catalog.json";
import { getCanonicalSiteUrl } from "@/lib/seo-url";

type Props = { searchParams: Promise<{ q?: string | string[]; ok?: string }> };
export async function generateMetadata({ searchParams }: Props) {
  const { q, ok } = await searchParams;
  return {
    title: "Danh bạ 1.000 công cụ AI, website và SaaS",
    description:
      "Tra cứu công cụ AI theo nhu cầu tạo ảnh, làm video, viết, lập trình, học tập và tự động hóa doanh nghiệp.",
    alternates: { canonical: getCanonicalSiteUrl() + "/danh-ba-ai" },
    ...(q || ok ? { robots: { index: false, follow: true } } : {}),
  };
}
export default async function Page({ searchParams }: Props) {
  const {q: raw, ok} = await searchParams;
  const checkedOnly = ok === '1';
  const q = typeof raw === "string" ? raw.trim().slice(0, 120) : "";
  const norm = (s: string) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[đĐ]/g, "d")
      .toLowerCase();
  const terms = norm(q).split(/\s+/).filter(Boolean);
  const matches = groups.flatMap(g => g.items.filter(t => {
    if (checkedOnly && t.status !== "ok") return false;
    const haystack = norm([g.title,t.name,t.description].join(" "));
    return terms.every(term => haystack.includes(term));
  })).sort((a,b) => Number(b.status === "ok") - Number(a.status === "ok"));
  return (
    <main className="mx-auto max-w-3xl px-6 pb-20 pt-14">
      <h1 className="text-4xl font-bold tracking-tight">
        Danh bạ 1.000 công cụ AI
      </h1>
      <p className="my-4 leading-7">
        Tra công cụ theo tên hoặc công việc bằng tiếng Việt, có dấu hoặc không dấu. Liên kết được kiểm tra ngày {auditDate}.
      </p>
      <form action="/danh-ba-ai" className="my-7 flex flex-wrap items-end gap-3">
        <label className="grow text-sm font-semibold">
          Tìm theo tên, chủ đề hoặc từ khóa
          <input
            name="q"
            maxLength={120}
            defaultValue={q}
            placeholder="Ví dụ: video, podcast, viết"
            className="mt-2 block w-full border-b border-slate-500 p-2"
          />
        </label>
        <label className="basis-full text-sm"><input type="checkbox" name="ok" value="1" defaultChecked={checkedOnly} /> Chỉ hiện website phản hồi thành công</label>
        <button className="p-2 font-semibold underline">Tìm</button>
      </form>
      {(q || checkedOnly) && (
        <section>
          <h2 className="text-xl font-bold">
            {matches.length} kết quả {q && <>cho “{q}”</>}
          </h2>
          <ul className="my-4 space-y-4">
            {matches.map((t) => (
              <DirectoryItem key={t.url} tool={t} />
            ))}
          </ul>
          <Link href="/danh-ba-ai" className="underline">
            Xóa tìm kiếm
          </Link>
        </section>
      )}
      <h2 className="mt-8 text-2xl font-bold">Tra theo công việc</h2>
      <ul className="my-4 space-y-3">
        {groups.map((g) => (
          <li key={g.slug}>
            <Link
              className="font-semibold underline underline-offset-4"
              href={"/danh-ba-ai/" + g.slug}
            >
              {g.title}
            </Link>{" "}
            <span className="text-sm text-slate-600">
              · {g.items.length} công cụ
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-sm text-slate-600">
        Nguồn mô tả:{" "}
        <a
          className="underline"
          href="https://github.com/Durgesh-Vaigandla/AI-tools-database/tree/b99fd41e7d899c87e9243fe5761cf087921f4c7e"
        >
          AI Tools Database
        </a>{" "}
        ·{" "}
        <a className="underline" href="/licenses/ai-tools-database.txt">
          Giấy phép MIT
        </a>
        . Giá và điều kiện sử dụng do từng nhà cung cấp công bố.
      </p>
    </main>
  );
}
