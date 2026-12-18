# BloAI Tech - Khám phá thế giới AI cùng chúng tôi

## Chúng tôi mang đến điều gì

### Kiến thức AI từ cơ bản đến nâng cao
Các bài viết dễ hiểu về học AI cho người mới bắt đầu, giúp bạn tiếp cận công nghệ này mà không cần kiến thức chuyên sâu.

### Hướng dẫn ứng dụng AI vào thực tế
Học cách sử dụng AI trong cuộc sống, từ công nghệ chatbot, tạo nội dung bằng AI, đến lập trình AI cơ bản.

### Cập nhật xu hướng AI mới nhất
Blog cung cấp thông tin mới về công nghệ AI, giúp bạn không bỏ lỡ bất kỳ đổi mới nào trong lĩnh vực này.

### Tài nguyên và công cụ AI hữu ích
Chúng tôi giới thiệu các nền tảng AI miễn phí, khóa học AI online, cùng với mẹo tối ưu hóa AI cho công việc và học tập.

## 💡 Tại sao bạn nên theo dõi blog này?

✅ **Dành cho mọi cấp độ**  
Dù bạn là người mới hay đã có nền tảng, blog đều có nội dung phù hợp với bạn.

✅ **Nội dung dễ đọc, dễ hiểu**  
Chúng tôi giúp bạn học AI mà không cảm thấy quá tải.

✅ **Cộng đồng hỗ trợ**  
Bạn có thể đặt câu hỏi, thảo luận và học hỏi cùng những người đam mê AI khác.

## Đội ngũ phát triển

**Nhóm BloAI**  
Dự án được phát triển bởi nhóm sinh viên Đại học Công Nghệ Thông Tin - UIT trong khuôn khổ môn học IE204 - SEO. Chúng tôi áp dụng:

- SEO On-page/Off-page
- Content Marketing
- Technical SEO
- Phân tích dữ liệu

![Nhóm BloAI](https://www.bloai.blog/path-to-image.jpg)  
*Nhóm BloAI - Nhà phát triển & Content Creator*

**Liên hệ qua email:**  
[22521330uit@gmail.com](mailto:22521330uit@gmail.com)

**Theo dõi chúng tôi:**  
[Social media links]

## 📢 Bắt đầu ngay!

📌 **Khám phá ngay blog của chúng tôi** và bắt đầu hành trình với trí tuệ nhân tạo! Đừng quên theo dõi để nhận cập nhật mới nhất về AI và đón đọc những bài viết hữu ích nhất.

[Khám Phá Blog](#)

## PostgreSQL thứ hai cho nội dung bài viết

Production giữ phần ghi bài mới ở Neon chính với `BLOG_SECONDARY_WRITE_PERCENT=0`. Cấu hình tách Markdown chỉ dành cho nhu cầu dung lượng lưu trữ. Hạn mức CU-hours của Neon tính riêng cho từng project, theo kích thước và thời gian chạy của các compute. [Cách Neon tính CU-hours](https://neon.com/docs/introduction/plans#compute)

Neon thứ hai nhận lượt xem mới qua [bảng bộ đếm](prisma/secondary/blog-view-counter.sql), gồm ID bài và tổng số lượt mới. Trang chi tiết cộng số lượt này với số lịch sử. Job Vercel chạy mỗi ngày vào khoảng 04:00–04:59 giờ Việt Nam để cập nhật số lượt trên thẻ bài và bảng xếp hạng. Dùng `CRON_SECRET` trong môi trường production và áp dụng migration `Blog.syncedViewCount` trên Neon chính trước khi deploy.

Bloai dùng `DATABASE_URL` cho tài khoản, metadata bài viết, slug, tag, bình luận, newsletter và nội dung đã lưu. Khi bật Neon thứ hai, một phần bài mới chỉ lưu phần Markdown trên Neon thứ hai. Neon chính vẫn giữ metadata và mã phiên bản nội dung để các trang danh sách, liên kết và sitemap tiếp tục hoạt động. Bài cũ và các lần sửa tiếp tục dùng nơi đã lưu nội dung.

### Triển khai

1. Trong tài khoản Neon riêng, tạo một project và chọn vùng gần ứng dụng. Chạy [SQL khởi tạo bảng nội dung](prisma/secondary/blog-body.sql) trong SQL Editor của project đó. Chỉ dùng project này cho một môi trường Bloai.
2. Trên môi trường hiện tại, kiểm tra `DATABASE_URL` trỏ đến project chính. Chạy `npm run db:migrate` để thêm cột `Blog.bodyVersion` trước khi deploy mã mới. Với Neon, có thể cấp URL direct qua `DATABASE_URL` cho riêng tiến trình chạy migration. Giữ cấu hình kết nối của ứng dụng như hiện tại.
3. Đặt `DATABASE_URL_SECONDARY` bằng URL pooled của project mới trong biến môi trường phía server. Đặt `BLOG_SECONDARY_WRITE_PERCENT=0` cho lần deploy đầu nếu muốn kiểm tra ứng dụng trước khi bật ghi. Sau khi kiểm tra, đặt `50` để chia khoảng một nửa số bài mới theo slug, hoặc `100` để đưa toàn bộ Markdown của bài mới sang Neon thứ hai khi Neon chính gần đầy. Tỷ lệ tính theo số bài, dung lượng thực tế phụ thuộc độ dài từng bài.
4. Trên môi trường thử nghiệm, kiểm tra một bài cũ và tạo một bài mới ở mỗi mức `0` và `100`. Kiểm tra trang chi tiết, tìm kiếm theo một cụm chỉ có trong thân bài, chỉnh sửa và sitemap. Form xuất bản dùng luồng phân bổ này. Các script seed ghi Prisma trực tiếp vẫn tạo bài tại Neon chính.

Sau khi có bài lưu nội dung từ xa, giữ `DATABASE_URL_SECONDARY` khi đưa tỷ lệ về `0` để ứng dụng vẫn đọc các bài đó. Nếu Neon thứ hai gián đoạn, các bài lưu tại Neon chính vẫn mở bình thường và danh sách vẫn hiện metadata. Việc ghi nội dung cần Neon thứ hai sẽ báo lỗi, để tránh tạo bản ghi bài viết trỏ đến nội dung chưa lưu.

Theo dõi dung lượng và compute trên từng project tại Neon Console. Tách nội dung mới giúp giảm tốc độ tăng dung lượng ở Neon chính nhưng dung lượng hiện tại và phần metadata vẫn nằm ở đó. Mỗi lần sửa nội dung từ xa tạo phiên bản mới. Khi cần thu gọn, sao lưu cả hai project, tạm dừng truy cập và ghi, rồi đối chiếu `BlogBody.version` với toàn bộ `Blog.bodyVersion` để xác định phiên bản hết tham chiếu. Giữ các phiên bản cần thiết cho cửa sổ khôi phục của Neon chính.
