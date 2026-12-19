import Link from "next/link";
import Builder from "./Builder";
import { getCanonicalSiteUrl } from "@/lib/seo-url";
import { campaignBriefs } from "../campaign-briefs";

export const metadata = {
  title: "Công cụ tạo link UTM miễn phí",
  description: "Tạo URL gắn nguồn, kênh, chiến dịch và vị trí cho bài đăng hoặc newsletter ngay trong trình duyệt.",
  alternates: { canonical: getCanonicalSiteUrl() + "/doc-nhanh/tao-link-utm" },
};
export default function Page() {
  return <main className="mx-auto max-w-2xl px-6 pb-12 pt-28">
    <Link href="/doc-nhanh">← Đọc nhanh</Link>
    <h1 className="mt-4 text-4xl font-bold">Tạo link UTM</h1>
    <p className="mt-3">Gắn nhãn đường dẫn trước khi chia sẻ để biết người đọc đến từ bản tin, mạng xã hội hay mã QR. Công cụ xử lý URL ngay trên thiết bị của bạn.</p>
    <Builder />
    <h2 className="text-xl font-bold">Hướng dẫn theo tình huống</h2>
    <ul>{campaignBriefs.map(b => <li key={b.slug} className="mt-2"><Link className="underline" href={`/doc-nhanh/${b.slug}`}>{b.title}</Link></li>)}</ul>
  </main>;
}
