import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_9_AGRICULTURE_INDUSTRY_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    lessonId: 'geo9-b05', grade: 9, kind: 'evidence', updatedAt: '2026-11-16',
    title: 'Năng suất thấp hơn, sản lượng vẫn cao hơn?',
    lead: 'Tính sản lượng từ diện tích và năng suất rồi nêu điều bảng chưa cho biết.',
    sectionIds: ['geo9-b05-sgk-2'],
    syntheticLabel: 'A/B là hai vùng trồng cùng một loại cây trong một vụ giả định, cùng đơn vị thống kê. Diện tích là diện tích thu hoạch; năng suất tính theo tấn trên mỗi ha thu hoạch. Chưa có giá bán, chi phí hoặc dữ liệu tác động môi trường; đây không phải thống kê địa phương thực.',
    exercise: {
      table: {
        title: 'Diện tích và năng suất · giả định',
        columns: ['Vùng', 'Diện tích thu hoạch (ha)', 'Năng suất (tấn/ha)'],
        rows: [['A', '10', '6'], ['B', '15', '5']],
      },
      question: 'Kết luận nào tính đúng và giữ giới hạn dữ liệu?',
      options: [
        'B có năng suất thấp hơn nên chắc chắn có sản lượng thấp hơn A.',
        'A đạt 60 tấn, B đạt 75 tấn; B có sản lượng cao hơn nhưng chưa đủ căn cứ kết luận hiệu quả kinh tế cao hơn.',
        'A đạt 16 tấn vì cộng 10 ha với 6 tấn/ha.',
        'B đạt 75 tấn nên chắc chắn có lợi nhuận cao hơn và ít tác động môi trường hơn.',
      ],
      answer: 1,
      explanation: 'Sản lượng = diện tích thu hoạch × năng suất: A = 10 × 6 = 60 tấn; B = 15 × 5 = 75 tấn. B cao hơn 15 tấn dù mỗi ha thu ít hơn 1 tấn, vì diện tích lớn hơn. Năng suất, sản lượng và hiệu quả kinh tế là các chỉ tiêu khác nhau; muốn xét hiệu quả còn cần giá bán, chi phí và điều kiện tài nguyên, môi trường.',
    },
  },
  {
    lessonId: 'geo9-b06', grade: 9, kind: 'evidence', updatedAt: '2026-11-16',
    title: 'Tổng diện tích rừng tăng cho biết điều gì?',
    lead: 'Đọc riêng rừng tự nhiên và rừng trồng trước khi nhận xét tổng.',
    sectionIds: ['geo9-b06-sgk-1'],
    syntheticLabel: 'Hai mốc giả định cùng địa bàn, ranh giới, tiêu chí và cách đo. Rừng tự nhiên và rừng trồng là hai nhóm theo nguồn gốc, không chồng lặp trong bảng. Diện tích không tự thể hiện chất lượng, đa dạng sinh học hoặc từng chức năng rừng; không phải số liệu Việt Nam.',
    exercise: {
      table: {
        title: 'Diện tích theo nguồn gốc · nghìn ha, giả định',
        columns: ['Mốc', 'Rừng tự nhiên (nghìn ha)', 'Rừng trồng (nghìn ha)'],
        rows: [['1', '8', '2'], ['2', '7', '5']],
      },
      question: 'Nhận xét nào được bảng trực tiếp chứng minh?',
      options: [
        'Tổng tăng từ 10 lên 12 nghìn ha, nhưng rừng tự nhiên giảm 1 nghìn ha; chưa biết chất lượng rừng.',
        'Tổng tăng nên rừng tự nhiên chắc chắn tăng 2 nghìn ha.',
        'Rừng trồng tăng nên mọi chức năng và đa dạng sinh học đã được khôi phục hoàn toàn.',
        'Hai nhóm theo nguồn gốc chính là hai nhóm rừng sản xuất và rừng phòng hộ.',
      ],
      answer: 0,
      explanation: 'Mốc 1: 8 + 2 = 10 nghìn ha; mốc 2: 7 + 5 = 12 nghìn ha. Tổng tăng 2 nghìn ha trong khi rừng tự nhiên giảm 1 và rừng trồng tăng 3 nghìn ha. Không dùng mức tăng tổng để suy ra từng nhóm đều tăng hoặc hệ sinh thái được phục hồi đầy đủ. Phân loại theo nguồn gốc khác phân loại theo mục đích sử dụng: sản xuất, phòng hộ, đặc dụng.',
    },
  },
  {
    lessonId: 'geo9-b07', grade: 9, kind: 'evidence', updatedAt: '2026-11-16',
    title: 'Từ dữ kiện đến báo cáo mô hình nông nghiệp',
    lead: 'So sánh chênh lệch thu–chi và lượng nước, rồi ghi nhận xét có điều kiện.',
    sectionIds: ['geo9-b07-sgk-1', 'geo9-b07-sgk-2', 'geo9-b07-sgk-3'],
    syntheticLabel: 'Dữ liệu giả định dùng lại ví dụ A/B của cụm ôn tập, cùng diện tích và một vụ. Tổng chi phí đã gồm các khoản được xét trong bảng; chưa có dữ liệu biến động giá, dịch bệnh hoặc khả năng áp dụng nơi khác. Không coi ghi nháp là kết quả khảo sát thực tế.',
    exercise: {
      table: {
        title: 'Hai mô hình cùng diện tích và một vụ · giả định',
        columns: ['Mô hình', 'Doanh thu (triệu đồng)', 'Tổng chi phí (triệu đồng)', 'Nước (m³)'],
        rows: [['A', '600', '400', '800'], ['B', '630', '420', '600']],
      },
      question: 'Kết luận nào phù hợp để đưa vào báo cáo từ bảng này?',
      options: [
        'B có doanh thu 630 triệu đồng nên chênh lệch thu–chi cũng là 630 triệu đồng.',
        'B dùng 600 m³, tức giảm 75% lượng nước so với A.',
        'B có chênh lệch thu–chi cao hơn A 10 triệu đồng và dùng ít hơn 25% nước; cần thêm dữ kiện trước khi khuyến nghị áp dụng nơi khác.',
        'B chắc chắn tốt nhất ở mọi nơi vì chỉ cần so lượng nước trong một vụ.',
      ],
      answer: 2,
      explanation: 'A: 600 − 400 = 200 triệu đồng; B: 630 − 420 = 210 triệu đồng, cao hơn 10 triệu đồng trong phạm vi chi phí đã xét. Lượng nước giảm (800 − 600)/800 × 100% = 25%; 600/800 = 75% là phần còn lại. Kết quả một vụ chưa chứng minh khả năng áp dụng rộng; cần đối chiếu vốn, đất, nước, kĩ thuật, giá, dịch bệnh và thị trường. Chưa tự gọi đây là lợi nhuận sau mọi khoản ngoài bảng.',
      notebook: {
        title: 'Phiếu chuẩn bị báo cáo của em',
        fields: [
          { label: 'Mô hình, nguồn và phạm vi', hint: 'Chọn mô hình; ghi nguồn, năm, địa bàn, diện tích, vụ và đơn vị. Nếu dùng bảng trên, ghi rõ giả định.' },
          { label: 'Sản phẩm, công nghệ và phép tính', hint: 'Nêu sản phẩm/công nghệ có nguồn; tách doanh thu, chi phí, chênh lệch thu–chi; ghi mẫu số khi tính phần trăm.' },
          { label: 'Ý nghĩa có bằng chứng', hint: 'Nêu kết quả kinh tế, xã hội hoặc môi trường mà dữ kiện thực sự hỗ trợ; không suy từ một chỉ tiêu ra mọi mặt.' },
          { label: 'Giới hạn và điều kiện áp dụng', hint: 'Ghi điều chưa biết, rủi ro và dữ kiện cần bổ sung; không trình bày ví dụ giả định như khảo sát đã thực hiện.' },
        ],
      },
    },
  },
  {
    lessonId: 'geo9-b08', grade: 9, kind: 'evidence', updatedAt: '2026-11-16',
    title: 'Tiết kiệm mỗi sản phẩm, tổng điện có giảm?',
    lead: 'Tính điện trên mỗi sản phẩm và điện của toàn bộ sản lượng ở hai kì.',
    sectionIds: ['geo9-b08-sgk-3'],
    syntheticLabel: 'Hai kì giả định của cùng cơ sở, cùng loại và quy cách sản phẩm, cùng phạm vi tính điện. Bảng chỉ xét điện sử dụng trong sản xuất, không đo toàn bộ tài nguyên hoặc phát thải vòng đời. Chưa có cơ cấu nguồn điện để quy đổi phát thải; không phải kết quả một nhà máy thực.',
    exercise: {
      table: {
        title: 'Sản lượng và điện trên mỗi sản phẩm · giả định',
        columns: ['Kì', 'Sản lượng (sản phẩm)', 'Điện mỗi sản phẩm (kWh/sản phẩm)'],
        rows: [['1', '100', '10'], ['2', '150', '8']],
      },
      question: 'Sau đổi mới công nghệ và tăng sản lượng, nhận xét nào đúng?',
      options: [
        'Điện mỗi sản phẩm giảm 20% nên tổng điện chắc chắn giảm 20%.',
        '8 kWh/sản phẩm chính là tổng điện của cả cơ sở ở kì 2.',
        'Tổng điện tăng nên công nghệ chắc chắn không tiết kiệm điện trên mỗi sản phẩm.',
        'Điện mỗi sản phẩm giảm 20%, nhưng tổng điện tăng từ 1000 lên 1200 kWh; chưa tính được phát thải chỉ từ bảng.',
      ],
      answer: 3,
      explanation: 'Kì 1: 100 × 10 = 1000 kWh; kì 2: 150 × 8 = 1200 kWh. Điện mỗi sản phẩm giảm (10 − 8)/10 × 100% = 20%, còn tổng điện tăng (1200 − 1000)/1000 × 100% = 20% do sản lượng tăng. Đánh giá công nghiệp xanh cần xem cả hiệu quả từng sản phẩm và tổng mức sử dụng, cùng chất thải và các tác động khác; chưa suy được lượng phát thải nếu thiếu thông tin nguồn điện và phạm vi tính.',
    },
  },
];
