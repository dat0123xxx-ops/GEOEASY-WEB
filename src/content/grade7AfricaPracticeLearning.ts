import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_7_AFRICA_PRACTICE_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    lessonId: 'geo7-b11', grade: 7, kind: 'evidence', updatedAt: '2026-11-14',
    title: 'Một môi trường, một cách bảo vệ phù hợp',
    lead: 'Đọc bốn tình huống và chọn cách kết hợp biện pháp có căn cứ từ điều kiện đất, lớp phủ và nước.',
    sectionIds: ['geo7-b11-sgk-1', 'geo7-b11-sgk-2', 'geo7-b11-sgk-3', 'geo7-b11-sgk-4'],
    syntheticLabel: 'Bốn tình huống giả định để luyện suy luận, không phải số đo hay đánh giá một địa phương thực. Các dấu hiệu chỉ định hướng việc cần kiểm tra; chưa đủ để chốt quy mô đàn, lượng nước khai thác hoặc kế hoạch trồng cây.',
    exercise: {
      table: {
        title: 'Bốn tình huống giả định theo môi trường',
        columns: ['Môi trường', 'Dấu hiệu quan sát trong tình huống'],
        rows: [
          ['Xích đạo', 'Đất dốc mất lớp phủ, mưa lớn làm đất trôi xuống chân dốc'],
          ['Nhiệt đới', 'Bãi chăn được dùng lại khi đồng cỏ chưa kịp phục hồi'],
          ['Hoang mạc', 'Mực nước giếng ở ốc đảo tiếp tục giảm qua các lần theo dõi'],
          ['Cận nhiệt', 'Vườn cây thiếu nước vào mùa hạ khô'],
        ],
      },
      evidence: ['So sánh biện pháp với đúng dấu hiệu của từng hàng, rồi nêu điều phải theo dõi tiếp.', 'Khai thác và bảo vệ cần phù hợp nguồn lực, quyền tiếp cận và sinh kế của cộng đồng.'],
      question: 'Phương án nào phù hợp với cả bốn tình huống?',
      options: [
        'Tăng chăn thả ở mọi nơi và coi giếng sâu là nguồn nước không có giới hạn.',
        'Trồng cùng một loài cây thật dày ở mọi môi trường, bỏ qua nguồn nước.',
        'Giữ lớp phủ; điều chỉnh chăn thả; theo dõi nguồn nước và dùng nước phù hợp mùa khô.',
        'Chỉ tăng khai thác khoáng sản để tự giải quyết mọi dấu hiệu về đất và nước.',
      ],
      answer: 2,
      explanation: 'Đất dốc cần bảo vệ lớp phủ; đồng cỏ cần thời gian phục hồi và điều chỉnh áp lực chăn thả; ốc đảo cần kiểm tra nguồn và mức khai thác nước; vườn cận nhiệt cần cân đối nước mùa khô. Trước khi mở rộng, phải có thêm dữ liệu từng nơi. Trồng cây cũng cần phù hợp loài, đất và cân bằng nước; cộng đồng tham gia lựa chọn cách thực hiện.',
    },
  },
  {
    lessonId: 'geo7-b12', grade: 7, kind: 'evidence', updatedAt: '2026-11-14',
    title: 'Ba mốc lịch sử, ba sự kiện khác nhau',
    lead: 'Đối chiếu mốc cộng hoà, cuộc bầu cử và lễ nhậm chức; sau đó phác thảo báo cáo lịch sử có nguồn.',
    sectionIds: ['geo7-b12-sgk-1', 'geo7-b12-sgk-2', 'geo7-b12-sgk-3'],
    syntheticLabel: 'Bảng chọn lọc mốc lịch sử đã đối chiếu với tư liệu Chính phủ và Phủ Tổng thống Nam Phi, không phải dữ liệu giả định hay dòng thời gian đầy đủ. Nguồn được liên kết ở phần kiến thức. Ngày diễn ra sự kiện cần được phân biệt với ngày viết hoặc đăng tài liệu.',
    exercise: {
      table: {
        title: 'Các mốc để đối chiếu khi chuẩn bị báo cáo',
        columns: ['Mốc thời gian', 'Sự kiện', 'Điều cần phân biệt'],
        rows: [
          ['31/5/1961', 'Nam Phi trở thành nước cộng hoà', 'Chế độ phân biệt chủng tộc vẫn tồn tại'],
          ['Tháng 4/1994', 'Tổng tuyển cử dân chủ đầu tiên không phân biệt chủng tộc', 'Mốc 27/4 nhắc cuộc bầu cử, khác lễ nhậm chức'],
          ['10/5/1994', 'Nelson Mandela nhậm chức tổng thống', 'Diễn ra sau cuộc bầu cử tháng 4'],
        ],
      },
      question: 'Nhận xét nào đúng với trình tự và phạm vi của bảng?',
      options: [
        'Nam Phi thành nước cộng hoà nên mọi quyền chính trị đã bình đẳng từ năm 1961.',
        'Lễ nhậm chức ngày 10/5 là cùng một sự kiện và cùng ngày với mốc bầu cử 27/4.',
        'Một bảng mốc chính trị đủ chứng minh mọi bất bình đẳng kinh tế đã biến mất.',
        'Mốc cộng hoà năm 1961 khác bước chuyển dân chủ năm 1994; nhậm chức 10/5 diễn ra sau bầu cử tháng 4.',
      ],
      answer: 3,
      explanation: 'Bảng tách ba sự kiện: cộng hoà 31/5/1961, tổng tuyển cử tháng 4/1994 và lễ nhậm chức 10/5/1994. Năm 1961 vẫn trong thời kì phân biệt chủng tộc. Bước chuyển năm 1994 mở rộng quyền chính trị; bảng không tự chứng minh mọi bất bình đẳng kinh tế–xã hội đã được giải quyết ngay. Khi viết báo cáo, gắn từng mốc với nguồn và giải thích ý nghĩa theo bằng chứng.',
      notebook: {
        title: 'Phác thảo báo cáo về sự kiện em chọn',
        fields: [
          { label: 'Nội dung, câu hỏi và thời gian', hint: 'Chọn một trong ba gợi ý SGK; ghi câu hỏi và khoảng thời gian cần tìm hiểu.' },
          { label: 'Phiếu tư liệu đối chiếu', hint: 'Ghi tác giả/đơn vị, tên, URL/nơi xuất bản, ngày đọc; tách ngày sự kiện với ngày viết/đăng tài liệu.' },
          { label: 'Dòng thời gian và nhân vật', hint: 'Ghi vài mốc trước–trong–sau sự kiện, nhân vật liên quan và nguồn cạnh mỗi mốc.' },
          { label: 'Ý nghĩa, đề cương và điều cần bổ sung', hint: 'Phác mở đầu → diễn biến/nhân vật → kết luận; nối nhận xét với bằng chứng, ghi điều chưa đủ nguồn. Chép ra vở trước khi rời trang.' },
        ],
      },
    },
  },
];
