import { Library } from "@/components/workbench/Library";
import { getCanonicalSiteUrl } from "@/lib/seo-url";
export const metadata = {
  title: "100 công cụ miễn phí cho công việc số và AI agent",
  description:
    "Tính dữ liệu, nội dung, AI, hình ảnh và vận hành với ví dụ thực hành và API công khai.",
  alternates: { canonical: getCanonicalSiteUrl() + "/cong-cu" },
};
export default function Page() {
  return <Library />;
}
