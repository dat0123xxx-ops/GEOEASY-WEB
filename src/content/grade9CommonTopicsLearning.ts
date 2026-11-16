import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_9_COMMON_TOPICS_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    lessonId: 'geo9-chude-do-thi', grade: 9, kind: 'evidence', updatedAt: '2026-11-16',
    title: 'Tỉ lệ thành thị cao hơn, số người có lớn hơn?',
    lead: 'Đọc cả dân số thành thị và tổng dân số cùng thời điểm.',
    sectionIds: ['geo9-chude-do-thi-sgk-2'],
    syntheticLabel: 'A/B là hai nhóm dân cư giả định cùng năm N, cùng tiêu chí xác định thành thị và phạm vi thống kê rõ. Không phải dữ liệu quốc gia hoặc đô thị thực. Hai nhóm có tổng dân số khác nhau; bảng chưa đo chất lượng sống.',
    exercise: {
      table: { title: 'Hai nhóm dân cư · giả định', columns: ['Nhóm', 'Dân thành thị (người)', 'Tổng dân số (người)'], rows: [['A', '800', '1000'], ['B', '2700', '5000']] },
      question: 'Nhận xét nào tính đúng và giữ giới hạn dữ kiện?',
      options: [
        'A có tỉ lệ cao hơn nên chắc chắn có nhiều dân thành thị hơn B.',
        'A có tỉ lệ 80%, B có 54%; B vẫn có nhiều dân thành thị hơn, chưa xếp hạng chất lượng sống từ bảng.',
        'A và B cùng tỉ lệ vì đều có dân thành thị.',
        'B có 2700 người nên tỉ lệ thành thị là 2700%.',
      ],
      answer: 1,
      explanation: 'A: 800/1000 × 100% = 80%; B: 2700/5000 × 100% = 54%. A cao hơn về tỉ lệ nhưng B có 2700 người thành thị, nhiều hơn 800 của A. Quy mô tính bằng người khác tỉ lệ trong tổng dân số. Muốn so đời sống hoặc tác động đô thị hoá cần thêm việc làm, nhà ở, hạ tầng, dịch vụ và cách xác định đô thị.',
    },
  },
  {
    lessonId: 'geo9-chude-87', grade: 9, kind: 'evidence', updatedAt: '2026-11-16',
    title: 'Hai trạm, hai trung bình theo thập kỉ',
    lead: 'Tính mức chênh và giữ đúng phạm vi của quan trắc.',
    sectionIds: ['geo9-chude-87-sgk-2'],
    syntheticLabel: 'Số liệu SGK tr.227, bảng 1: nhiệt độ trung bình năm theo thập kỉ của hai trạm, chỉ lấy hai mốc đầu/cuối. Tên Thái Bình và Cần Thơ là tên trạm trong tài liệu, không thay bằng trung bình toàn châu thổ hoặc nhiệt độ từng ngày. Đây không phải dự báo hoặc quan trắc năm hiện tại.',
    exercise: {
      table: { title: 'Trung bình năm theo thập kỉ · SGK, °C', columns: ['Trạm', '1961–1970 (°C)', '2011–2020 (°C)'], rows: [['Thái Bình', '23,2', '24,0'], ['Cần Thơ', '26,5', '27,6']] },
      question: 'Kết luận nào đúng với bảng đã trích?',
      options: [
        'Mọi ngày ở hai châu thổ đều nóng hơn đúng 1,1°C.',
        'Bảng đã dự báo chính xác nhiệt độ năm sau tại từng ngôi nhà.',
        'Chênh hai trung bình là 0,8°C ở Thái Bình và 1,1°C ở Cần Thơ; chưa đại diện mọi nơi hoặc từng ngày.',
        'Có hai trạm là đủ xác định khí hậu là nguyên nhân duy nhất làm chợ nổi thay đổi.',
      ],
      answer: 2,
      explanation: 'Thái Bình: 24,0 − 23,2 = 0,8°C; Cần Thơ: 27,6 − 26,5 = 1,1°C. Đây là mức chênh giữa hai trung bình thập kỉ của từng trạm. Không suy mọi nơi hay mọi ngày đổi đúng mức đó, hoặc tự quy mọi thay đổi văn hoá/sinh kế cho khí hậu. Cần thêm chuỗi dữ liệu, nguồn nước, giao thông, thị trường và thông tin từ người thực hành để giải thích một trường hợp cụ thể.',
      notebook: { title: 'Phiếu liên hệ khí hậu, sinh kế và văn hoá', fields: [
        { label: 'Nguồn và phạm vi dữ kiện', hint: 'Ghi trạm/địa bàn, chỉ tiêu, đơn vị và thời kì; tách quan trắc với kịch bản.' },
        { label: 'Nhận xét có bằng chứng', hint: 'Tính mức chênh đúng đơn vị và nêu điều bảng cho biết.' },
        { label: 'Liên hệ cần tìm hiểu', hint: 'Chọn một sinh kế hoặc thực hành văn hoá; nêu giả thuyết và hỏi người thực hành, không suy nguyên nhân từ riêng hai số nhiệt độ.' },
        { label: 'Ứng phó và điều kiện', hint: 'Xét môi trường, sinh kế, truyền dạy và cộng đồng; ghi dữ kiện còn cần trước khi chọn giải pháp.' },
      ] },
    },
  },
  {
    lessonId: 'geo9-chude-88', grade: 9, kind: 'evidence', updatedAt: '2026-11-16',
    title: 'Đọc lại điểm bắt đầu của mũi tên',
    lead: 'Kiểm tra căn cứ của một sơ đồ trước khi dùng để kết luận pháp lí.',
    sectionIds: ['geo9-chude-88-sgk-1', 'geo9-chude-88-sgk-2'],
    syntheticLabel: 'Học liệu bổ trợ; tình huống và sơ đồ được mô tả là giả định, không có toạ độ thực. Không phải hải đồ, bản đồ phân định hoặc một chủ đề chung mới của SGK. Đường cơ sở và đường bờ là hai khái niệm cần phân biệt.',
    exercise: {
      evidence: ['Một sơ đồ không rõ nguồn ghi “lãnh hải 12 hải lí”, nhưng mũi tên bắt đầu từ đường bờ.', 'Sơ đồ không cho nguồn đường cơ sở hoặc thông tin phân định liên quan.'],
      question: 'Cách kiểm tra nào phù hợp?',
      options: [
        'Đối chiếu đường cơ sở được công bố và tài liệu liên quan; mũi tên từ đường bờ chưa đủ chứng minh đúng phạm vi lãnh hải.',
        'Cứ có chữ 12 hải lí thì mọi nét vẽ đều là ranh giới chính thức.',
        'Đường cơ sở luôn đồng nhất đường bờ nên không cần đọc nguồn.',
        'Vẽ thêm vòng tròn 200 hải lí là tự giải quyết được mọi chồng lấn.',
      ],
      answer: 0,
      explanation: 'Theo Luật Biển Việt Nam Điều 8–12, đường cơ sở được công bố là căn cứ tính chiều rộng lãnh hải. Cần kiểm nguồn, chú giải và điểm bắt đầu đo; không tự thay đường cơ sở bằng đường bờ hoặc lấy hình minh hoạ làm đường phân định. Mô tả giả định chỉ giúp nhận lỗi đọc hình, không xác lập ranh giới ở một vị trí thực.',
    },
  },
];
