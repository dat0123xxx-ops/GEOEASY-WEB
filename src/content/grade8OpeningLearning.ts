import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_8_OPENING_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    lessonId: 'geo8-b01', grade: 8, kind: 'evidence', updatedAt: '2026-11-15',
    title: 'Từ vị trí đến thiên nhiên', lead: 'Đọc điều kiện cùng hệ quả và giới hạn của cách giải thích.',
    sectionIds: ['geo8-b01-sgk-1', 'geo8-b01-sgk-2', 'geo8-b01-sgk-3'],
    syntheticLabel: 'Bảng khái niệm giản lược từ SGK, không phải bản đồ hoặc quan trắc; không xác định ranh giới biển. Mỗi điều kiện góp phần giải thích, còn cần mùa, địa hình và vị trí cụ thể.',
    exercise: {
      table: { title: 'Điều kiện và hệ quả khái quát', columns: ['Điều kiện', 'Hệ quả'], rows: [
        ['Đới nóng bán cầu Bắc', 'Nhận nhiều năng lượng Mặt Trời'], ['Biển Đông và gió mùa', 'Nguồn ẩm, thay đổi theo mùa'], ['Dài bắc–nam, hẹp ngang', 'Phân hoá thiên nhiên, ảnh hưởng biển'],
      ] },
      question: 'Giải thích nào kết hợp đúng quan hệ và giới hạn của bảng?',
      options: ['Trong đới nóng nên mọi điểm, mọi tháng cùng nhiệt độ.', 'Gần biển nên mọi nơi mưa bằng nhau quanh năm.', 'Vị trí tạo điều kiện nhiệt–ẩm; mùa và địa hình làm biểu hiện khác nhau.', 'Bảng đã xác định ranh giới pháp lí các vùng biển.'],
      answer: 2, explanation: 'Đới nóng góp phần tạo nền nhiệt; biển và gió mùa cung cấp ẩm. Mùa, địa hình và nơi cụ thể làm nhiệt, mưa khác nhau. Bảng không phân định biển; chủ quyền ở nội thuỷ/lãnh hải khác quyền chủ quyền, tài phán tại đặc quyền kinh tế/thềm lục địa theo nguồn luật trong bài.',
    },
  },
  {
    lessonId: 'geo8-b02', grade: 8, kind: 'evidence', updatedAt: '2026-11-15',
    title: 'Độ cao cho biết gì?', lead: 'Tính chênh cao, phân biệt với độ dốc và bằng chứng về mỏ.',
    sectionIds: ['geo8-b02-sgk-1', 'geo8-b02-sgk-2', 'geo8-b02-sgk-3'],
    syntheticLabel: 'X/Y/Z và độ cao là giả định theo cùng mốc mực biển; ba điểm không phải lát cắt đầy đủ hay tuyến đi thực. Chưa có khoảng ngang, địa chất, mưa hoặc khảo sát nguy cơ để xác định độ dốc, mỏ hay an toàn.',
    exercise: {
      table: { title: 'Ba điểm X → Y → Z · giả định', columns: ['Điểm', 'Độ cao (m)'], rows: [['X', '1200'], ['Y', '500'], ['Z', '20']] },
      question: 'Kết luận nào tính đúng và giữ giới hạn dữ kiện?',
      options: ['X cao hơn Y 700 m; chưa tính được độ dốc vì thiếu khoảng cách ngang.', 'Chênh 700 m nên độ dốc chắc chắn 700%.', 'Y ở 500 m nên chắc chắn có mỏ lớn.', 'Ba điểm thấp dần nên mọi đoạn giữa đều xuống dốc và an toàn.'],
      answer: 0, explanation: '1 200 − 500 = 700 m là chênh cao. Độ dốc cần chiều dài ngang; ba điểm không mô tả mọi đoạn giữa hoặc an toàn. Trữ lượng khoáng sản cần bằng chứng địa chất, không xác định từ độ cao.',
    },
  },
  {
    lessonId: 'geo8-b03', grade: 8, kind: 'evidence', updatedAt: '2026-11-15',
    title: 'Tái chế giảm nguyên liệu nào?', lead: 'Đọc cùng đơn vị kim loại thành phẩm trước khi tính mức giảm.',
    sectionIds: ['geo8-b03-sgk-1', 'geo8-b03-sgk-3'],
    syntheticLabel: 'Bài toán giả định: cùng nhu cầu 100 đơn vị kim loại thành phẩm đạt chuẩn; phần thu hồi đã dùng được, không phải phế liệu thô. Chưa có hàm lượng quặng, hiệu suất, năng lượng hoặc chất thải để đánh giá dự án thực.',
    exercise: {
      table: { title: 'Nguồn kim loại thành phẩm · giả định', columns: ['Phương án', 'Kim loại mới (đơn vị)', 'Thu hồi dùng được (đơn vị)', 'Tổng (đơn vị)'], rows: [['A', '100', '0', '100'], ['B', '70', '30', '100']] },
      question: 'Kết luận nào có căn cứ trực tiếp từ bảng?',
      options: ['B giảm đúng 30 đơn vị quặng bất kể hàm lượng.', 'B làm mọi mỏ tự tái tạo.', 'B không cần năng lượng, không có chất thải.', 'B giảm 30 đơn vị kim loại mới cho cùng nhu cầu; chưa đủ dữ kiện tính quặng và tác động môi trường.'],
      answer: 3, explanation: '100 − 70 = 30 đơn vị kim loại mới, tổng mỗi phương án vẫn 100. Kim loại thành phẩm khác quặng: cần hàm lượng và hiệu suất để tính quặng giảm. Tái chế cần năng lượng, quản lí chất thải và không làm mỏ tái tạo.',
    },
  },
  {
    lessonId: 'geo8-b04', grade: 8, kind: 'evidence', updatedAt: '2026-11-15',
    title: 'Đọc gió cùng mùa và hướng sườn', lead: 'So sánh bối cảnh để giải thích khác biệt nhiệt, ẩm.',
    sectionIds: ['geo8-b04-sgk-1', 'geo8-b04-sgk-2'],
    syntheticLabel: 'Ba mô hình giản lược từ SGK, không phải quan trắc, dự báo hoặc ba điểm cùng ngày. Chưa có số đo gió/nhiệt/mưa thực; tác động phụ thuộc khối khí, đường đi, mùa và hướng sườn.',
    exercise: {
      table: { title: 'Ba bối cảnh khái quát', columns: ['Bối cảnh', 'Điều kiện', 'Biểu hiện có thể gặp'], rows: [
        ['A · Bắc Bộ mùa đông', 'Khối khí lạnh, gió mùa Đông Bắc', 'Lạnh khô đầu mùa, có thể lạnh ẩm cuối mùa'], ['B · Nam Bộ/Tây Nguyên mùa hạ', 'Gió mùa Tây Nam mang ẩm', 'Mưa khi có điều kiện tạo mưa'], ['C · khuất gió đông Trường Sơn đầu hạ', 'Không khí vượt núi rồi hạ xuống', 'Khô nóng do phơn'],
      ] },
      question: 'Nhận xét nào giải thích được cả B và C?',
      options: ['Gió Tây Nam luôn gây mưa bằng nhau trên mọi sườn.', 'Luồng khí ẩm có thể gây mưa ở B, nhưng hạ xuống ở C có thể khô nóng; cần xét mùa, hướng sườn.', 'C khô nóng nên toàn Việt Nam không có tính ẩm.', 'Một bối cảnh chứng minh xu thế tăng nhiệt nhiều năm.'],
      answer: 1, explanation: 'Mưa cần ẩm và điều kiện nâng/làm lạnh; không khí hạ xuống sườn khuất có thể tạo phơn khô nóng. A là khối khí lạnh riêng; gió đông bắc ở phía nam còn có Tín phong, không mặc định cùng nguồn. Mô hình chưa cho xu thế nhiều năm.',
    },
  },
];
