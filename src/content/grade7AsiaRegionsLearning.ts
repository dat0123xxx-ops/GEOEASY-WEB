import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_7_ASIA_REGIONS_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    lessonId: 'geo7-b07', grade: 7, kind: 'evidence', updatedAt: '2026-11-13',
    title: 'So sánh khu vực bằng cùng tiêu chí',
    lead: 'Đọc vị trí, độ ẩm và cảnh quan của hai khu vực; chọn nhận xét phù hợp với mức khái quát của bảng.',
    sectionIds: ['geo7-b07-sgk-2'],
    syntheticLabel: 'Bảng khái quát do GEOEASY biên soạn theo bài học, không phải bản đồ hay số đo tại mọi địa điểm. Hai khu vực đều có khác biệt theo địa hình và vị trí; xác định ranh giới bằng bản đồ SGK.',
    exercise: {
      table: {
        title: 'Trung Á và Đông Nam Á · so sánh các nét chung',
        columns: ['Khu vực', 'Vị trí so với đại dương', 'Độ ẩm và cảnh quan nổi bật'],
        rows: [
          ['Trung Á', 'Sâu trong lục địa, không giáp đại dương', 'Khô; thảo nguyên, bán hoang mạc và hoang mạc'],
          ['Đông Nam Á', 'Có đất liền và hải đảo, tiếp xúc nhiều với biển', 'Nóng ẩm; rừng nhiệt đới, mưa thay đổi theo mùa và nơi'],
        ],
      },
      question: 'Nhận xét nào được bảng hỗ trợ và giữ đúng giới hạn?',
      options: [
        'Mọi địa điểm trong hai khu vực có cùng lượng mưa.',
        'Trung Á không giáp đại dương nên mọi dòng sông đều không có nước.',
        'Trung Á nhìn chung khô hơn; vẫn cần xét gió và địa hình khi giải thích từng nơi.',
        'Đông Nam Á nóng ẩm nên mọi nơi có lượng mưa như nhau suốt năm.',
      ],
      answer: 2,
      explanation: 'Bảng so sánh cùng tiêu chí vị trí và độ ẩm: Trung Á sâu trong lục địa, nhìn chung khô hơn Đông Nam Á. Vị trí so với biển góp phần tạo khác biệt; gió, độ cao và hướng sườn núi cũng quan trọng. Khô không có nghĩa mọi sông hết nước, còn nóng ẩm không có nghĩa mưa bằng nhau quanh năm ở mọi nơi.',
    },
  },
  {
    lessonId: 'geo7-b08', grade: 7, kind: 'evidence', updatedAt: '2026-11-13',
    title: 'Một nhận xét kinh tế cần bằng chứng gì?',
    lead: 'Tính mức tăng trong cả khoảng thời gian, nhận ra điều bảng chưa cho biết và lập phiếu nháp cho báo cáo của em.',
    sectionIds: ['geo7-b08-sgk-1', 'geo7-b08-sgk-2', 'geo7-b08-sgk-3'],
    syntheticLabel: 'Nền kinh tế P và hai mốc A/B cách nhau 5 năm đều là giả định. GDP dùng cùng phạm vi và cùng cơ sở giá so sánh, tính bằng tỉ đơn vị tiền tệ quy ước; không phải thống kê quốc gia thật, không phải USD hiện hành. Phiếu nháp chỉ giữ trong lần mở trang.',
    exercise: {
      evidence: ['Hai mốc cách nhau 5 năm; bảng không có giá trị ở từng năm giữa hai mốc.', 'Bảng chưa có dân số hoặc bằng chứng về nguyên nhân thay đổi.'],
      table: {
        title: 'Nền kinh tế P giả định · cùng cơ sở giá so sánh',
        columns: ['Mốc', 'GDP (tỉ đơn vị tiền tệ quy ước)'],
        rows: [['A, đầu khoảng', '100'], ['B, sau 5 năm', '120']],
      },
      question: 'Câu nào có thể đưa vào báo cáo theo đúng bảng?',
      options: [
        'GDP của P tăng 20% trong cả khoảng 5 năm; bảng chưa cho biết nguyên nhân.',
        'GDP của P tăng 20 lần trong khoảng này.',
        'GDP của P tăng đúng 20% ở từng năm trong cả 5 năm.',
        'Mọi người ở P đều nhận thêm 20% thu nhập vì GDP tăng.',
      ],
      answer: 0,
      explanation: '(120 − 100) ÷ 100 × 100 = 20% cho cả khoảng; giá trị cuối bằng 1,2 lần giá trị đầu. Hai mốc không cho biết nhịp tăng từng năm, nguyên nhân, GDP/người hay phân phối thu nhập. Vì ví dụ cùng cơ sở giá so sánh, phép tính không trộn thay đổi giá hiện hành với tăng thực.',
      notebook: {
        title: 'Phác thảo báo cáo về nền kinh tế em chọn',
        fields: [
          { label: 'Đối tượng và câu hỏi', hint: 'Chọn một nền kinh tế theo gợi ý SGK; ghi điều muốn tìm hiểu và thời gian.' },
          { label: 'Phiếu nguồn của một chỉ tiêu', hint: 'Ghi tên tài liệu, đơn vị công bố, URL/ngày đọc; chỉ tiêu, năm, phạm vi, đơn vị và cơ sở giá.' },
          { label: 'Nhận xét và bằng chứng', hint: 'Nêu một nhận xét có phép tính hoặc tư liệu hỗ trợ; tách quan sát với giải thích.' },
          { label: 'Đề cương và điều chưa biết', hint: 'Mở đầu → quá trình, hiện trạng, nguyên nhân → kết luận, nguồn; ghi giới hạn và điều cần bổ sung. Chép ra vở trước khi rời trang.' },
        ],
      },
    },
  },
];
