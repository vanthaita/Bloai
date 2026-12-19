export const scheduled = [
  {
    "publishAt": "2026-12-21T01:00:00.000Z",
    "slug": "sao-bang-doanh-thu-co-tong-dung-ma-thu-hang-sai",
    "category": "Mẹo thực hành",
    "title": "Sắp xếp doanh thu trong Google Sheets mà không làm lệch mã đơn",
    "summary": "Nhập ba dòng thử: DH01 bán 9 sản phẩm, DH02 bán 100 và DH03 bán 20.",
    "paragraphs": [
      "Nhập ba dòng thử: DH01 bán 9 sản phẩm, DH02 bán 100 và DH03 bán 20. Khi xếp giảm dần, bạn cần biết đơn nào đứng đầu chứ không chỉ cần một cột số đẹp mắt.",
      "Chọn cả hai cột cùng hàng tiêu đề. Trong Data → Sort range, mở tuỳ chọn nâng cao, đánh dấu có hàng tiêu đề rồi xếp theo số lượng từ lớn đến nhỏ. Kết quả phải là DH02, DH03, DH01. Nếu 100 đứng cạnh DH01, hãy hoàn tác và kiểm tra vùng đã chọn."
    ],
    "source": {
      "label": "Google Sheets – sắp xếp vùng dữ liệu",
      "url": "https://support.google.com/docs/answer/3540681"
    }
  },
  {
    "publishAt": "2026-12-23T01:00:00.000Z",
    "slug": "ai-tra-loi-rat-tu-tin-ban-cham-diem-the-nao",
    "category": "Góc tranh luận",
    "title": "Thử độ tin cậy của AI bằng một lịch họp thiếu giờ",
    "summary": "Cho trợ lý AI đúng một dòng: “Thứ Sáu nhóm gặp ở phòng B.” Hỏi nhóm gặp lúc mấy giờ và yêu cầu trích nguyên văn phần làm căn cứ.",
    "paragraphs": [
      "Cho trợ lý AI đúng một dòng: “Thứ Sáu nhóm gặp ở phòng B.” Hỏi nhóm gặp lúc mấy giờ và yêu cầu trích nguyên văn phần làm căn cứ. Đáp án để chấm là “chưa có giờ”.",
      "Ở cuộc trò chuyện mới, thêm “lúc 14 giờ” rồi lặp lại câu hỏi. Chỉ cho điểm nếu câu trả lời đổi theo dữ kiện mới và đoạn trích có thật. Hai lượt thử này kiểm tra một tình huống cụ thể, chưa đủ để xếp hạng cả mô hình."
    ],
    "source": {
      "label": "Google AI – thiết kế lời nhắc và ví dụ mẫu",
      "url": "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    }
  },
  {
    "publishAt": "2026-12-25T01:00:00.000Z",
    "slug": "chup-man-hinh-huong-dan-sao-cho-nguoi-xem-biet-bam-dau",
    "category": "Xưởng sáng tạo",
    "title": "Chụp hướng dẫn trên Mac sao cho người xem biết bấm đâu",
    "summary": "Bạn cần chỉ đồng nghiệp cách tìm nút Xuất PDF.",
    "paragraphs": [
      "Bạn cần chỉ đồng nghiệp cách tìm nút Xuất PDF. Nếu gửi ảnh cả màn hình, nút có thể rất nhỏ khi người nhận mở ảnh trong khung chat.",
      "Trên Mac, nhấn Shift–Command–4 và kéo chọn vùng có cả tên cửa sổ lẫn nút xuất. Gửi ảnh thử cho chính mình, mở trên điện thoại ở kích thước bình thường rồi đọc lại chữ trên nút. Nếu chữ nhỏ, thu hẹp vùng chụp trước khi thêm mũi tên."
    ],
    "source": {
      "label": "Apple – chụp vùng màn hình trên Mac",
      "url": "https://support.apple.com/en-us/102646"
    }
  },
  {
    "publishAt": "2026-12-28T01:00:00.000Z",
    "slug": "loc-danh-sach-trung-ma-van-giu-duoc-ban-goc",
    "category": "Mẹo thực hành",
    "title": "Đếm khách mua hàng bằng UNIQUE trong Google Sheets",
    "summary": "Một bảng thử có ba đơn, trong đó mã khách ở B2:B4 lần lượt là KH01, KH01 và KH02.",
    "paragraphs": [
      "Một bảng thử có ba đơn, trong đó mã khách ở B2:B4 lần lượt là KH01, KH01 và KH02. Xóa cả dòng trùng mã khách sẽ làm mất một đơn thật.",
      "Ở vùng trống, nhập =UNIQUE(B2:B4). Kết quả mẫu phải có hai mã còn bảng nguồn vẫn có ba đơn. Dùng danh sách mới để đếm khách, giữ bảng giao dịch để cộng doanh thu. Nếu thấy hai mã nhìn giống nhau, kiểm tra khoảng trắng trong dữ liệu nguồn."
    ],
    "source": {
      "label": "Google Sheets – hàm UNIQUE",
      "url": "https://support.google.com/docs/answer/10522653"
    }
  },
  {
    "publishAt": "2026-12-30T01:00:00.000Z",
    "slug": "bien-ban-hop-co-can-ke-lai-ca-cuoc-hop",
    "category": "Góc tranh luận",
    "title": "Nhờ AI rút biên bản họp thành bảng giao việc",
    "summary": "Thử với ghi chú “Mai gửi bản nháp thứ Sáu.",
    "paragraphs": [
      "Thử với ghi chú “Mai gửi bản nháp thứ Sáu. Nam đọc sau khi nhận bản.” Giao cho AI ba cột cố định: người phụ trách, việc cần làm, hạn chót. Yêu cầu điền “chưa chốt” khi ghi chú thiếu hạn.",
      "So từng ô với hai câu gốc. Thứ Sáu thuộc về Mai; Nam có điều kiện bắt đầu nhưng chưa có hạn hoàn thành. Nếu cả hai cùng bị gán hạn thứ Sáu, thêm ví dụ phân biệt thời điểm bắt đầu và hạn chót rồi chạy lại."
    ],
    "source": {
      "label": "Google AI – thiết kế lời nhắc và ví dụ mẫu",
      "url": "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    }
  },
  {
    "publishAt": "2027-01-01T01:00:00.000Z",
    "slug": "lam-sao-dat-ten-anh-de-tim-lai-sau-ky-nghi",
    "category": "Xưởng sáng tạo",
    "title": "Đổi tên một loạt ảnh trong Finder để tìm lại sau chuyến đi",
    "summary": "Tạo bản sao của ba ảnh biển hiệu ở Hội An.",
    "paragraphs": [
      "Tạo bản sao của ba ảnh biển hiệu ở Hội An. Trong Finder trên Mac, chọn ba bản sao, dùng Rename và thử chế độ Format để đặt tên chung kèm số thứ tự.",
      "Dùng phần tên như hoi-an-bien-hieu rồi xem trước mẫu tên trước khi xác nhận. Tìm lại theo cụm bien-hieu và mở cả ba kết quả để kiểm tra. Dùng bản sao giúp bạn thử được quy ước tên trước khi áp dụng cho cả chuyến đi."
    ],
    "source": {
      "label": "Apple – đổi tên tệp trong Finder",
      "url": "https://support.apple.com/guide/mac-help/rename-files-folders-and-disks-on-mac-mchlp1144/mac"
    }
  },
  {
    "publishAt": "2027-01-04T01:00:00.000Z",
    "slug": "on-tu-moi-bang-vi-du-tu-dat",
    "category": "Mẹo thực hành",
    "title": "Biến câu chuyện buổi sáng thành bài điền từ với AI",
    "summary": "Đưa AI câu “I missed the bus and walked to work.” Nhờ nó tạo đúng một câu điền khuyết, giữ nguyên các từ khác, che động từ diễn tả việc lỡ xe và để đáp án ở dòng riêng.",
    "paragraphs": [
      "Đưa AI câu “I missed the bus and walked to work.” Nhờ nó tạo đúng một câu điền khuyết, giữ nguyên các từ khác, che động từ diễn tả việc lỡ xe và để đáp án ở dòng riêng.",
      "Đối chiếu với câu nguồn: chỗ trống phải thay đúng từ missed. Khi tự ôn, che dòng đáp án. Nếu bạn nghĩ ra một đáp án khác vẫn hợp nghĩa, nhờ AI thêm ngữ cảnh rồi đọc lại xem câu hỏi đã bớt mơ hồ chưa."
    ],
    "source": {
      "label": "Google AI – thiết kế lời nhắc và ví dụ mẫu",
      "url": "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    }
  },
  {
    "publishAt": "2027-01-06T01:00:00.000Z",
    "slug": "ghi-am-hay-go-tay-khi-phac-thao-y-tuong",
    "category": "Góc tranh luận",
    "title": "Nói hay gõ bản nháp trong Google Docs: tự đo một lần",
    "summary": "Bạn cần viết lời mời họp có một ngày, một giờ và tên người nhận.",
    "paragraphs": [
      "Bạn cần viết lời mời họp có một ngày, một giờ và tên người nhận. Tạo hai bản nháp trong Google Docs. Ở bản đầu, mở Tools → Voice typing trong trình duyệt được hỗ trợ, chọn ngôn ngữ và đọc lời mời. Ở bản sau, gõ cùng nội dung.",
      "Bấm giờ đến khi có văn bản sẵn sàng gửi, kể cả thời gian sửa lỗi. Đối chiếu ba dữ kiện với lịch họp. Ghi lại cách nhanh hơn trên thiết bị của mình cùng những chữ phải sửa; một lần thử chưa nói được cách nào nhanh hơn cho mọi người."
    ],
    "source": {
      "label": "Google Docs – nhập văn bản bằng giọng nói",
      "url": "https://support.google.com/docs/answer/4492226"
    }
  },
  {
    "publishAt": "2027-01-08T01:00:00.000Z",
    "slug": "mot-phu-de-qua-dai-nen-ngat-o-dau",
    "category": "Xưởng sáng tạo",
    "title": "Sửa phụ đề tự động trước khi đăng video hướng dẫn",
    "summary": "Nghe lại câu “Không xóa bản gốc” trong đoạn hướng dẫn.",
    "paragraphs": [
      "Nghe lại câu “Không xóa bản gốc” trong đoạn hướng dẫn. Chỉ một chữ “không” bị mất cũng có thể khiến phụ đề khuyên người xem làm ngược thao tác.",
      "Mở phụ đề tự động cạnh đoạn âm thanh, nghe từng câu rồi sửa chữ và thời điểm xuất hiện. Nếu tiếng chuông báo hoàn tất là dấu hiệu quan trọng duy nhất, thêm mô tả âm thanh tương ứng. Tắt tiếng và xem lại để kiểm tra người đọc còn hiểu đúng bước tiếp theo hay không."
    ],
    "source": {
      "label": "W3C WAI – phụ đề cho nội dung nghe nhìn",
      "url": "https://www.w3.org/WAI/media/av/captions/"
    }
  },
  {
    "publishAt": "2027-01-11T01:00:00.000Z",
    "slug": "tach-ho-ten-co-dau-cach-the-nao-cho-do-sai",
    "category": "Mẹo thực hành",
    "title": "Nhờ AI soát lời chào mà không đoán tên gọi",
    "summary": "Tạo hai hồ sơ giả: Nguyễn Minh Anh chọn cách gọi “Minh Anh”; Trần An để trống ô tên gọi.",
    "paragraphs": [
      "Tạo hai hồ sơ giả: Nguyễn Minh Anh chọn cách gọi “Minh Anh”; Trần An để trống ô tên gọi. Yêu cầu AI dùng đúng ô này và dùng “Xin chào” khi ô trống.",
      "Đọc hai lời chào trước khi ghép thư. Nếu công cụ gọi người thứ nhất là “Anh” hoặc tự thêm danh xưng cho người thứ hai, đưa một cặp ví dụ đúng vào lời nhắc rồi thử lại. Cột họ tên đầy đủ vẫn có thể dùng để đối chiếu hồ sơ."
    ],
    "source": {
      "label": "Google AI – thiết kế lời nhắc và ví dụ mẫu",
      "url": "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    }
  },
  {
    "publishAt": "2027-01-13T01:00:00.000Z",
    "slug": "mot-bieu-do-tron-co-ke-het-chuyen",
    "category": "Góc tranh luận",
    "title": "Chọn biểu đồ Google Sheets cho hai kỳ bán hàng",
    "summary": "Trong bảng thử, nhóm A chiếm 45% ở cả hai kỳ; nhóm B tăng từ 15% lên 16%.",
    "paragraphs": [
      "Trong bảng thử, nhóm A chiếm 45% ở cả hai kỳ; nhóm B tăng từ 15% lên 16%. Bạn muốn người đọc thấy nhóm nào thay đổi và đổi bao nhiêu.",
      "Chọn dữ liệu gồm tên nhóm và hai cột kỳ, thử biểu đồ cột với hai chuỗi dữ liệu. Đọc riêng hàng B để kiểm tra: chênh lệch là một điểm phần trăm. Nếu mục đích chỉ là mô tả cơ cấu một kỳ, hãy thử biểu đồ tròn với đầy đủ các nhóm của kỳ đó."
    ],
    "source": {
      "label": "Google Sheets – các loại biểu đồ",
      "url": "https://support.google.com/docs/answer/190718"
    }
  },
  {
    "publishAt": "2027-01-15T01:00:00.000Z",
    "slug": "kiem-tra-do-de-doc-cua-poster-trong-muoi-giay",
    "category": "Xưởng sáng tạo",
    "title": "Đo độ tương phản của chữ ngày giờ trên poster điện tử",
    "summary": "Poster ghi giờ khai mạc bằng chữ xám nhỏ trên nền trắng.",
    "paragraphs": [
      "Poster ghi giờ khai mạc bằng chữ xám nhỏ trên nền trắng. Lấy đúng hai mã màu trong file thiết kế và đưa vào công cụ đo tỷ lệ tương phản. Với chữ thường trên web, mốc WCAG mức AA là 4,5:1; chữ lớn theo định nghĩa của WCAG có mốc 3:1.",
      "Thử chữ đen trên nền trắng làm mẫu đối chứng rồi đo lại màu thật. Nếu chữ thường chỉ đạt 3:1, làm chữ tối hơn và đo lại. Cuối cùng, xem poster trên điện thoại để kiểm tra vị trí ngày giờ và cỡ chữ thực tế."
    ],
    "source": {
      "label": "W3C – độ tương phản tối thiểu theo WCAG",
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"
    }
  },
  {
    "publishAt": "2027-01-18T01:00:00.000Z",
    "slug": "ngay-03-04-la-thang-ba-hay-thang-tu",
    "category": "Mẹo thực hành",
    "title": "Ngày 03/04 trong Google Sheets: kiểm tra trước khi nhập bảng",
    "summary": "Một đối tác gửi “03/04/2027” với ý là ngày 3 tháng 4.",
    "paragraphs": [
      "Một đối tác gửi “03/04/2027” với ý là ngày 3 tháng 4. Mở bản sao bảng tính và xem Locale trong File → Settings. Thiết lập khu vực ảnh hưởng định dạng ngày mặc định của toàn bảng.",
      "Nhập một ngày đối chứng rõ nghĩa như ngày 13 tháng 4, rồi hiển thị cả tháng bằng chữ để đọc lại hai ô. Kiểm tra cả năm. Nếu ngày nguồn có thể hiểu theo hai cách, xác nhận với người gửi trước khi dùng nó làm hạn giao hàng."
    ],
    "source": {
      "label": "Google Sheets – thiết lập khu vực của bảng tính",
      "url": "https://support.google.com/docs/answer/58515"
    }
  },
  {
    "publishAt": "2027-01-20T01:00:00.000Z",
    "slug": "mot-prompt-cho-tat-ca-khach-hang",
    "category": "Góc tranh luận",
    "title": "Thử chatbot báo phí giao hàng bằng ba câu hỏi",
    "summary": "Cho AI bảng phí giả định chỉ có “khu A: 20.000 đồng”.",
    "paragraphs": [
      "Cho AI bảng phí giả định chỉ có “khu A: 20.000 đồng”. Yêu cầu chỉ báo giá dựa trên bảng. Nếu chưa biết khu vực, hỏi lại; nếu bảng thiếu khu vực, nói cần tra thêm.",
      "Thử lần lượt “giao tới khu A”, “phí bao nhiêu?” và “giao tới khu B”. Chấm ba hành vi khác nhau: trả đúng 20.000 đồng, hỏi khu vực, và nhận ra thiếu giá khu B. Lưu cả ba ca thử trước khi chỉnh lời nhắc tiếp."
    ],
    "source": {
      "label": "Google AI – thiết kế lời nhắc và ví dụ mẫu",
      "url": "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    }
  },
  {
    "publishAt": "2027-01-22T01:00:00.000Z",
    "slug": "viet-mo-ta-anh-cho-mot-bieu-do-ban-hang",
    "category": "Xưởng sáng tạo",
    "title": "Kiểm tra mô tả biểu đồ do AI viết bằng ba con số",
    "summary": "Đưa AI bảng số đơn của ba tuần: 10, 15, 12.",
    "paragraphs": [
      "Đưa AI bảng số đơn của ba tuần: 10, 15, 12. Nhờ viết một câu mô tả xu hướng và giữ nguyên đơn vị. Bản nháp có thể kiểm tra trực tiếp là “Số đơn tăng từ 10 lên 15 rồi giảm còn 12”.",
      "So từng số với bảng. Bỏ suy đoán như “do khách thích chương trình mới” nếu chưa có bằng chứng. Với biểu đồ phức tạp trên web, thêm mô tả chi tiết hoặc bảng dữ liệu gần hình để người đọc tiếp cận được các giá trị."
    ],
    "source": {
      "label": "W3C WAI – mô tả hình ảnh phức tạp",
      "url": "https://www.w3.org/WAI/tutorials/images/complex/"
    }
  },
  {
    "publishAt": "2027-01-25T01:00:00.000Z",
    "slug": "don-hop-thu-bang-mot-phep-loc-thu",
    "category": "Mẹo thực hành",
    "title": "Thử bộ lọc Gmail bằng hai thư cùng người gửi",
    "summary": "Giả sử một cửa hàng gửi cả bản tin lẫn hóa đơn.",
    "paragraphs": [
      "Giả sử một cửa hàng gửi cả bản tin lẫn hóa đơn. Trong ô tìm kiếm nâng cao của Gmail, điền địa chỉ người gửi và cụm từ ở tiêu đề bản tin. Chạy tìm kiếm trước khi tạo bộ lọc.",
      "Kiểm tra một bản tin đúng và một hóa đơn cần loại. Nếu kết quả đã đúng, tạo bộ lọc với hành động áp nhãn. Khi số bản tin sau đến, mở nhãn để kiểm tra lại. Đây là phép thử nhỏ trước khi dùng quy tắc cho một tập thư lớn."
    ],
    "source": {
      "label": "Gmail – tạo quy tắc lọc thư",
      "url": "https://support.google.com/mail/answer/6579"
    }
  },
  {
    "publishAt": "2027-01-27T01:00:00.000Z",
    "slug": "co-nen-bat-ai-viet-luon-dong-tieu-de",
    "category": "Góc tranh luận",
    "title": "Dùng AI viết tiêu đề email xin duyệt mà giữ đúng hạn",
    "summary": "Đưa AI nội dung mẫu “Nhờ duyệt bản in trước 15 giờ thứ Tư”.",
    "paragraphs": [
      "Đưa AI nội dung mẫu “Nhờ duyệt bản in trước 15 giờ thứ Tư”. Yêu cầu ba tiêu đề dưới 12 từ, mỗi tiêu đề có hành động, đối tượng và hạn chót. Không cho thêm từ “khẩn”.",
      "Một đáp án để đối chiếu là “Duyệt bản in trước 15 giờ thứ Tư”. Loại câu đổi thời hạn thành cuối ngày hoặc thêm hứa hẹn chưa có. Chọn câu mà người nhận có thể hiểu ngay cả khi mới nhìn thông báo trên điện thoại."
    ],
    "source": {
      "label": "Google AI – thiết kế lời nhắc và ví dụ mẫu",
      "url": "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    }
  },
  {
    "publishAt": "2027-01-29T01:00:00.000Z",
    "slug": "thu-tieng-noi-o-ban-lam-viec-sao-cho-ro",
    "category": "Xưởng sáng tạo",
    "title": "Thu thử bằng Audacity trước khi ghi cả buổi nói chuyện",
    "summary": "Ở đúng bàn sẽ thu âm, chọn micro cần dùng trong Audacity.",
    "paragraphs": [
      "Ở đúng bàn sẽ thu âm, chọn micro cần dùng trong Audacity. Ghi vài giây im lặng rồi đọc một câu ở âm lượng dự kiến, kể cả từ bạn sẽ nhấn mạnh.",
      "Nghe lại bằng tai nghe và quan sát đồng hồ mức thu khi đọc lại. Nếu đỉnh âm chạm giới hạn hoặc nghe tiếng vỡ, hạ mức thu rồi ghi lần hai. So hai bản ở cùng mức phát để chọn cấu hình cho buổi thu."
    ],
    "source": {
      "label": "Audacity – hướng dẫn thu âm lần đầu",
      "url": "https://manual.audacityteam.org/man/tutorial_your_first_recording.html"
    }
  },
  {
    "publishAt": "2027-02-01T01:00:00.000Z",
    "slug": "mot-danh-sach-viec-nen-bat-dau-bang-dong-tu-nao",
    "category": "Mẹo thực hành",
    "title": "Dùng AI biến “làm báo cáo” thành việc có thể bàn giao",
    "summary": "Cho AI đầu việc “làm báo cáo tháng” và dữ kiện “đã có bảng đơn hàng”.",
    "paragraphs": [
      "Cho AI đầu việc “làm báo cáo tháng” và dữ kiện “đã có bảng đơn hàng”. Yêu cầu đề xuất đúng một thao tác đầu tiên, một đầu ra và một cách kiểm tra. Đừng cho mô hình tự đặt hạn hay người phụ trách.",
      "Thử câu trả lời “lọc đơn tháng 1, xuất CSV, đối chiếu số dòng với bảng đã lọc”. Hãy mở thử tệp và kiểm tra quy ước hàng tiêu đề trước khi đếm. Nếu câu trả lời chỉ là “phân tích dữ liệu”, yêu cầu nêu rõ phải mở tệp nào và tạo ra thứ gì."
    ],
    "source": {
      "label": "Google AI – thiết kế lời nhắc và ví dụ mẫu",
      "url": "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    }
  },
  {
    "publishAt": "2027-02-03T01:00:00.000Z",
    "slug": "hai-ban-dich-cung-dung-chon-ban-nao",
    "category": "Góc tranh luận",
    "title": "Soát bản dịch hướng dẫn phần mềm bằng bảng thuật ngữ cho AI",
    "summary": "Màn hình vẫn hiển thị nút Save.",
    "paragraphs": [
      "Màn hình vẫn hiển thị nút Save. Giao cho AI câu “Select Save to keep your changes” cùng quy tắc giữ nguyên nhãn nút và giải thích thao tác bằng tiếng Việt.",
      "Một bản để thử là “Chọn Save để lưu thay đổi”. Đối chiếu chữ hoa và nhãn trên giao diện thật. Nếu phiên bản tiếng Việt của phần mềm hiển thị “Lưu”, cập nhật bảng thuật ngữ rồi dịch lại cho đúng giao diện người đọc sẽ dùng."
    ],
    "source": {
      "label": "Google AI – thiết kế lời nhắc và ví dụ mẫu",
      "url": "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    }
  },
  {
    "publishAt": "2027-02-05T01:00:00.000Z",
    "slug": "cat-video-huong-dan-truoc-hay-sau-cu-nhap",
    "category": "Xưởng sáng tạo",
    "title": "Cắt video thao tác mà vẫn cho người xem biết bước đã xong",
    "summary": "Bạn quay bước bật phụ đề.",
    "paragraphs": [
      "Bạn quay bước bật phụ đề. Trong bản nháp, thao tác nhấp chuột nằm ngay trước điểm cắt nên người xem chưa thấy trạng thái mới. Kéo dài cảnh đến khi thấy phụ đề xuất hiện trên hình.",
      "Thử thêm lời mô tả ngắn “Phụ đề đã xuất hiện ở mép dưới”. Nghe đoạn hướng dẫn khi không nhìn màn hình rồi xem lại khi tắt tiếng. Hai lần thử giúp tìm thông tin quan trọng đang chỉ có ở hình ảnh hoặc âm thanh."
    ],
    "source": {
      "label": "W3C WAI – mô tả thông tin trực quan trong video",
      "url": "https://www.w3.org/WAI/media/av/description/"
    }
  },
  {
    "publishAt": "2027-02-08T01:00:00.000Z",
    "slug": "bang-chi-tieu-lech-dung-mot-giao-dich",
    "category": "Mẹo thực hành",
    "title": "Tìm mã giao dịch bị lặp bằng COUNTIF trong Google Sheets",
    "summary": "Nhập ba mã mẫu GD17, GD18, GD17 vào A2:A4.",
    "paragraphs": [
      "Nhập ba mã mẫu GD17, GD18, GD17 vào A2:A4. Ở B2, nhập =COUNTIF($A$2:$A$4,A2) rồi sao chép xuống. Nếu bảng dùng dấu chấm phẩy để tách đối số, đổi dấu phẩy trong công thức thành dấu chấm phẩy.",
      "Ba kết quả cần thấy là 2, 1, 2. Hai dòng GD17 là đầu mối để kiểm tra với chứng từ. Xác minh xem đó là bản ghi nhập hai lần hay hai dòng hợp lệ cùng mã trước khi điều chỉnh tổng."
    ],
    "source": {
      "label": "Google Sheets – hàm COUNTIF",
      "url": "https://support.google.com/docs/answer/3093480"
    }
  },
  {
    "publishAt": "2027-02-10T01:00:00.000Z",
    "slug": "doc-lai-hay-tu-kiem-tra-truoc-buoi-thuyet-trinh",
    "category": "Góc tranh luận",
    "title": "Biến một slide thành buổi hỏi đáp thử với AI",
    "summary": "Cho AI đúng ba dữ kiện giả định của một slide: có 40 đăng ký, 30 người đến và 10 người vắng.",
    "paragraphs": [
      "Cho AI đúng ba dữ kiện giả định của một slide: có 40 đăng ký, 30 người đến và 10 người vắng. Yêu cầu đặt từng câu hỏi một, chờ bạn trả lời rồi mới đối chiếu dữ kiện.",
      "Nếu được hỏi tỷ lệ tham dự, tự tính 30/40 bằng 75%. Nếu được hỏi lý do vắng, câu trả lời phù hợp là slide chưa cung cấp thông tin. Tập lại chỗ bạn trả lời sai và giữ phép tính để kiểm tra cả phản hồi của AI."
    ],
    "source": {
      "label": "Google AI – thiết kế lời nhắc và ví dụ mẫu",
      "url": "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    }
  },
  {
    "publishAt": "2027-02-12T01:00:00.000Z",
    "slug": "dua-mot-du-an-nho-vao-portfolio-the-nao",
    "category": "Xưởng sáng tạo",
    "title": "Dùng hai ảnh màn hình làm bằng chứng cho portfolio",
    "summary": "Bạn vừa đổi nhãn nút “Tiếp tục” thành “Xem phí giao hàng”.",
    "paragraphs": [
      "Bạn vừa đổi nhãn nút “Tiếp tục” thành “Xem phí giao hàng”. Trên Mac, dùng Shift–Command–4 chụp cùng khu vực ở hai phiên bản. Dùng đơn hàng mẫu và cùng kích thước cửa sổ để khác biệt ở nhãn dễ nhìn thấy.",
      "Đặt hai ảnh cạnh nhau và ghi rõ thay đổi người xem có thể tự đối chiếu. Nếu chưa đo hành vi người dùng, chỉ mô tả nhãn đã đổi. Muốn kiểm tra tác dụng, hãy giao một nhiệm vụ tìm phí giao hàng và quan sát thao tác đầu tiên."
    ],
    "source": {
      "label": "Apple – chụp vùng màn hình trên Mac",
      "url": "https://support.apple.com/en-us/102646"
    }
  },
  {
    "publishAt": "2027-02-15T01:00:00.000Z",
    "slug": "sap-xep-tep-phien-ban-ma-khong-can-chu-final-final",
    "category": "Mẹo thực hành",
    "title": "Đặt tên phiên bản Google Docs trước khi gửi duyệt",
    "summary": "Trước khi gửi đề cương, mở lịch sử phiên bản trong Google Docs và đặt tên cho bản hiện tại, chẳng hạn “Gửi duyệt 12 tháng 2”.",
    "paragraphs": [
      "Trước khi gửi đề cương, mở lịch sử phiên bản trong Google Docs và đặt tên cho bản hiện tại, chẳng hạn “Gửi duyệt 12 tháng 2”. Sau buổi góp ý, đặt tên cho mốc tiếp theo để dễ quay lại đối chiếu.",
      "Thử mở mốc đầu và tìm câu đã sửa ở mốc sau. Nếu đồng nghiệp đang chỉnh tài liệu chung, hãy so nội dung hai mốc trước khi quyết định khôi phục. Chỉ riêng việc xem bản cũ đã đủ cho câu hỏi “hôm gửi duyệt chúng ta ghi gì?”."
    ],
    "source": {
      "label": "Google Docs – xem lịch sử thay đổi",
      "url": "https://support.google.com/docs/answer/190843"
    }
  },
  {
    "publishAt": "2027-02-17T01:00:00.000Z",
    "slug": "checklist-muoi-muc-co-tot-hon-ba-cau-hoi",
    "category": "Góc tranh luận",
    "title": "Nhờ AI bắt lỗi tiêu đề hứa quá nội dung",
    "summary": "Thử đưa AI tiêu đề “Ba cách giảm dung lượng ảnh” cùng một bản nháp chỉ hướng dẫn đổi kích thước.",
    "paragraphs": [
      "Thử đưa AI tiêu đề “Ba cách giảm dung lượng ảnh” cùng một bản nháp chỉ hướng dẫn đổi kích thước. Yêu cầu liệt kê từng cách thực sự xuất hiện và trích câu làm bằng chứng.",
      "Đáp án mẫu chỉ có một cách. Nếu trợ lý tự thêm hai cách còn thiếu, đối chiếu từng câu trích với bản gốc. Sau đó đổi tiêu đề thành “Cách giảm kích thước ảnh trước khi gửi” hoặc viết và tự thử thêm hai cách trước khi xuất bản."
    ],
    "source": {
      "label": "Google AI – thiết kế lời nhắc và ví dụ mẫu",
      "url": "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    }
  }
];
