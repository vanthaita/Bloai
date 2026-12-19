import { findTool, articleTitle } from "./tools";

// Editorial picks until a full weekly reporting window is available.
export const featuredTools = [
  "ngan-sach-token-cho-dau-vao",
  "ctr-ket-qua-tim-kiem",
  "thoi-gian-doc-ban-thao",
];
export const featuredGuides = [
  "nguoi-dung-hoat-dong-binh-quan-ngay",
  "do-chinh-xac-phan-loai-mau",
  "thoi-gian-truyen-tep-ly-tuong",
];
export function featuredLinks(slugs: string[], guide = false) {
  return slugs.map(slug => {
    const tool = findTool(slug);
    if (!tool) throw new Error("Unknown featured tool: " + slug);
    return { href: (guide ? "/cam-nang/" : "/cong-cu/") + slug, title: guide ? articleTitle(tool) : tool.title };
  });
}
