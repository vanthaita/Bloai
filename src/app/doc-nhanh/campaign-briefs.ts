export const campaignBriefs = [
  {
    slug: "dat-ten-utm-ban-tin", category: "Marketing thực hành",
    title: "Đặt tên UTM thế nào để so hai số bản tin?",
    summary: "Dùng một quy ước cho nguồn và kênh, đổi đúng nhãn cần so giữa hai lần gửi.",
    paragraphs: [
      "Giả sử thứ Sáu nào bạn cũng gửi một email giới thiệu bài mới. Tuần đầu bạn ghi nguồn là newsletter, tuần sau lại ghi ban-tin. Khi lọc theo nguồn tuần đầu, bạn có thể bỏ sót tuần sau dù cả hai đều đến từ cùng một danh sách.",
      "Thử đặt utm_source=ban-tin-bloai và utm_medium=email cho cả hai lần gửi. Dùng utm_campaign=doc-nhanh-12-04 cho số ngày 4/12 rồi đổi phần ngày thành 12-11 cho số ngày 11/12. Lưu mẫu vào lịch biên tập để người gửi tuần sau có thể dùng lại.",
      "Khi đọc kết quả, đối chiếu số thư gửi thành công và thời gian kể từ lúc gửi. Bản tin có nhiều người vào web hơn có thể đơn giản là đã đến được nhiều hộp thư hơn."
    ],
  },
  {
    slug: "hai-nut-trong-mot-email", category: "Thử nghiệm nội dung",
    title: "Nút đầu thư hay cuối thư đưa người đọc vào bài?",
    summary: "Dùng utm_content để phân biệt hai nút cùng dẫn tới một bài viết.",
    paragraphs: [
      "Trong email có ảnh bìa ở đầu và nút “Đọc tiếp” ở cuối. Cả hai mở cùng một bài. Nếu hai liên kết giống hệt nhau, nhìn vào URL đến sẽ khó biết độc giả đã chọn vị trí nào.",
      "Tạo liên kết cho ảnh với utm_content=anh-dau-thu. Giữ nguyên địa chỉ, nguồn, kênh và tên chiến dịch khi tạo liên kết thứ hai, chỉ đổi utm_content thành nut-cuoi-thu. Gửi một bản nháp cho chính bạn rồi mở từng nút để kiểm tra nhãn còn xuất hiện đúng sau chuyển hướng.",
      "Nếu ảnh đầu thư đưa nhiều người vào bài hơn, hãy thử đổi vị trí trong số tiếp theo. Một lần gửi chưa phân biệt được tác động của hình ảnh, lời mời đọc và vị trí xuất hiện."
    ],
  },
  {
    slug: "kiem-tra-link-qr-truoc-khi-in", category: "Mẹo cho sự kiện",
    title: "Kiểm tra link QR trước khi in một trăm tờ giới thiệu",
    summary: "Thử đường dẫn, vị trí đặt mã và trang đích bằng một bản in mẫu.",
    paragraphs: [
      "Bạn đặt mã QR ở quầy tiếp tân và trên tờ chương trình. Cả hai dẫn đến lịch hội thảo. Trước khi tạo hai mã, hãy tạo hai URL với cùng tên chiến dịch, chọn utm_medium=qr và dùng hai giá trị nguồn quay-tiep-tan, to-chuong-trinh.",
      "Tạo mã QR từ từng URL bằng công cụ in ấn của bạn. In một bản đúng kích thước cuối, quét bằng camera điện thoại rồi kiểm tra ngày hội thảo, tên miền và nhãn nguồn trong địa chỉ vừa mở. Nếu trang yêu cầu đăng nhập, thử cả trình duyệt chưa đăng nhập.",
      "Khi tổng kết, ghi số người vào trang cạnh số tờ đã phát hoặc số ngày trưng bày. Số lượt mở từ quầy và từ tờ rơi chỉ có ý nghĩa khi bạn biết hai vị trí đã có bao nhiêu cơ hội tiếp cận người xem."
    ],
  },
];
