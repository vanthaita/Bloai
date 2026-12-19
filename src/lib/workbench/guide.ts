import context from "./contexts.json";
import { compute, formula, format as f, type Tool } from "./tools";

const interpretation: Record<string, string> = {
  pct: "Hãy thử đọc tỷ lệ thành một câu bắt đầu bằng “trong mỗi một trăm”. Sau đó quay về hai số đếm gốc. Một tỷ lệ giống nhau trên hai mẫu có quy mô khác nhau có thể cần hai quyết định khác nhau. Khi cộng nhiều nhóm, cộng số đếm trước rồi mới chia để nhóm nhỏ không có trọng lượng ngang với nhóm lớn.",
  div: "Phép chia ở đây phân bổ số ở dòng đầu theo mỗi đơn vị của dòng thứ hai. Để kiểm tra bằng tay, lấy kết quả chưa làm tròn nhân lại với dòng thứ hai. Nếu bạn không thu được số đầu tiên, hãy xem có chép ngược hai ô hoặc đổi đơn vị giữa chừng hay không.",
  mul: "Có thể hình dung phép nhân như xếp nhiều phần có cùng kích thước bên cạnh nhau. Kiểm tra một phần riêng, sau đó kiểm tra cả nhóm. Nếu các phần thực tế khác nhau nhiều, tách chúng thành vài nhóm tương đối đồng đều, tính từng nhóm rồi mới cộng các kết quả cùng đơn vị.",
  ceil: "Thử lấy kết quả bớt đi một đơn vị rồi nhân với sức chứa tương ứng. Mức thấp hơn này sẽ không đáp ứng đủ nhu cầu khi phép chia còn dư. Làm tròn lên là một quyết định về khả năng đáp ứng, vì một phần việc nhỏ ở cuối vẫn cần một suất nguyên để có chỗ thực hiện.",
  floor:
    "Ở đây chỉ một đơn vị hoàn thành trọn vẹn mới được đưa vào kết quả. Phần còn dư vẫn có giá trị, nhưng chưa đủ tạo thêm một đơn vị hoàn chỉnh. Khi bàn giao, ghi cả phần dư nếu nó có thể được mang sang ca sau hoặc kết hợp với một nguồn bổ sung.",
  sub: "Giữ nguyên thứ tự hai giá trị khi đối chiếu. Nếu chúng bằng nhau, chênh lệch bằng không; nếu đổi chỗ, dấu của kết quả sẽ đảo. Dấu ấy có ý nghĩa thực tế và nên được giữ trong báo cáo thay vì tự động chuyển tất cả sang số dương.",
  portion:
    "Đầu vào phần trăm được nhập theo thang từ không đến một trăm. Khi tính bằng tay, chia tỷ lệ cho một trăm trước khi nhân với quy mô ban đầu. Ghi rõ nếu kết quả mang tính kỳ vọng; số thao tác hoặc sự kiện thực tế có thể cần trình bày theo số nguyên.",
};
const extras: Record<string, string> = {
  needpct:
    "Nhập ba để biểu thị ba đăng ký trên một trăm phiên. Chia mục tiêu cho tỷ lệ viết dưới dạng thập phân rồi làm tròn lên để có số phiên nguyên. Có đủ lượng truy cập dự kiến vẫn chưa bảo đảm đạt mục tiêu nếu tỷ lệ thực tế đổi.",
  ratio16:
    "Khung tham chiếu ở đây luôn có mười sáu phần theo chiều ngang. Một phần bằng chiều rộng chia mười sáu. Nhân độ dài một phần với số phần chiều dọc để ra chiều cao; quyết định làm tròn pixel thuộc về bước xuất ảnh.",
  mega: "Tích chiều rộng và chiều cao là số pixel trong lưới ảnh. Chia số này cho một triệu để biểu diễn bằng megapixel. Phép tính chưa sử dụng số kênh màu, định dạng nén hay độ sâu bit, vì vậy không thể dùng riêng kết quả để suy ra dung lượng file.",
  halfsub:
    "Trừ chiều rộng nội dung khỏi chiều rộng khung rồi chia đôi vì khoảng trống nằm ở hai phía. Chỉ đọc kết quả như bề rộng viền khi giá trị không âm. Nếu nội dung lớn hơn khung, kết quả cho biết mức chênh mỗi phía trong cách căn giữa đang xét.",
  bytes8:
    "Nhân tốc độ bit trung bình với số giây để có lượng megabit rồi chia tám để đổi sang megabyte thập phân. Hãy ghi rõ khi số nhập là bitrate danh nghĩa của một cấu hình xuất thay vì trung bình đo được trên cả tệp.",
  mib: "Mỗi mebibyte tương ứng với hai mũ hai mươi byte. Nhân dung lượng một tệp với số tệp trước hoặc đổi sang byte trước đều ra cùng kết quả khi chưa làm tròn. Viết rõ MiB ở phần đầu vào để người nhận có thể lặp lại phép đổi.",
  transfer:
    "Một megabyte thập phân có tám megabit. Sau khi đưa lượng dữ liệu và thông lượng về cùng đơn vị bit, lấy lượng dữ liệu chia tốc độ để ra giây. Dùng một file mẫu để biết thông lượng thực tế khác nhãn gói mạng bao nhiêu.",
  permillion:
    "Đơn giá đã tính trên một triệu token nên phải đưa lượng dùng về cùng quy mô trước khi nhân tiền. Ghi đơn vị tiền cạnh giá và kết quả. Nếu dịch vụ tính các loại token theo đơn giá khác nhau, hãy tách từng loại ra trước khi cộng.",
  permille:
    "Chia doanh thu cho lượt xem cho biết doanh thu trung bình của một lượt trong nhóm. Nhân với một nghìn để trình bày trên cùng quy mô báo cáo. Đây là phép chuẩn hóa doanh thu đã ghi nhận, nên một nghìn lượt tiếp theo vẫn có thể mang lại số tiền khác.",
  imps: "Mỗi đơn vị của đơn giá mua được một nghìn lượt theo giả định đã nêu. Chia ngân sách cho đơn giá rồi nhân một nghìn. Dùng kết quả làm điểm đối chiếu với báo giá và ghi rõ cách xử lý phần lượt lẻ khi lập dự toán.",
};

export function article(t: Tool) {
  const { a, b } = t;
  const result = compute(t, a.value, b.value);
  const n = (v: number) => f(v) + " " + t.unit;
  const altA = t.constraints.integerA
    ? Math.max(1, Math.floor(a.value * 0.75))
    : a.value * 0.75;
  const altB = t.constraints.percentB
    ? Math.min(100, b.value + 1)
    : t.constraints.integerB
      ? Math.ceil(b.value * 1.25)
      : b.value * 1.25;
  const nextA = compute(t, altA, b.value);
  const nextB = compute(t, a.value, altB);
  const c = context[t.group as keyof typeof context];
  const response = JSON.stringify({ value: result, unit: t.unit });
  return [
    {
      heading: "Từ tình huống đến câu hỏi có thể đo",
      paragraphs: [
        t.scenario + " " + t.editorial.note,
        "Trong bài thực hành này, hãy bắt đầu với " +
          a.label.toLocaleLowerCase("vi") +
          " bằng " +
          f(a.value) +
          " và " +
          b.label.toLocaleLowerCase("vi") +
          " bằng " +
          f(b.value) +
          ". Đây là bộ dữ liệu minh họa để thử cách tính. Nếu đang chuẩn bị báo cáo thật, hãy ghi hai số của bạn ở một cột khác, kèm thời điểm và nguồn lấy số. Khi kết quả hai cột khác nhau, bạn sẽ biết cần đối chiếu dữ liệu ở bước nào.",
      ],
    },
    {
      heading: "Tính thử và đọc kết quả",
      paragraphs: [
        "Quy ước A là “" +
          a.label +
          "”, B là “" +
          b.label +
          "”. Công thức của công cụ là " +
          formula(t) +
          ". Thay A bằng " +
          f(a.value) +
          " và B bằng " +
          f(b.value) +
          ", kết quả hiển thị là " +
          n(result) +
          ". Khi đưa vào bảng làm việc, hãy giữ đơn vị ngay trên tiêu đề cột. Chỉ làm tròn ở bước trình bày cuối để những người dùng lại dữ liệu có thể đối chiếu cùng một con số.",
        (interpretation[t.op] ?? extras[t.op])!,
        t.caution +
          " Viết lại điều kiện này cạnh phép tính nếu bạn giao kết quả cho một người chưa từng nhìn thấy dữ liệu gốc.",
      ],
    },
    {
      heading: "Thử đổi từng đầu vào",
      paragraphs: [
        "Ở lượt thử thứ hai, giữ “" +
          b.label +
          "” tại " +
          f(b.value) +
          " và thay “" +
          a.label +
          "” bằng " +
          f(altA) +
          ". Bạn sẽ thấy " +
          n(nextA) +
          ". So với mốc ban đầu " +
          n(result) +
          ", chênh lệch có dấu là " +
          n(nextA - result) +
          ". Hãy đoán chiều thay đổi trước khi bấm tính. Nếu kết quả làm bạn bất ngờ, đọc lại ý nghĩa của A và kiểm tra xem bước làm tròn có ảnh hưởng hay không.",
        "Bây giờ khôi phục A về " +
          f(a.value) +
          " rồi chỉ đổi B thành " +
          f(altB) +
          ". Kết quả của phương án này là " +
          n(nextB) +
          ". Viết ba dòng cạnh nhau: mẫu ban đầu, lượt đổi A và lượt đổi B. Cách bố trí này cho phép bạn chỉ ra điều gì thực sự thay đổi giữa hai phương án, thay vì so hai số cuối khi cả đầu vào lẫn giả định đều đã khác.",
      ],
    },
    { heading: c[0]!, paragraphs: [c[1]!, c[2]!] },
    {
      heading: "Bàn giao phép tính cho AI agent",
      paragraphs: [
        "Nếu nhờ một trợ lý tự điền số, hãy đưa nguyên tên hai trường và yêu cầu nó ghi nguồn của từng giá trị trước khi gọi API. Với bài này, trường a đại diện cho “" +
          a.label +
          "”, còn trường b đại diện cho “" +
          b.label +
          "”. Có thể dùng bộ số mẫu ở trên để chạy lần đầu và kiểm tra hai trường quan trọng trong phản hồi: " +
          response +
          ".",
        "Ở lần chạy thật, đối chiếu cả đầu vào mà API trả lại. Một kết quả hợp lệ về số học vẫn có thể trả lời sai câu hỏi nếu agent lấy nhầm kỳ, nhầm đơn vị hoặc điền số còn thiếu bằng một giả định. Hãy yêu cầu báo thiếu dữ liệu khi chưa có “" +
          b.label +
          "”. Sau khi điền đủ, lưu kết quả cùng đường dẫn bài hướng dẫn để người phụ trách có thể lặp lại phép thử.",
      ],
    },
    {
      heading: "Bài tập tự kiểm tra",
      paragraphs: [
        t.editorial.exercise.detail,
        `Để kiểm tra chéo, nhập A = ${f(t.editorial.exercise.a)} và B = ${f(t.editorial.exercise.b)} thay cho bộ số đầu bài. Kết quả đối chiếu là ${n(t.editorial.exercise.expected)}. Khi thử bằng trợ lý AI, hãy yêu cầu trợ lý giải thích ý nghĩa của đơn vị “${t.unit}” trong tình huống này rồi mới dùng con số cho quyết định của bạn.`,
      ],
    },
  ];
}