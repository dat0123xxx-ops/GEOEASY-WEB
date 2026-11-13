import type { VisualLessonSpec } from '../types/visualLearning';

/** Original hypothetical practice data; independent of textbook population statistics. */
export const GRADE_7_ASIA_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    lessonId: 'geo7-b05', grade: 7, kind: 'evidence', updatedAt: '2026-11-13',
    title: 'So sánh nhiệt và mưa, giữ đúng giới hạn',
    lead: 'Đọc hai điểm P/Q giả định, tính biên độ từ nhiệt độ trung bình tháng và chọn nhận xét có đủ dữ kiện.',
    sectionIds: ['geo7-b05-sgk-2'],
    syntheticLabel: 'Hai điểm P/Q giả định trong một năm, không phải trạm khí hậu hoặc vị trí trên Atlat. Cực trị trong bảng là trung bình tháng thấp nhất/cao nhất của đủ 12 tháng; không dùng một năm này để chứng minh khí hậu dài hạn hoặc quy mô dân cư.',
    exercise: {
      table: {
        title: 'Hai điểm giả định ở gần cùng vĩ độ · số liệu một năm mô hình',
        columns: ['Điểm', 'Mưa năm (mm)', 'Nhiệt độ TB tháng thấp nhất (°C)', 'Nhiệt độ TB tháng cao nhất (°C)'],
        rows: [['P, ven biển', '1200', '10', '28'], ['Q, sâu trong nội địa', '300', '-6', '30']],
      },
      question: 'Kết luận nào tính đúng và nằm trong phạm vi bảng?',
      options: [
        'Biên độ nhiệt năm ở P là 28 °C.',
        'Q có biên độ 36 °C, lớn hơn P là 18 °C.',
        'Bảng đủ xác định chính xác số dân P nhiều hơn Q.',
        'Mọi nơi nội địa châu Á đều có đúng 300 mm mưa mỗi năm.',
      ],
      answer: 1,
      explanation: 'P: 28 − 10 = 18 °C; Q: 30 − (−6) = 36 °C. Vì vậy Q lớn hơn P là 18 °C. Đây là kết quả cho hai điểm giả định; bảng không có dân số và không đại diện mọi miền nội địa. Muốn giải thích khác biệt cần xét thêm độ cao, đường gió và địa hình.',
    },
  },
  {
    lessonId: 'geo7-b06', grade: 7, kind: 'evidence', updatedAt: '2026-11-13',
    title: 'Đông dân hơn hay mật độ cao hơn?',
    lead: 'Tính số người trên mỗi km² cho hai khu vực, rồi phân biệt quy mô dân số với mật độ.',
    sectionIds: ['geo7-b06-sgk-2'],
    syntheticLabel: 'Hai khu vực P/Q giả định trong cùng một năm; diện tích đất và dân số có cùng ranh giới ở mỗi khu vực. Không phải số liệu của quốc gia, đô thị thực hoặc bảng SGK 2020; mật độ trung bình không cho biết mọi điểm cư trú giống nhau.',
    exercise: {
      table: {
        title: 'Hai khu vực giả định · dân số và diện tích đất cùng phạm vi',
        columns: ['Khu vực', 'Dân số (người)', 'Diện tích đất (km²)'],
        rows: [['P', '12 000 000', '20 000'], ['Q', '4 000 000', '2 000']],
      },
      question: 'Nhận xét nào đúng sau khi tính mật độ?',
      options: [
        'P có mật độ cao hơn chỉ vì số dân lớn hơn.',
        'Hai khu vực có mật độ bằng nhau.',
        'Q có mật độ 2 000 người/km², cao hơn mức 600 người/km² của P.',
        'Chưa thể tính vì bảng không cho dân số.',
      ],
      answer: 2,
      explanation: 'P = 12 000 000 ÷ 20 000 = 600 người/km²; Q = 4 000 000 ÷ 2 000 = 2 000 người/km². P đông người hơn nhưng Q có mật độ cao hơn vì diện tích nhỏ hơn nhiều. Mật độ không tự xác định mức sống, tôn giáo hay phân bố ở từng điểm trong khu vực.',
    },
  },
];
