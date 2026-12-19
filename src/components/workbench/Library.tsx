import Link from "next/link";
import { groups, tools, articleTitle } from "@/lib/workbench/tools";

export function Library({ guides = false }: { guides?: boolean }) {
  const path = guides ? "/cam-nang/" : "/cong-cu/";
  return (
    <main className="mx-auto max-w-6xl px-5 pb-16 pt-28">
      <h1 className="text-4xl font-extrabold tracking-tight">
        {guides ? "Cẩm nang thực hành" : "Công cụ Bloai"}
      </h1>
      <p className="my-4 max-w-2xl">
        {guides
          ? "100 bài hướng dẫn với dữ liệu mẫu, phương án so sánh và bài tập áp dụng."
          : "100 phép tính cho công việc số. Dùng ngay trên web hoặc gọi API từ trợ lý AI."}
      </p>
      <div className="flex flex-wrap gap-4 text-blue-800 underline">
        <Link href={guides ? "/cong-cu" : "/cam-nang"}>
          {guides ? "Mở thư viện công cụ" : "Đọc cẩm nang"}
        </Link>
        <a href="/api/tools/openapi">OpenAPI cho AI agent</a>
      </div>
      <nav className="my-7 flex flex-wrap gap-2" aria-label="Chọn chủ đề">
        {groups.map((g, i) => (
          <a
            key={g}
            className="rounded-full border bg-white px-3 py-1.5 text-sm"
            href={"#nhom-" + i}
          >
            {g}
          </a>
        ))}
      </nav>
      {groups.map((g, i) => (
        <section
          key={g}
          id={"nhom-" + i}
          className="scroll-mt-24 border-t py-7"
        >
          <h2 className="text-2xl font-bold">{g}</h2>
          <ul className="mt-4 grid gap-x-8 gap-y-3 md:grid-cols-2">
            {tools
              .filter((t) => t.group === g)
              .map((t) => (
                <li key={t.slug}>
                  <Link
                    className="font-medium hover:underline"
                    href={path + t.slug}
                  >
                    {guides ? articleTitle(t) : t.title}
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
