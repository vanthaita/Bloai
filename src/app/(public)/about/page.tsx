import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Giới thiệu Bloai Blog — Tin Tức Công Nghệ, Lập Trình & AI",
  description:
    "Bloai Blog là trang tin tức hàng đầu về Lập trình, Công nghệ, AI và SEO tại Việt Nam. Đọc phân tích chuyên sâu, hướng dẫn thực tế và cập nhật xu hướng công nghệ mới nhất.",
  alternates: {
    canonical: "https://www.bloai.blog/about",
  },
  openGraph: {
    type: "website",
    url: "https://www.bloai.blog/about",
    siteName: "Bloai Blog",
    title: "Giới thiệu Bloai Blog — Tin Tức Công Nghệ, Lập Trình & AI",
    description:
      "Bloai Blog là trang tin tức hàng đầu về Lập trình, Công nghệ, AI và SEO tại Việt Nam. Phân tích chuyên sâu, xu hướng mới nhất.",
    locale: "vi_VN",
    images: [
      {
        url: "https://www.bloai.blog/images/Logo/android-chrome-512x512.png",
        width: 1200,
        height: 630,
        alt: "Bloai Blog - Về chúng tôi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@Bloai_Team",
    title: "Giới thiệu Bloai Blog — Tin Tức Công Nghệ, Lập Trình & AI",
    description:
      "Trang tin tức hàng đầu về Lập trình, Công nghệ, AI và SEO tại Việt Nam.",
    images: ["https://www.bloai.blog/images/Logo/android-chrome-512x512.png"],
  },
};

const sections = [
  [
    "KIẾN THỨC CỐT LÕI",
    "Các bài viết phân tích chuyên sâu về Lập trình, AI, SEO và Công nghệ, từ thuật toán cơ sở đến ứng dụng thực tiễn.",
  ],
  [
    "ỨNG DỤNG THỰC TẾ",
    "Phân tích và mổ xẻ cách Công nghệ và AI đang tái định hình các ngành công nghiệp, phát triển phần mềm và sáng tạo.",
  ],
  [
    "BẢN TIN CÔNG NGHỆ",
    "Cập nhật liên tục 24/7 về các nghiên cứu đột phá, các thương vụ sáp nhập và tin tức độc quyền từ Thung lũng Silicon.",
  ],
  [
    "CÔNG CỤ TỐI ƯU",
    "Đánh giá khách quan và thử nghiệm thực tế các công cụ Lập trình, SEO và AI mới nhất để tối ưu hóa hiệu suất.",
  ],
  [
    "KHÁCH QUAN & ĐỘC LẬP",
    "Thông tin được kiểm chứng đa chiều, không thiên vị, mang đến góc nhìn trung thực nhất về bức tranh Công nghệ toàn cầu.",
  ],
  [
    "CHUYÊN SÂU & ĐẮT GIÁ",
    "Không chỉ đưa tin, chúng tôi phân tích tác động sâu rộng của từng dòng code đến kinh tế và xã hội.",
  ],
  [
    "CỘNG ĐỒNG TINH HOA",
    "Nơi quy tụ các chuyên gia, nhà nghiên cứu và những cá nhân đam mê công nghệ hàng đầu.",
  ],
] as const;
export default function AboutPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 pb-20 pt-32 text-slate-900 [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:mt-6 [&_h3]:font-semibold [&_p]:mt-2 [&_p]:leading-7">
      <h1 className="text-4xl font-bold tracking-tight">
        Từ sứ mệnh đến tầm nhìn
      </h1>
      {sections.slice(0, 4).map(([title, desc]) => (
        <section key={title}>
          <h3>{title}</h3>
          <p>{desc}</p>
        </section>
      ))}
      <section id="why-us">
        <h2>Giá trị tòa soạn</h2>
        {sections.slice(4).map(([title, desc], i) => (
          <div key={title}>
            <h3>
              Tiêu chuẩn {i + 1} · {title}
            </h3>
            <p>{desc}</p>
          </div>
        ))}
      </section>
      <section>
        <h2>Hội đồng biên tập</h2>
        <h3>Bloai News Team</h3>
        <p>
          Được vận hành bởi hội đồng biên tập giàu kinh nghiệm, xuất thân từ các
          khối ngành kỹ thuật phần mềm và khoa học máy tính (UIT). Chúng tôi áp
          dụng quy trình kiểm duyệt nội dung khắt khe chuẩn báo chí:
        </p>
        <ul className="mt-3 space-y-1">
          <li>Xác thực nguồn tin</li>
          <li>Phân tích chuyên sâu</li>
          <li>Tối ưu trải nghiệm đọc</li>
          <li>Bảo mật dữ liệu</li>
        </ul>
        <h3>Tòa soạn Bloai</h3>
        <p>Tổng Biên Tập &amp; Chuyên gia Công nghệ</p>
      </section>
      <section>
        <h2>Liên hệ tòa soạn</h2>
        <p>
          Chúng tôi luôn chào đón các chuyên gia, nhà báo công nghệ và các tổ
          chức cùng chung tay xây dựng hệ sinh thái thông tin AI minh bạch, giá
          trị.
        </p>
        <ul className="mt-3 space-y-1">
          <li>Chuyên gia AI</li>
          <li>Nhà nghiên cứu</li>
          <li>Doanh nghiệp công nghệ</li>
          <li>Ký giả báo chí</li>
        </ul>
        <h3>Hộp thư điện tử</h3>
        <a
          className="underline underline-offset-4"
          href="mailto:22521330uit@gmail.com"
        >
          22521330uit@gmail.com
        </a>
        <h3>Kết nối mạng xã hội</h3>
        <a
          className="underline underline-offset-4"
          href="https://www.facebook.com/blogbloai"
        >
          Facebook của Bloai
        </a>
      </section>
      <section id="get-started">
        <h2>Bắt đầu ngay hôm nay</h2>
        <p>
          Trở thành độc giả thường xuyên để không bỏ lỡ những bài phân tích sâu
          sắc nhất về thời đại Trí tuệ nhân tạo.
        </p>
        <Link
          className="mt-3 inline-block underline underline-offset-4"
          href="/"
        >
          Đọc bản tin mới nhất →
        </Link>
      </section>
    </main>
  );
}
