import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_7_SOUTH_AMERICA_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    lessonId: 'geo7-b16', grade: 7, kind: 'evidence', updatedAt: '2026-11-14',
    title: 'Đọc nhiệt độ theo độ cao, giữ đúng giới hạn',
    lead: 'So sánh ba điểm trên một sườn núi giả định; tính chênh lệch độ cao và nhiệt độ trước khi nhận xét xu hướng.',
    sectionIds: ['geo7-b16-sgk-3'],
    syntheticLabel: 'P/Q/R và nhiệt độ đều giả định trên cùng một sườn núi kiểu An-đét, cùng vĩ độ và cùng kì quan sát mô hình. Không phải trạm khí hậu, ngưỡng đai thực vật hoặc số liệu của hình sườn đông Pê-ru trong SGK. Mức giảm trong bảng không phải quy tắc nhiệt độ cố định cho mọi nơi.',
    exercise: {
      table: {
        title: 'Ba điểm giả định · cùng sườn và kì quan sát',
        columns: ['Điểm', 'Độ cao (m)', 'Nhiệt độ trung bình kì mô hình (°C)'],
        rows: [['P', '500', '26'], ['Q', '2000', '17'], ['R', '3500', '8']],
      },
      question: 'Từ P đến R, nhận xét nào tính đúng và không vượt quá dữ kiện?',
      options: [
        'Độ cao giảm 3 000 m nên nhiệt độ tăng 18°C.',
        'Mỗi độ cao trong bảng xác định chắc chắn cùng một loài cây ở mọi sườn An-đét.',
        'Độ cao tăng 3 000 m, nhiệt độ giảm 18°C; chưa đủ để xác định đai thực vật thật.',
        'Mức giảm trong bảng là quy luật bất biến, không cần xét độ ẩm hoặc vĩ độ.',
      ],
      answer: 2,
      explanation: '3 500 − 500 = 3 000 m; 26 − 8 = 18°C. Trong mô hình, điểm cao hơn có nhiệt độ thấp hơn. Muốn kết luận đai hoặc loài cây thật cần thêm độ ẩm, đất, hướng sườn, vĩ độ và quan sát thực vật. Hình SGK mô tả riêng sườn đông qua Pê-ru; các sườn và vĩ độ khác có thể có ranh giới, thành phần thực vật khác. Không biến chênh lệch của ba điểm giả định thành mức giảm nhiệt cố định.',
    },
  },
  {
    lessonId: 'geo7-b17', grade: 7, kind: 'evidence', updatedAt: '2026-11-14',
    title: 'Rừng giảm chung khác với từng chuyển đổi',
    lead: 'Đọc theo hàng và cột để theo dõi cùng những khoảnh đất qua hai thời điểm; tách phần chuyển ra, chuyển vào và mức thay đổi chung.',
    sectionIds: ['geo7-b17-sgk-2'],
    syntheticLabel: 'Vùng 1 000 ha, hai thời điểm T1/T2 và các số đều giả định để học đọc bảng. Cùng phạm vi, cùng mùa, cùng cách phân loại; mỗi khoảnh được theo dõi từ T1 sang T2, các ô không chồng lặp và bao phủ toàn vùng. Nhãn “rừng/không rừng” theo quy ước mô hình, không phải định nghĩa kiểm kê chính thức hoặc số liệu thật của A-ma-dôn. Bảng chưa có nguyên nhân, tuổi rừng, loài hoặc chất lượng phục hồi.',
    exercise: {
      evidence: ['Mỗi hàng bắt đầu từ lớp phủ ở T1; mỗi cột cho biết lớp phủ của cùng khoảnh đất ở T2.', 'Ô ở hàng rừng T1 và cột không rừng T2 là phần chuyển từ rừng sang không rừng; chiều ngược lại đọc ở ô đối diện.'],
      table: {
        title: 'Theo dõi chuyển đổi lớp phủ giả định · diện tích ha',
        columns: ['Lớp phủ ở T1', 'T2: rừng (ha)', 'T2: không rừng (ha)'],
        rows: [['Rừng ở T1', '700', '100'], ['Không rừng ở T1', '50', '150']],
      },
      question: 'Nhận xét nào đọc đúng phần chuyển đổi và giới hạn của bảng?',
      options: [
        'Không có nơi nào chuyển từ không rừng sang rừng vì diện tích chung vẫn giảm.',
        'Mọi 100 ha chuyển khỏi rừng đều do cùng một hoạt động; bảng đã chứng minh nguyên nhân.',
        'Có 50 ha chuyển sang rừng nên toàn bộ đa dạng sinh học của rừng cũ đã trở lại ngay.',
        'Có 100 ha chuyển khỏi rừng và 50 ha chuyển sang rừng; diện tích rừng giảm chung 50 ha, chưa biết nguyên nhân hay chất lượng.',
      ],
      answer: 3,
      explanation: 'T1 có 700 + 100 = 800 ha rừng; T2 có 700 + 50 = 750 ha. Có 100 ha chuyển rừng → không rừng và 50 ha theo chiều ngược lại, nên giảm chung 800 − 750 = 50 ha. Mức giảm chung nhỏ hơn phần chuyển khỏi rừng vì có chuyển vào. Bảng theo dõi được vị trí chuyển lớp nhưng chưa cho tác nhân, tuổi, loài hay chức năng sinh thái; không thể quy một nguyên nhân hoặc coi nhãn rừng mới là đã phục hồi đủ chất lượng rừng cũ.',
    },
  },
];
