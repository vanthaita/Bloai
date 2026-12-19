export const campaignBriefs = [
  {
    slug: "dat-ten-utm-ban-tin", category: "AI cho biên tập viên",
    title: "Dùng AI rà nhãn UTM trước khi gửi bản tin",
    summary: "Thử cho trợ lý AI bắt một lỗi viết hoa trong hai đường dẫn cùng nguồn.",
    paragraphs: [
      "Hai số bản tin cùng đến từ một danh sách email. Một đường dẫn ghi utm_source=ban-tin-bloai, đường dẫn kia ghi utm_source=Ban-Tin-Bloai. GA4 phân biệt chữ hoa và chữ thường trong giá trị UTM, nên hai cách viết này tạo ra hai giá trị nguồn khác nhau.",
      "Hãy thử giao cho trợ lý AI một quy ước cùng hai đường dẫn nháp. Dùng lời nhắc “Nguồn chuẩn là ban-tin-bloai, kênh chuẩn là email. Chép nguyên giá trị utm_source và utm_medium từ mỗi URL vào bảng. Khoanh chỗ sai quy ước. Nếu thiếu tham số, ghi thiếu.”",
      "Đáp án để tự chấm là đường dẫn thứ hai sai cách viết nguồn. Sau khi sửa, mở lại bản nháp và đọc trực tiếp giá trị sau utm_source=. Giữ tên chiến dịch riêng cho từng số nếu bạn muốn so hai lần gửi."
    ],
  },
  {
    slug: "hai-nut-trong-mot-email", category: "AI và phân tích dữ liệu",
    title: "Nhờ AI so hai nút trong email mà không nhầm lượt nhấp với người đọc",
    summary: "Một bài tập với hai nhãn utm_content và bảng đếm đơn giản để kiểm tra kết luận của AI.",
    paragraphs: [
      "Ảnh đầu thư và nút cuối thư cùng dẫn tới một bài. Trong hai URL, giữ cùng nguồn, kênh và chiến dịch. Đặt utm_content=anh-dau-thu cho ảnh và utm_content=nut-cuoi-thu cho nút. Google hướng dẫn dùng utm_content để phân biệt các liên kết trong cùng một email.",
      "Đưa cho trợ lý AI ví dụ giả định này từ báo cáo nhấp của nền tảng gửi thư: ảnh có 12 lượt nhấp, nút có 8. Hỏi “Mỗi vị trí chiếm bao nhiêu phần trăm tổng lượt nhấp vào hai liên kết? Có bao nhiêu người khác nhau đã nhấp?”",
      "Bạn có thể tự kiểm tra: tổng là 20 lượt, ảnh chiếm 60%, nút chiếm 40%. Số người khác nhau vẫn chưa biết vì một người có thể nhấp nhiều lần. Khi làm với email thật, hãy đọc tên chỉ số trong báo cáo trước khi đưa số liệu cho AI."
    ],
  },
  {
    slug: "kiem-tra-link-qr-truoc-khi-in", category: "AI cho người làm sự kiện",
    title: "Dùng AI soát đường dẫn QR trước khi gửi file đi in",
    summary: "Đối chiếu nhãn nguồn với vị trí đặt mã, rồi quét bản in thử để kiểm tra đích đến.",
    paragraphs: [
      "Một hội thảo có hai mã QR cùng mở trang lịch trình. Bạn quy ước mã ở quầy có utm_source=quay-tiep-tan, mã trên tờ chương trình có utm_source=to-chuong-trinh. Khi gửi file in, chỉ cần dán nhầm một URL là nhãn nguồn có thể kể sai câu chuyện.",
      "Lập bảng hai cột gồm vị trí in và URL thực tế từ file thiết kế. Gửi bảng cùng quy ước cho trợ lý AI với yêu cầu “Trích nguyên tên miền và utm_source ở từng dòng. So với vị trí in, đánh dấu dòng lệch và ghi giá trị mong đợi.” Thử cố ý đảo hai URL trong bản nháp. Với ví dụ này, đáp án đúng phải chỉ ra cả hai dòng.",
      "Sau khi sửa, in thử ở kích thước thật. Quét từng mã trên giấy bằng điện thoại, mở liên kết và đối chiếu trang lịch trình cùng nhãn nguồn. Bước quét kiểm tra được một lỗi mà việc đọc bảng không phát hiện được: URL trong bảng đúng nhưng hình mã QR cũ vẫn nằm trên bản in."
    ],
  },
];
