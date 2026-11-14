import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_7_AFRICA_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    lessonId: 'geo7-b09', grade: 7, kind: 'evidence', updatedAt: '2026-11-14',
    title: 'Đọc lượng mưa, giữ đúng giới hạn kết luận',
    lead: 'So sánh hai điểm giả định, tính chênh lệch lượng mưa và nhận ra dữ kiện còn thiếu khi nói về rừng hay hoang mạc hoá.',
    sectionIds: ['geo7-b09-sgk-2', 'geo7-b09-sgk-3'],
    syntheticLabel: 'P/Q là hai điểm giả định để luyện đọc dữ kiện trong một năm mô hình, không phải trạm khí hậu thật hoặc toạ độ cần tìm trên Atlat. Bảng một năm không chứng minh khí hậu dài hạn, thảm thực vật thực tế hay quá trình hoang mạc hoá; cần thêm dữ liệu theo thời gian, đất, lớp phủ và sử dụng đất.',
    exercise: {
      evidence: ['Chỉ so sánh hai điểm trong bảng; không áp số liệu cho mọi nơi cùng vĩ độ.', 'Số tháng đạt 100 mm là quy ước đọc bảng của bài luyện, không phải chuẩn phân loại môi trường.'],
      table: {
        title: 'Hai điểm P/Q giả định · cùng một năm mô hình',
        columns: ['Điểm', 'Vị trí khái quát giả định', 'Tổng mưa năm (mm)', 'Số tháng mưa từ 100 mm trở lên'],
        rows: [['P', 'Gần Xích đạo', '1800', '10'], ['Q', 'Gần chí tuyến Bắc', '120', '0']],
      },
      question: 'Nhận xét nào đúng theo bảng và không vượt quá dữ kiện?',
      options: [
        'Mưa năm ở P nhiều hơn Q là 1 680 mm; chưa đủ để kết luận rừng thực tế hay hoang mạc hoá.',
        'Q có 0 tháng đạt ngưỡng nên chắc chắn không có một giọt mưa cả năm.',
        'Một năm ít mưa đủ chứng minh mọi vùng quanh Q đã hoang mạc hoá.',
        'Bảng này xác định chính xác mật độ dân số và loại rừng tại P.',
      ],
      answer: 0,
      explanation: '1 800 − 120 = 1 680 mm. Q vẫn có tổng mưa 120 mm dù không tháng nào đạt 100 mm; ngưỡng không có nghĩa mọi tháng bằng 0. Muốn kết luận khí hậu, rừng hay thoái hoá đất cần chuỗi số liệu và bằng chứng khác. Bảng không có dân số, diện tích đất hoặc trạng thái rừng.',
    },
  },
  {
    lessonId: 'geo7-b10', grade: 7, kind: 'evidence', updatedAt: '2026-11-14',
    title: 'Tăng tự nhiên: từ phần nghìn sang phần trăm',
    lead: 'Lấy tỉ suất sinh trừ tỉ suất tử cùng đơn vị, rồi đổi ‰ sang %; phân biệt với thay đổi dân số có di cư.',
    sectionIds: ['geo7-b10-sgk-1'],
    syntheticLabel: 'Hai địa bàn P/Q và các tỉ suất đều giả định trong cùng một năm. Mỗi địa bàn dùng số sinh, số tử trên cùng dân số giữa năm và cùng phạm vi. Không phải số liệu quốc gia hoặc bảng SGK2015–2020; chưa có di cư, quy mô dân số, thu nhập hay tình trạng lương thực.',
    exercise: {
      table: {
        title: 'Sinh và tử trong một năm giả định · đơn vị ‰',
        columns: ['Địa bàn', 'Tỉ suất sinh (‰)', 'Tỉ suất tử (‰)'],
        rows: [['P', '40', '12'], ['Q', '25', '10']],
      },
      question: 'Kết luận nào tính đúng tỉ lệ tăng tự nhiên?',
      options: [
        'P tăng tự nhiên 28% mỗi năm vì 40 − 12 = 28.',
        'P tăng tự nhiên 2,8% và Q là 1,5% trong năm giả định; chưa tính di cư.',
        'Q tăng tự nhiên 35‰ vì cần cộng tỉ suất sinh và tử.',
        'P có tỉ lệ cao hơn nên chắc chắn mọi gia đình ở P thiếu lương thực.',
      ],
      answer: 1,
      explanation: 'P: 40‰ − 12‰ = 28‰ = 2,8%; Q: 25‰ − 10‰ = 15‰ = 1,5%. Mỗi 10‰ bằng 1%, nên phải chia hiệu theo ‰ cho 10. Đây là tăng tự nhiên của năm mô hình; thay đổi tổng dân số còn phụ thuộc di cư. Tỉ lệ cao hơn không tự chứng minh số dân lớn hơn hoặc thiếu lương thực.',
    },
  },
];
