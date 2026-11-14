import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_7_NORTH_AMERICA_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    lessonId: 'geo7-b13', grade: 7, kind: 'evidence', updatedAt: '2026-11-14',
    title: 'Qua Xích đạo: cộng hay trừ vĩ độ?',
    lead: 'Đọc hai mốc đất liền gần đúng của SGK, tính khoảng trải bắc–nam và giữ đúng đơn vị góc.',
    sectionIds: ['geo7-b13-sgk-1', 'geo7-b13-sgk-2'],
    syntheticLabel: 'Hai mốc vĩ độ gần đúng được đối chiếu SGK trang 139; đây là dữ kiện địa lí khái quát, không phải điểm giả định hoặc toạ độ đầy đủ. Bảng không tính các đảo, cự li đường biển hay độ dài bờ biển; B là Bắc, N là Nam theo cách ghi tiếng Việt.',
    exercise: {
      evidence: [
        'Hai đầu đất liền nằm ở hai phía Xích đạo, nên khoảng trải theo vĩ độ đi qua mốc 0°.',
        'Chuyến đi năm 1492 của Cô-lôm-bô vượt Đại Tây Dương từ châu Âu tới Ca-ri-bê; nơi đến đã có cư dân bản địa.',
      ],
      table: {
        title: 'Mốc gần đúng của phần đất liền châu Mỹ · theo SGK',
        columns: ['Đầu đất liền', 'Vĩ độ gần đúng', 'Phía so với Xích đạo'],
        rows: [['Phía bắc', '72°B', 'Bắc'], ['Phía nam', '54°N', 'Nam']],
      },
      question: 'Kết luận nào đọc đúng cả vị trí và đơn vị?',
      options: [
        'Khoảng trải là 126° vĩ độ; hành trình năm 1492 vượt Đại Tây Dương tới nơi đã có cư dân.',
        'Khoảng trải là 18° vĩ độ vì luôn lấy số lớn trừ số nhỏ, dù khác bán cầu.',
        'Khoảng trải là 126 km vì mọi góc trên bản đồ cũng là độ dài thực tế.',
        'Bảng chứng minh châu Mỹ chỉ bắt đầu có người sinh sống từ năm 1492.',
      ],
      answer: 0,
      explanation: 'Từ 72°B tới Xích đạo là 72°, rồi từ Xích đạo tới 54°N là 54°: tổng 126° vĩ độ. Trừ 72 − 54 bỏ mất việc hai điểm khác bán cầu. Đơn vị ở đây là độ, chưa phải km và không đo hải trình. Dữ kiện về năm 1492 cho biết một chuyến đi qua Đại Tây Dương, không phủ nhận cư dân bản địa hoặc các tiếp xúc Bắc Âu trước đó.',
    },
  },
  {
    lessonId: 'geo7-b14', grade: 7, kind: 'evidence', updatedAt: '2026-11-14',
    title: 'Hai sườn núi, cùng vĩ độ và độ cao',
    lead: 'Đọc hướng gió đã cho, tính chênh lệch mưa và nhận ra điều chưa thể kết luận về khí hậu hoặc kiểu rừng.',
    sectionIds: ['geo7-b14-sgk-1', 'geo7-b14-sgk-2', 'geo7-b14-sgk-4'],
    syntheticLabel: 'P/Q là hai điểm giả định cùng vĩ độ, cùng độ cao 500 m, ở hai sườn một dãy núi kiểu Coóc-đi-e. Giả sử luồng khí đủ ẩm chủ yếu đi từ tây sang đông trong thời gian khảo sát. Mưa là tổng của một năm mô hình, không phải số liệu trạm thật, chuẩn khí hậu dài hạn hoặc quy luật mọi sườn tây luôn ẩm.',
    exercise: {
      table: {
        title: 'Hai điểm giả định · cùng một năm mô hình',
        columns: ['Điểm', 'Vị trí theo gió đã cho', 'Độ cao (m)', 'Tổng mưa năm (mm)'],
        rows: [['P', 'Sườn tây, đón gió', '500', '1800'], ['Q', 'Sườn đông, khuất gió', '500', '400']],
      },
      question: 'Kết luận nào phù hợp với bảng và điều kiện mô hình?',
      options: [
        'Q ít mưa hơn chỉ vì Q cao hơn P, dù bảng ghi cùng độ cao.',
        'P nhiều hơn Q 1 400 mm; sự nâng khí ẩm ở sườn đón gió phù hợp với kết quả, chưa đủ để xác định kiểu rừng thật.',
        'Hai điểm cùng vĩ độ nên bắt buộc phải có lượng mưa bằng nhau.',
        'Một năm mô hình chứng minh mọi sườn phía đông Bắc Mỹ đều là hoang mạc.',
      ],
      answer: 1,
      explanation: '1 800 − 400 = 1 400 mm. Độ cao và vĩ độ đã giữ giống nhau, còn vị trí đón/khuất gió khác nhau. Khí đủ ẩm bị nâng lên có thể tạo mây mưa; đó là một cơ chế phù hợp, không phải chứng minh chỉ địa hình quyết định mọi khác biệt. Cần chuỗi khí hậu nhiều năm, nhiệt độ, đất và quan sát lớp phủ trước khi xác định kiểu rừng thực tế. Nếu hướng gió đổi, cách gọi đón/khuất gió phải xét lại.',
    },
  },
  {
    lessonId: 'geo7-b15', grade: 7, kind: 'evidence', updatedAt: '2026-11-14',
    title: 'Cùng tỉ lệ đô thị, có cùng số dân đô thị?',
    lead: 'Tính tỉ lệ từ số dân đô thị và tổng dân số; phân biệt mức ở một năm với tốc độ biến đổi qua thời gian.',
    sectionIds: ['geo7-b15-sgk-1'],
    syntheticLabel: 'P/Q và các số dân đều giả định, cùng một năm, cùng đơn vị triệu người và cùng cách xác định đô thị trong mô hình. Không phải số liệu quốc gia, số SGK năm 2020 hay vùng đô thị thật. Bảng chưa có mốc năm trước, diện tích, thu nhập hoặc chất lượng môi trường.',
    exercise: {
      table: {
        title: 'Hai địa bàn giả định · cùng năm · triệu người',
        columns: ['Địa bàn', 'Tổng dân số (triệu người)', 'Dân số đô thị (triệu người)'],
        rows: [['P', '10', '8'], ['Q', '3', '2,4']],
      },
      question: 'Nhận xét nào tính đúng và giữ đúng phạm vi kết luận?',
      options: [
        'P có 8% dân đô thị vì số dân đô thị là 8 triệu người.',
        'Cùng tỉ lệ dân đô thị thì P và Q bắt buộc có cùng số người sống ở đô thị.',
        'P và Q đều có 80% dân đô thị, nhưng P có số dân đô thị lớn hơn; chưa biết tốc độ đô thị hoá.',
        'P có nhiều dân đô thị hơn nên chắc chắn có thu nhập cao hơn và không ô nhiễm.',
      ],
      answer: 2,
      explanation: 'P: 8 ÷ 10 × 100 = 80%; Q: 2,4 ÷ 3 × 100 = 80%. Cùng tỉ lệ nhưng P có 8 triệu người đô thị, nhiều hơn 2,4 triệu ở Q. Đây là mức của cùng một năm; muốn biết tốc độ phải có thêm mốc thời gian với định nghĩa và phạm vi nhất quán. Bảng chưa cho biết thu nhập, chất lượng môi trường hoặc hiệu quả sử dụng tài nguyên.',
    },
  },
];
