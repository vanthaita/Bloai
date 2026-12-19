import PromptShelf from "@/components/PromptShelf";
import { getCanonicalSiteUrl } from "@/lib/seo-url";
export const metadata = {
  title: "Kho prompt tạo ảnh AI bằng tiếng Việt",
  description:
    "12 prompt tạo ảnh bìa, ảnh sản phẩm, storyboard và poster. Sao chép mẫu hoặc lưu vào bộ sưu tập cá nhân trên thiết bị.",
  alternates: { canonical: getCanonicalSiteUrl() + "/kho-prompt" },
};
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-20 pt-14">
      <h1 className="text-4xl font-bold">Kho prompt tạo ảnh AI</h1>
      <p className="my-4 leading-7">
        Chọn mẫu theo việc bạn cần làm, thay phần trong ngoặc vuông rồi dán vào
        công cụ tạo ảnh. Bạn có thể lưu mẫu yêu thích trên trình duyệt này.
      </p>
      <PromptShelf />
    </main>
  );
}
