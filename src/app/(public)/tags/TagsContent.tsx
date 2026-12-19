"use client";

import React from "react";
import Link from "next/link";
import { api } from "@/trpc/react";
import { slugify } from "@/types/helper.type";
import { CANONICAL_SITE_URL } from "@/lib/seo-url";

const TagsContent = () => {
  const { data, isLoading, error } = api.blog.getAllTags.useQuery({
    page: 1,
    limit: 100,
  });

  const generateSchemaItemList = () => {
    if (!data || !data.tags || data.tags.length === 0) {
      return [
        {
          "@type": "ListItem",
          position: 1,
          name: "AI Tong Quat",
          url: `${CANONICAL_SITE_URL}/tag/ai-tong-quat`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Xu Ly Ngon Ngu Tu Nhien",
          url: `${CANONICAL_SITE_URL}/tag/xu-ly-ngon-ngu-tu-nhien`,
        },
      ];
    }
    return data.tags.slice(0, 10).map((tag, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: tag.name,
      url: `${CANONICAL_SITE_URL}/tag/${slugify(tag.name)}`,
    }));
  };

  const tagsSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Chuyên mục và Chủ đề AI | Bloai Blog",
    description:
      "Khám phá danh sách các chuyên mục và chủ đề nổi bật về Trí Tuệ Nhân Tạo (AI) trên Bloai Blog. Tìm đọc các bài viết theo lĩnh vực bạn quan tâm.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: generateSchemaItemList(),
    },
  };

  return (
    <main className="mx-auto max-w-2xl px-6 pb-20 pt-32 text-slate-900">
      <h1 className="text-4xl font-bold tracking-tight">Danh mục</h1>
      {isLoading ? (
        <p role="status" className="mt-6">
          Đang tải chủ đề…
        </p>
      ) : error ? (
        <p role="alert" className="mt-6">
          Không thể tải danh mục. Vui lòng tải lại trang.
        </p>
      ) : data?.tags.length ? (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(tagsSchema).replace(/</g, "\\u003c"),
            }}
          />
          <ul className="mt-8 space-y-6">
            {data.tags.map((tag) => (
              <li key={tag.id}>
                <Link
                  className="text-lg font-semibold underline-offset-4 hover:underline focus-visible:underline"
                  href={"/tag/" + slugify(tag.name)}
                >
                  {tag.name}
                </Link>
                <span className="ml-2 text-sm text-slate-600">
                  {tag._count?.blogs ?? 0} bài
                </span>
                {tag.description && (
                  <p className="mt-1 leading-relaxed text-slate-700">
                    {tag.description}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-6">Chưa có chủ đề.</p>
      )}
    </main>
  );
};
export default TagsContent;
