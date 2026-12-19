import { campaignBriefs } from './campaign-briefs';
import { scheduled } from './scheduled';
const initialBriefs = [
  {
    slug: "prompt-dai-hay-vi-du",
    title: "Prompt dài hơn có cứu được một bản tóm tắt dở?",
    summary: "Thử thay một đoạn hướng dẫn dài bằng đúng một ví dụ về đầu ra bạn cần.",
    category: "Góc tranh luận",
    paragraphs: [
      "Giả sử biên bản họp chỉ có một dòng: “Lan gửi bản nháp thứ Sáu, Minh góp ý sau khi nhận.” Bạn cần danh sách việc để giao cho hai người. Một đoạn mở đầu kiểu “hãy đóng vai chuyên gia quản lý dự án” vẫn để ngỏ câu hỏi quan trọng nhất: khi thiếu hạn chót thì ghi gì?",
      "Mở hai cuộc trò chuyện mới với cùng một công cụ. Ở lượt đầu, yêu cầu tóm tắt thật chuyên nghiệp. Ở lượt sau, đưa mẫu “Người | Việc | Hạn” và dặn điền “chưa chốt” cho dữ kiện còn thiếu. Giữ nguyên biên bản ở cả hai lượt.",
      "Che tên hai phiên rồi chấm từng bản: có đúng hai đầu việc không, có giữ quan hệ trước sau không, có tự đặt hạn cho Minh không? Nếu bản ngắn thắng, hãy lưu mẫu bảng. Nếu cả hai hòa, chọn cách nào bạn dễ dùng lại vào sáng thứ Hai."
    ]
  },
  {
    slug: "bang-tinh-giu-so-khong",
    title: "Mã 0017 thành 17 sau một lần nhập bảng tính?",
    summary: "Một phép thử với ba mã giúp bạn phát hiện mất số 0 trước khi nhập cả danh sách.",
    category: "Mẹo văn phòng",
    paragraphs: [
      "Mã hội viên 0017 và số lượng 17 trông gần giống nhau nhưng có mục đích khác nhau. Nếu cột mã được đọc như số, bạn có thể mất hai ký tự quan trọng ngay lúc nhập.",
      "Tạo bảng thử với ba mã 0017, 0170 và A017. Trong bước nhập dữ liệu, chọn kiểu văn bản cho cột mã rồi kiểm tra độ dài từng ô bằng LEN. Cả ba kết quả phải bằng 4. Xuất lại CSV và mở bằng trình soạn thảo văn bản để nhìn tận mắt ký tự đầu tiên.",
      "Nếu bản gốc đã mất số 0, hãy đối chiếu danh sách nguồn trước khi thêm lại. Quy tắc đệm cho đủ bốn ký tự chỉ đúng khi nơi cấp mã thực sự dùng độ dài cố định."
    ]
  },
  {
    slug: "anh-bia-doc-tren-dien-thoai",
    title: "Ảnh bìa đẹp trên laptop, sao lên điện thoại lại mất tên món?",
    summary: "Thử hai khung cắt trước khi gửi ảnh bìa cho người đăng bài.",
    category: "Xưởng sáng tạo",
    paragraphs: [
      "Bạn chụp một đĩa bánh, đặt tên món sát mép trái ảnh ngang. Khi người đăng dùng khung vuông lấy vùng giữa, đĩa bánh còn nguyên nhưng tên món biến mất.",
      "Nhân đôi ảnh thành hai bản. Cắt bản đầu theo khung ngang của trang bài viết, bản sau theo khung vuông của thẻ chia sẻ. Thu nhỏ cả hai xuống chiều rộng khoảng một ngón tay trên màn hình. Nhờ một người đọc tên món và nói họ nhìn thấy gì trước.",
      "Nếu phải phóng to mới đọc được, thử để tên món trong tiêu đề HTML, dùng ảnh chỉ để thể hiện món ăn. Gửi kèm hai bản cắt đã xem thử để người đăng chọn đúng khung."
    ]
  }
];

export function publishedBriefs(now = Date.now()) {
  return [
    ...scheduled.filter(b => Date.parse(b.publishAt) <= now).reverse(),
    ...campaignBriefs,
    ...initialBriefs,
  ];
}
