import type { VisualLessonSpec } from '../types/visualLearning';

// Facts transcribed from SGK tables 13 and 27; see g10-practice-sgk-u37.
const monthlyFlow = [1455, 1343, 1215, 1522, 2403, 4214, 7300, 7266, 5181, 3507, 2240, 1517];
const crops = [
  { name: 'Lúa gạo', before: 598.7, after: 755.5 },
  { name: 'Lúa mì', before: 585, after: 765.8 },
  { name: 'Ngô', before: 592, after: 1148.5 },
  { name: 'Cây lương thực khác', before: 283, after: 406.1 },
];
const totals = { before: 2058.7, after: 3075.9 };
const decimal = (n: number) => n.toFixed(1).replace('.', ',');

export const GRADE_10_PRACTICE_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    lessonId: 'geo10-b08', grade: 10, kind: 'evidence', updatedAt: '2026-11-16',
    title: 'Đối chiếu bản đồ, giải thích đúng giới hạn',
    lead: 'Mở hình 8 và hình 6.2 qua nguồn SGK; dùng mô-đun kiến tạo của bài để quan sát thêm, rồi ghi trường hợp của cả hai hiện tượng ở Việt Nam.',
    sectionIds: ['geo10-b08-sgk-1', 'geo10-b08-sgk-2'],
    syntheticLabel: 'Bảng dưới là ba tình huống cơ chế giản lược, không phải bản đồ địa điểm hoặc danh sách tâm chấn. Đọc phân bố thực hành trên hình 8 SGK tr.27 và đối chiếu hình 6.2 tr.22. Mô-đun 3D chỉ hiển thị ranh giới mảng; không hiển thị mọi núi lửa, động đất hoặc dự báo thời điểm.',
    exercise: {
      table: { title: 'Ba cơ chế để đối chiếu · mô hình giản lược', columns: ['Tình huống', 'Chuyển động được cho', 'Điều cần phân biệt'], rows: [
        ['Tách giãn', 'Hai mảng xa nhau, vật chất nóng đi lên', 'Có thể tạo vỏ mới và hoạt động núi lửa'],
        ['Hút chìm', 'Mảng đại dương đi xuống dưới mảng khác', 'Có thể gắn với động đất và núi lửa'],
        ['Trượt ngang', 'Hai mảng trượt qua nhau', 'Có thể có động đất, không đòi hỏi kèm núi lửa'],
      ] },
      evidence: ['Nhận xét phân bố cần xuất phát từ chú giải và vị trí trên bản đồ; bảng cơ chế này không thay thế bản đồ.', 'Bản tin VAST 02/08/2024 ghi động đất tại Kon Plông ngày 28/07/2024, M=5,0; đó là một trường hợp lịch sử, không phải dự báo. Nguồn có ở phần tài liệu của bài.'],
      question: 'Kết luận nào giữ đúng phạm vi bản đồ và mô hình?',
      options: [
        'Cứ có động đất thì cùng vị trí đó nhất thiết phải có núi lửa.',
        'Bảng ba cơ chế cho biết chính xác ngày động đất tiếp theo tại Kon Plông.',
        'Nhiều vành đai gần ranh giới mảng; trượt ngang có thể gây động đất mà không bắt buộc có núi lửa, vẫn cần đối chiếu bản đồ và nguồn địa phương.',
        'Mọi vị trí trong lòng mảng đều không thể có động đất hoặc núi lửa.',
      ],
      answer: 2,
      explanation: 'Chuyển động mảng giúp giải thích nhiều dải phân bố, nhưng ba kiểu ranh giới có cơ chế khác nhau. Trượt ngang không buộc phải có núi lửa; vẫn có động đất trong mảng và núi lửa điểm nóng. Riêng bản tin Kon Plông cung cấp địa điểm, ngày và độ lớn, chưa đủ xác định nguyên nhân từ bảng này. Nguồn VAST 25/03/2011 còn nhắc hoạt động núi lửa Hòn Tro năm 1923 ở vùng đảo Phú Quý, khác sự kiện hiện tại. Đọc hình 8 để tìm vành đai tập trung nhiều nhất quanh Thái Bình Dương, rồi so cùng vị trí trên hình 6.2; không dùng mô hình để dự báo.',
      notebook: { title: 'Phiếu bản đồ và trường hợp Việt Nam', fields: [
        { label: 'Vành đai và bằng chứng', hint: 'Từ hình 8 tr.27: đọc chú giải, nêu dải phân bố và nơi tập trung nhiều nhất; tách động đất với núi lửa.' },
        { label: 'Đối chiếu mảng kiến tạo', hint: 'So cùng khu vực trên hình 6.2 tr.22; ghi kiểu tiếp xúc và cơ chế phù hợp, nêu giới hạn sơ đồ.' },
        { label: 'Động đất và núi lửa tại Việt Nam', hint: 'Ghi riêng nơi, thời gian và nguồn cho cả động đất lẫn núi lửa. Có thể đối chiếu Kon Plông 2024 và Hòn Tro 1923 trong phần vận dụng.' },
        { label: 'Nguồn và điều chưa kết luận', hint: 'Ghi đơn vị, tên tài liệu, ngày, URL và ngày đọc; tách độ lớn với rung chấn, không suy nguyên nhân hoặc ngày xảy ra tiếp theo.' },
      ] },
    },
  },
  {
    lessonId: 'geo10-b13', grade: 10, kind: 'evidence', updatedAt: '2026-11-16',
    title: 'Từ 12 giá trị đến mùa lũ, mùa cạn',
    lead: 'Đọc bảng, tự tính ngưỡng rồi vẽ biểu đồ vào vở; hoạt động kiểm tra cách phân loại, không tự vẽ thay em.',
    sectionIds: ['geo10-b13-sgk-1', 'geo10-b13-sgk-2'],
    syntheticLabel: 'Dữ kiện bảng 13, SGK tr.44: sông Hồng tại trạm Hà Nội, m³/s; trang sách không ghi năm/kỳ thống kê. Đây không phải số liệu năm hiện tại hoặc sông A giả định trong khu ôn tập. Dùng trung bình cộng 12 giá trị làm ngưỡng theo bài, không dùng làm ngưỡng cảnh báo lũ.',
    exercise: {
      table: { title: 'Sông Hồng tại trạm Hà Nội · bảng 13 SGK, không ghi kỳ thống kê', columns: ['Tháng', 'Lưu lượng trung bình (m³/s)'], rows: monthlyFlow.map((q, i) => [String(i + 1), String(q)]) },
      evidence: ['Web chọn biểu đồ đường: trục tháng cách đều, trục m³/s chia đều, đủ 12 điểm, tên và nguồn. SGK không chỉ định riêng loại biểu đồ.', 'Tổng các trị số lưu lượng để tính trung bình khác thể tích nước năm; muốn tính thể tích phải xét thời gian.'],
      question: 'Kết quả nào đúng theo trung bình cộng 12 giá trị và tiêu chí vượt ngưỡng?',
      options: [
        'Ngưỡng khoảng 3 263,6 m³/s; tháng 6–10 vượt ngưỡng, mùa cạn nối tháng 11 đến tháng 5.',
        'Ngưỡng là 39 163 m³ và đó cũng là tổng thể tích nước năm của sông.',
        'Tháng 5–10 đều vượt ngưỡng vì tháng 5 nằm gần mùa mưa.',
        'Bảng chứng minh mọi năm và mọi trạm trên sông Hồng đều có mùa lũ giống nhau.',
      ],
      answer: 0,
      explanation: 'Tổng 12 trị số = 39 163; chia 12 ≈ 3 263,5833 m³/s. So số gốc với ngưỡng chưa làm tròn: tháng 6, 7, 8, 9, 10 cao hơn; tháng 11, 12, 1, 2, 3, 4, 5 thấp hơn. Tháng 5 chỉ có 2 403 m³/s nên chưa vượt ngưỡng. Mùa cạn nối qua năm; không có tháng bằng ngưỡng trong bảng này. Lớn nhất tháng 7: 7 300; nhỏ nhất tháng 3: 1 215 m³/s. Đây là kết quả của bảng SGK tại một trạm, không phải dự báo hay thể tích nước năm.',
      notebook: { title: 'Phiếu chuẩn bị biểu đồ và nhận xét', fields: [
        { label: 'Dữ kiện và nguồn', hint: 'Ghi sông Hồng, trạm Hà Nội, m³/s, bảng 13 tr.44 và việc sách không ghi kỳ thống kê.' },
        { label: 'Thiết kế và kiểm tra biểu đồ', hint: 'Tự vẽ vào vở: 12 tháng cách đều, trục m³/s chia đều (có thể 0–8 000), 12 điểm, tên/nguồn; kiểm tra đỉnh tháng 7, đáy tháng 3.' },
        { label: 'Tính ngưỡng và phân loại', hint: 'Ghi tổng/12, so số gốc trước làm tròn; liệt kê tháng cao/thấp hơn và ghi mùa cạn qua năm.' },
        { label: 'Nhận xét và giới hạn', hint: 'Dùng số liệu về đỉnh/đáy, mùa; phân biệt lưu lượng/thể tích, không suy dự báo hoặc nguyên nhân duy nhất từ riêng bảng.' },
      ] },
    },
  },
  {
    lessonId: 'geo10-b27', grade: 10, kind: 'evidence', updatedAt: '2026-11-16',
    title: 'Giữ đủ bốn nhóm, so cả quy mô và cơ cấu',
    lead: 'Đối chiếu số gốc với tỉ trọng làm tròn, tính bán kính và hoàn thiện hai hình tròn vào vở.',
    sectionIds: ['geo10-b27-sgk-1', 'geo10-b27-sgk-2', 'geo10-b27-sgk-3'],
    syntheticLabel: 'Số gốc từ bảng 27 SGK tr.78, sản lượng lương thực thế giới năm 2000/2019, triệu tấn; không phải dữ liệu hiện tại hoặc tổng mọi thực phẩm. Bảng SGK không in nguồn FAO dưới bảng. Hai cột % do web tính, làm tròn một chữ số; tính góc/chênh lệch từ số gốc để giảm sai số.',
    exercise: {
      table: {
        title: 'Bảng 27 SGK và cơ cấu do web tính · triệu tấn, %',
        columns: ['Nhóm cây', '2000 (triệu tấn)', '2019 (triệu tấn)', '2000 (%)', '2019 (%)'],
        rows: [...crops.map(c => [c.name, decimal(c.before), decimal(c.after), decimal(c.before / totals.before * 100), decimal(c.after / totals.after * 100)]), ['Tổng số', decimal(totals.before), decimal(totals.after), '100,0', '100,0']],
      },
      evidence: ['Tính từng năm bằng tổng đủ bốn nhóm; không bỏ hàng cây lương thực khác.', 'Web chọn hai hình tròn theo diện tích. Nếu tự chọn r2000 = 3 cm trên giấy, r2019 ≈ 3,67 cm; kích thước này là quy ước vẽ, không đo trên màn hình.'],
      question: 'Cách thể hiện và nhận xét nào phù hợp với bảng?',
      options: [
        'Hai hình tròn bằng bán kính sẽ thể hiện đầy đủ mức tăng quy mô 49,4%.',
        'Tỉ trọng lúa gạo giảm nên sản lượng lúa gạo chắc chắn giảm.',
        'Bán kính năm 2019 gấp khoảng 1,4941 lần vì bằng tỉ số tổng sản lượng.',
        'Diện tích tăng khoảng 49,4%, bán kính gấp khoảng 1,2223; ngô tăng khoảng 8,6 điểm phần trăm, cả bốn nhóm đều tăng sản lượng.',
      ],
      answer: 3,
      explanation: 'Tổng tăng 3 075,9 − 2 058,7 = 1 017,2 triệu tấn; chia 2 058,7 × 100 ≈ 49,4%. Tỉ số bán kính = √(3 075,9/2 058,7) ≈ 1,2223, để diện tích gấp khoảng 1,4941. Ngô tăng từ khoảng 28,75601% lên 37,33866%, chênh khoảng 8,6 điểm phần trăm. Cả bốn nhóm đều có số tuyệt đối tăng; riêng ba nhóm còn lại giảm tỉ trọng do tổng tăng nhanh hơn. Không suy sản lượng giảm từ tỉ trọng giảm hoặc suy tăng đều mọi năm từ hai mốc.',
      notebook: { title: 'Phiếu hoàn thiện biểu đồ quy mô và cơ cấu', fields: [
        { label: 'Phạm vi và tính cơ cấu', hint: 'Ghi thế giới, 2000/2019, triệu tấn, bốn nhóm và nguồn; kiểm tra tổng, tính % từng năm và giữ số gốc.' },
        { label: 'Bán kính và góc', hint: 'Tính √(tổng2019/tổng2000); tự chọn r đầu trên giấy. Góc = tỉ trọng (%) × 3,6°; tính từ số chưa làm tròn.' },
        { label: 'Sản phẩm vẽ và kiểm tra', hint: 'Vẽ hai hình tròn vào vở, diện tích theo tổng, cùng màu/thứ tự/chú giải; đủ năm/tổng/đơn vị/tỉ trọng/nguồn.' },
        { label: 'Nhận xét có bằng chứng', hint: 'Tách quy mô, sản lượng từng nhóm và cơ cấu. Phân biệt %, điểm phần trăm, triệu tấn; chỉ có hai mốc nên chưa chứng minh tăng đều hàng năm.' },
      ] },
    },
  },
];
