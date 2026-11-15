import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_7_OCEANIA_ANTARCTICA_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    lessonId: 'geo7-b18', grade: 7, kind: 'evidence', updatedAt: '2026-11-15',
    title: 'Cân đối nước trước khi mở rộng tưới',
    lead: 'Tính lượng nước còn dành được cho tưới sau các nhu cầu đã cho, rồi kiểm tra kế hoạch trong cùng một mùa.',
    sectionIds: ['geo7-b18-sgk-4'],
    syntheticLabel: 'Lưu vực, kế hoạch và số nước đều giả định để luyện cân đối; không phải số liệu hoặc hạn mức thật của Ô-xtrây-li-a. Cùng một mùa, cùng nguồn nước; các khoản không chồng lặp. Mô hình đã gộp tổn thất vào số nước có thể phân bổ, không có nguồn bổ sung; nhu cầu sinh hoạt và phần giữ cho hệ sinh thái đã cố định. Thực tế còn phải đánh giá chất lượng nước, biến động nguồn và nhu cầu theo thời gian.',
    exercise: {
      evidence: ['Nguồn có thể phân bổ trong mùa: 100 nghìn m³.', 'Kế hoạch đề xuất dành 50 nghìn m³ cho tưới; không giảm phần sinh hoạt và hệ sinh thái.'],
      table: {
        title: 'Cân đối cùng mùa giả định · nghìn m³',
        columns: ['Khoản cần xét', 'Lượng nước (nghìn m³)'],
        rows: [['Nguồn có thể phân bổ', '100'], ['Sinh hoạt cần dùng', '40'], ['Giữ cho hệ sinh thái', '20'], ['Tưới theo kế hoạch đề xuất', '50']],
      },
      question: 'Phương án nào phù hợp giới hạn nước của mô hình?',
      options: [
        'Có thể tưới 50 nghìn m³ vì chỉ cần so với nguồn 100 nghìn m³.',
        'Còn tối đa 40 nghìn m³ cho tưới; kế hoạch 50 vượt 10 nghìn m³, cần điều chỉnh.',
        'Còn 60 nghìn m³ cho tưới vì phần hệ sinh thái không cần tính.',
        'Đổi sang thiết bị tiết kiệm thì chắc chắn đủ nước, không cần tính lại nhu cầu.',
      ],
      answer: 1,
      explanation: '100 − 40 − 20 = 40 nghìn m³ còn dành được cho tưới. Kế hoạch 50 vượt 50 − 40 = 10 nghìn m³; tổng đề xuất 40 + 20 + 50 = 110, lớn hơn nguồn 100. Cần giảm nhu cầu tưới trong mô hình, chẳng hạn điều chỉnh diện tích hoặc cây trồng rồi tính lại. Thiết bị tiết kiệm chỉ là một biện pháp có thể xem xét, không tự chứng minh đủ nước hoặc giảm tổng lượng lấy nếu diện tích tăng. Các số là giả định, không phải khuyến nghị phân bổ cho một lưu vực thật.',
    },
  },
  {
    lessonId: 'geo7-b19', grade: 7, kind: 'evidence', updatedAt: '2026-11-15',
    title: 'So băng biển cùng mùa trước khi nhận xét',
    lead: 'Tách chênh lệch giữa hai tháng trong năm khỏi chênh lệch cùng tháng giữa hai năm; giữ đúng đại lượng diện tích.',
    sectionIds: ['geo7-b19-sgk-3', 'geo7-b19-sgk-4'],
    syntheticLabel: 'Năm A/B, vùng biển và mọi giá trị đều giả định theo chu kì mùa kiểu Nam Cực; không phải chuỗi quan trắc thật hoặc số liệu NSIDC. Các số là diện tích băng biển trung bình tháng, cùng vùng và phương pháp ở cả hai năm; không phải phạm vi có băng (extent), độ dày, thể tích hay băng lục địa. Hai năm chưa đủ xác định xu thế khí hậu dài hạn hoặc nguyên nhân biến động.',
    exercise: {
      table: {
        title: 'Diện tích băng biển giả định · triệu km²',
        columns: ['Năm mô hình', 'Tháng 2 (triệu km²)', 'Tháng 9 (triệu km²)'],
        rows: [['A', '3', '15'], ['B', '2', '14']],
      },
      question: 'Kết luận nào so đúng thời điểm và không vượt quá bảng?',
      options: [
        'Từ tháng 2 đến tháng 9 năm A tăng 12 triệu km² nên khí hậu dài hạn chắc chắn lạnh đi.',
        'Tháng 9 năm B giảm 1 triệu km² so với tháng 9 năm A nên khối lượng băng lục địa cũng giảm đúng mức đó.',
        'Tháng 2 năm A và tháng 9 năm B khác nhau 11 triệu km² nên đã loại được tác động của mùa.',
        'Tháng 9 năm B thấp hơn cùng tháng năm A 1 triệu km²; hai năm chưa xác định xu thế khí hậu dài hạn.',
      ],
      answer: 3,
      explanation: 'So cùng tháng 9: 15 − 14 = 1 triệu km², là chênh lệch diện tích băng biển giữa hai năm mô hình. Trong năm A, 15 − 3 = 12 triệu km² lại so hai tháng khác mùa. So cùng tháng giúp hạn chế nhầm chu kì mùa, nhưng hai năm vẫn chưa đủ xác định xu thế khí hậu dài hạn hay nguyên nhân. Bảng không đo độ dày, thể tích, băng lục địa hoặc mực nước biển nên không suy các đại lượng ấy từ diện tích. Cần chuỗi nhiều năm cùng phạm vi, đại lượng và phương pháp.',
    },
  },
];
