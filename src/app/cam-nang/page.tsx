import { Library } from "@/components/workbench/Library";
import { getCanonicalSiteUrl } from "@/lib/seo-url";
export const metadata = {
  title: "100 cẩm nang thực hành công nghệ và AI",
  description:
    "Hướng dẫn có số liệu mẫu, công thức và công cụ cho người làm nội dung, phát triển phần mềm và AI.",
  alternates: { canonical: getCanonicalSiteUrl() + "/cam-nang" },
};
export default function Page() {
  return <Library guides />;
}
