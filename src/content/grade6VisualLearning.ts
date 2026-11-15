import type { VisualExercise, VisualLessonKind, VisualLessonSpec } from '../types/visualLearning';

type Grade6VisualEntry = {
  lesson: number;
  sections: number[];
  title: string;
  lead: string;
  kind?: VisualLessonKind;
  label?: string;
  exercise: VisualExercise;
};

const entries: Grade6VisualEntry[] = [
  {
    lesson: 0, sections: [1, 2, 3],
    title: 'Từ quan sát đến câu hỏi địa lí',
    lead: 'Đọc hai ghi chép, phân biệt điều đã thấy với nguyên nhân cần tìm hiểu rồi lập phiếu quan sát của em.',
    label: 'Địa điểm A và ghi chép là giả định để luyện đọc bằng chứng; không phải báo cáo ngập, dự báo thời tiết hoặc chỉ dẫn đi đường hiện tại. Hai thời điểm chưa đủ để kết luận quy luật hay nguyên nhân.',
    exercise: {
      table: {
        title: 'Hai ghi chép tại cùng một đoạn đường A · dữ kiện giả định',
        columns: ['Lần quan sát', 'Thời điểm', 'Điều ghi nhận'],
        rows: [
          ['1', '07:00, ngày thứ nhất', 'Mặt đường khô tại lúc quan sát'],
          ['2', '07:00, ngày thứ hai', 'Có nước đọng tại một chỗ trũng'],
        ],
      },
      evidence: ['Chưa có số đo lượng mưa, thông tin thoát nước hoặc ghi chép ở những giờ khác.'],
      question: 'Nhận xét nào có căn cứ và nêu đúng điều cần tìm hiểu thêm?',
      options: [
        'Đường A chắc chắn bị ngập quanh năm vì lần thứ hai có nước đọng.',
        'Chỗ trũng có nước lúc 07:00 ngày thứ hai; cần thêm dữ kiện để giải thích nguyên nhân.',
        'Nguyên nhân duy nhất là mưa lớn, dù chưa có thông tin về mưa.',
        'Mọi đường trong khu vực đều có nước vì đã quan sát được đường A.',
      ],
      answer: 1,
      explanation: 'Ghi chép chỉ cho thấy nước đọng tại một chỗ và một thời điểm của ngày thứ hai. Chưa biết tình trạng ở giờ, ngày hoặc đường khác, cũng chưa biết nguyên nhân. Có thể tìm thêm thông tin mưa và thoát nước đúng nơi, đúng lúc để kiểm chứng; không coi giả thuyết là kết luận. Bảng giả định này không cho biết đường ngoài đời hiện có đi được hay không.',
      notebook: {
        title: 'Phiếu quan sát và câu hỏi của em',
        fields: [
          {label: 'Nơi, thời điểm và nguồn', hint: 'Ghi địa điểm, ngày giờ; quan sát từ nơi an toàn hoặc ghi nguồn, ngày chụp của ảnh.'},
          {label: 'Dấu hiệu đã quan sát', hint: 'Ghi điều nhìn thấy, tách khỏi suy đoán. Nếu có số đo, ghi đơn vị.'},
          {label: 'Câu hỏi muốn giải thích', hint: 'Đặt một câu hỏi ở đâu, như thế nào hoặc vì sao từ dấu hiệu đã ghi.'},
          {label: 'Bằng chứng cần tìm thêm', hint: 'Chọn bản đồ, ảnh, bảng số liệu hoặc ghi chép phù hợp; nêu điều chưa đủ căn cứ.'},
        ],
      },
    },
  },
  {
    lesson: 6, sections: [1, 2], kind: 'solar_system', title: 'Tìm Trái Đất trong hệ Mặt Trời',
    lead: 'Chọn từng hành tinh theo thứ tự từ Mặt Trời. Mở Trái Đất để đọc bán kính Xích đạo trên quả Địa Cầu.',
    label: 'Sơ đồ giúp nhớ thứ tự tám hành tinh từ Mặt Trời, không phải vị trí của chúng tại một thời điểm. Kích thước chấm, màu và khoảng cách đã giản lược; không dùng đo khoảng cách thật. Hình Trái Đất chỉ bán kính Xích đạo từ tâm tới mặt ngoài, không phải đường kính.',
    exercise: {
      question: 'Theo thứ tự xa dần Mặt Trời, hành tinh ngay sau Trái Đất là gì?',
      options: ['Kim tinh', 'Thuỷ tinh', 'Mộc tinh', 'Hoả tinh'],
      answer: 3, explanation: 'Đếm từ Mặt Trời: Thuỷ tinh thứ nhất, Kim tinh thứ hai, Trái Đất thứ ba và Hoả tinh thứ tư.',
    },
  },
  {
    lesson: 7, sections: [1, 2], kind: 'earth_rotation', title: 'Theo dõi một điểm qua ngày và đêm',
    lead: 'Đổi giờ Mặt Trời để theo dõi điểm A ở Xích đạo. Bảng đồng hồ P bên dưới là tình huống riêng để tính giờ khu vực, không thay đổi theo thanh mô phỏng.',
    label: 'Mô hình nhìn từ cực Bắc, bỏ qua ảnh hưởng khí quyển. Mốc 6 giờ/18 giờ là giờ Mặt Trời lí tưởng hoá, không phải giờ mọc/lặn trên đồng hồ ở mọi nơi. Bảng tính UTC dùng độ lệch cố định, không đổi giờ mùa hạ.',
    exercise: {
      table: { title: 'Hai đồng hồ ở cùng một thời điểm · tình huống độc lập', columns: ['Nơi quan sát', 'Múi giờ', 'Giờ khu vực'], rows: [
        ['Địa điểm P', 'UTC+0', '20:00, thứ Hai'], ['Việt Nam', 'UTC+7', 'Cần tìm'],
      ] },
      question: 'Ở Việt Nam khi đó là mấy giờ?',
      options: ['03:00, thứ Ba', '03:00, thứ Hai', '13:00, thứ Hai', '20:00, thứ Ba'],
      answer: 0, explanation: 'Giờ Việt Nam = 20 + (7 − 0) = 27 giờ. Trừ 24 giờ và sang ngày sau, được 03:00 thứ Ba. Chỉ ghi 03:00 mà giữ thứ Hai là thiếu bước đổi ngày.',
    },
  },
  {
    lesson: 8, sections: [1, 2], kind: 'earth_orbit', title: 'Một năm, hai bán cầu',
    lead: 'Đổi mốc trên quỹ đạo. Quan sát hướng nghiêng của trục rồi so sánh mùa và độ dài ngày ở hai bán cầu.',
    label: 'Quỹ đạo thực gần tròn; sơ đồ đã vẽ giãn, kích thước và khoảng cách không theo tỉ lệ. Mốc ngày chí/ngày phân có thể xê dịch theo năm. Tên mùa trong bảng áp dụng cho đới ôn hoà.',
    exercise: {
      question: 'Khi bán cầu Bắc ngả về phía Mặt Trời nhất vào tháng 6, đới ôn hoà bán cầu Nam đang có mùa nào?',
      options: ['Mùa hạ', 'Mùa thu', 'Mùa đông', 'Mùa xuân'],
      answer: 2, explanation: 'Tháng 6, tia sáng chiếu xiên hơn và ngày ngắn hơn ở các vĩ độ ôn hoà bán cầu Nam. Đó là mùa đông ở những nơi này.',
    },
  },
  {
    lesson: 9, sections: [1, 2], kind: 'field_compass', title: 'Chỉnh la bàn và đọc hướng',
    lead: 'Trong mô hình la bàn có mặt chia xoay được, chỉnh vạch Bắc trùng đầu kim Bắc rồi đọc hướng của cổng. Xoay mặt chia không làm đổi hướng Bắc thực tế.',
    label: 'La bàn và cổng giả định; đầu đỏ là đầu chỉ Bắc trong mô hình này. Kim thực chỉ Bắc từ, có thể lệch Bắc địa lí; sơ đồ bỏ qua độ từ thiên để luyện cách đọc cơ bản.',
    exercise: {
      evidence: ['Một buổi sáng, em quay mặt về phía Mặt Trời mọc. Mặt Trời ở gần hướng Đông.'],
      question: 'Khi đó tay trái của em chỉ gần hướng nào?',
      options: ['Tây', 'Đông', 'Nam', 'Bắc'],
      answer: 3, explanation: 'Khi nhìn về Đông, tay trái hướng Bắc và tay phải hướng Nam. Hướng Mặt Trời mọc giúp ước lượng phương hướng.',
    },
  },
  {
    lesson: 10, sections: [1, 2], title: 'Đọc mặt cắt và phân biệt mảng kiến tạo',
    lead: 'Xem mặt cắt trong mục Quan sát 3D, rồi dùng vị trí và độ dày để nhận biết lớp.',
    label: 'Kí hiệu A–B–C giả định; số liệu độ dày gần đúng theo sơ đồ SGK. Mặt cắt 3D không biểu diễn đúng tỉ lệ độ dày giữa các lớp.',
    exercise: {
      table: { title: 'Ba lớp từ ngoài vào trong', columns: ['Lớp', 'Dấu hiệu'], rows: [
        ['A', 'Ngoài cùng, rắn, dày khoảng 5–70 km'], ['B', 'Nằm giữa, chủ yếu rắn, dày khoảng 2.900 km'], ['C', 'Ở trung tâm, dày khoảng 3.400 km, ngoài lỏng và trong rắn'],
      ] },
      question: 'Lớp B là lớp nào?',
      options: ['Vỏ Trái Đất', 'Man-ti', 'Nhân ngoài', 'Nhân trong'],
      answer: 1, explanation: 'Man-ti nằm giữa vỏ và nhân, chủ yếu rắn và có thể biến dạng chậm; không phải một biển mac-ma lỏng. Mảng kiến tạo gồm vỏ và phần man-ti trên cùng cứng, không gồm toàn bộ man-ti.',
    },
  },
  {
    lesson: 11, sections: [1, 2], title: 'Một dãy núi chịu hai quá trình',
    lead: 'Đối chiếu mô phỏng va chạm lục địa với dấu hiệu ở sườn núi.',
    label: 'Hai tình huống giả định để phân loại tác động. Mô phỏng va chạm lục địa minh hoạ một cơ chế tạo núi; màu, kích thước và thời gian được giản lược, không cho tuổi hoặc tốc độ nâng thật và không có nghĩa mọi va chạm đều gây núi lửa.',
    exercise: {
      evidence: ['A. Hai mảng lục địa xô vào nhau, làm lớp đá uốn nếp và nâng lên.', 'B. Nước chảy dọc sườn mang đất đá vụn xuống thung lũng.'],
      question: 'Hai hiện tượng A và B thuộc nhóm quá trình nào?',
      options: ['A ngoại sinh, B nội sinh', 'Cả hai đều nội sinh', 'A nội sinh, B ngoại sinh', 'Cả hai đều ngoại sinh'],
      answer: 2, explanation: 'A là nội sinh: nén ép do chuyển động mảng làm đá uốn nếp và nâng lên. B là ngoại sinh: nước đưa vật liệu vụn từ sườn xuống thấp; khi vật liệu tích lại sẽ là bồi tụ. Núi có thể đồng thời chịu nâng và bào mòn; một mô phỏng hoặc ảnh chưa cho biết tốc độ, tuổi hay kết quả nâng/hạ tổng cộng.',
    },
  },
  {
    lesson: 12, sections: [1, 2], title: 'Đọc dấu hiệu của núi lửa và động đất',
    lead: 'So sánh vật chất thoát ra ở núi với ghi chép rung động. Dữ kiện giúp phân biệt hiện tượng, không dùng để tự dự đoán thời điểm thiên tai.',
    label: 'Nhật kí A/B giả định để nhận biết hiện tượng; không phải thông tin cảnh báo. Khi có tình huống thật, theo hướng dẫn của cơ quan có trách nhiệm và nhà trường.',
    exercise: {
      table: { title: 'Nhật kí quan sát', columns: ['Ghi chép', 'Dấu hiệu chính'], rows: [
        ['A', 'Tro, khí và dung nham thoát ra ở miệng núi'], ['B', 'Mặt đất rung đột ngột, trạm ghi được dao động'],
      ] },
      question: 'Dấu hiệu nào trực tiếp cho biết có phun trào núi lửa?',
      options: ['Dung nham thoát ra ở A', 'Mặt đất rung ở B', 'Trạm ghi dao động ở B', 'Cả hai chỉ cho thấy động đất'],
      answer: 0, explanation: 'Dung nham thoát ra là bằng chứng trực tiếp của phun trào trong dữ kiện A. Rung mặt đất được ghi ở B; chỉ ghi nhận rung không đủ để kết luận đang có dung nham phun ra.',
    },
  },
  {
    lesson: 13, sections: [1], title: 'Nhìn bề mặt, đọc cả độ cao',
    lead: 'Dùng thêm độ cao và dạng sườn rìa để phân biệt hai nơi có mặt khá phẳng.',
    label: 'Hai khu vực A/B là giả định; độ cao tính so với mực nước biển, không phải chênh cao với xung quanh. Kết hợp độ cao và dạng bề mặt, không phân loại chỉ từ một con số hoặc màu trên mô hình.',
    exercise: {
      table: { title: 'Hai khu vực cần phân loại', columns: ['Khu vực', 'Độ cao so với mực nước biển', 'Hình dạng'], rows: [
        ['A', '80 m', 'Mặt khá phẳng, thấp'], ['B', '720 m', 'Mặt khá phẳng, rìa dốc'],
      ] },
      question: 'Cặp nhận xét nào phù hợp nhất với dữ kiện?',
      options: ['A và B đều là đồng bằng thấp', 'A là cao nguyên, B là đồng bằng', 'A là núi, B là đồi', 'A là đồng bằng, B là cao nguyên'],
      answer: 3, explanation: 'A cao 80 m so mực biển và khá phẳng, phù hợp đồng bằng thấp. B cao 720 m, mặt khá phẳng và rìa dốc, phù hợp cao nguyên. Phải kết hợp các dấu hiệu; 720 m riêng lẻ chưa đủ để gọi là núi. Các độ cao này không phải chênh cao so với chân sườn.',
    },
  },
  {
    lesson: 14, sections: [1, 2], kind: 'relief_profile', title: 'Từ đường đồng mức đến lát cắt A–B',
    lead: 'Chọn một mốc để tìm cùng vị trí trên lược đồ và lát cắt. So sánh khoảng cách các đường đồng mức ở hai sườn.',
    label: 'Lược đồ và lát cắt giả định, khoảng cao đều 100 m; đỉnh 360 m là dữ kiện cho thêm, không suy chính xác từ ba đường đồng mức. Không có thang ngang theo m/km; dùng khoảng cách tương đối để so hai sườn, chưa tính độ dốc % hoặc góc dốc thật từ hình.',
    exercise: {
      question: 'Sườn nào dốc hơn trên lược đồ mô phỏng?',
      options: ['Hai sườn dốc bằng nhau', 'Sườn phía B', 'Sườn phía A', 'Sườn không thể đọc trên lược đồ'],
      answer: 1, explanation: 'Phía B có các đường 100, 200 và 300 m sít hơn. Với cùng khoảng cao đều và cùng tỉ lệ ngang của mô hình, cùng chênh cao xảy ra trên quãng ngang ngắn hơn nên B dốc hơn. Hình không có thang ngang m/km để tính độ dốc phần trăm; chưa suy tuyến an toàn hay thời gian đi.',
    },
  },
  {
    lesson: 15, sections: [4, 5], title: 'Từ chênh lệch khí áp đến hướng gió',
    lead: 'Đọc số đo cùng thời điểm, rồi đối chiếu mô-đun khí áp và gió trong mục Quan sát 3D.',
    label: 'Số đo giả định, cùng độ cao và thời điểm; dấu chấm phân nhóm hàng nghìn: 1.020 là 1020 hPa, 1.004 là 1004 hPa. Chỉ xét chênh áp; chưa có vị trí/khoảng cách để suy hướng la bàn hay tốc độ gió. Mô-đun 3D là sơ đồ khái quát, không phải dự báo.',
    exercise: {
      table: { title: 'Khí áp tại hai điểm cùng độ cao', columns: ['Điểm', 'Khí áp (hPa)'], rows: [['A', '1.020'], ['B', '1.004']] },
      question: 'Chỉ xét chênh lệch khí áp, không khí có xu hướng chuyển động theo hướng nào?',
      options: ['Từ B về A', 'Đứng yên vì hai điểm cùng độ cao', 'Từ A về B', 'Đi lên ở cả hai điểm'],
      answer: 2, explanation: 'A có 1020 hPa, B có 1004 hPa, chênh 16 hPa. Nếu chỉ xét tác động chênh áp, không khí có xu hướng A → B. Thực tế còn có ảnh hưởng quay Trái Đất và ma sát. Hai số chưa cho hướng Đông/Tây hoặc tốc độ; 1 hPa = 1 mb.',
    },
  },
  {
    lesson: 16, sections: [1, 2], title: 'Đọc nhiệt kế và ẩm kế',
    lead: 'Đọc riêng cột °C của nhiệt kế và cột % của ẩm kế. Tính trung bình bốn số nhiệt độ; không cộng hai đại lượng khác đơn vị.',
    label: 'Bốn lần đo giả định cùng ngày, cùng cách đo. Đây là độ ẩm tương đối, không phải lượng mưa hoặc xác suất mưa; 100% không bảo đảm có mưa.',
    exercise: {
      table: { title: 'Bốn lần đo trong một ngày', columns: ['Giờ', 'Nhiệt độ (°C)', 'Độ ẩm tương đối (%)'], rows: [
        ['01:00', '21', '88'], ['07:00', '23', '83'], ['13:00', '31', '60'], ['19:00', '25', '76'],
      ] },
      question: 'Trung bình bốn số đo của nhiệt kế là bao nhiêu?',
      options: ['25 °C', '31 °C', '23 °C', '100 °C'],
      answer: 0, explanation: 'Chỉ dùng cột °C: (21 + 23 + 31 + 25) ÷ 4 = 25 °C. Kết quả là trung bình của bốn lần đo đã cho; các số % thuộc độ ẩm, không tham gia phép tính này.',
    },
  },
  {
    lesson: 17, sections: [1, 3], title: 'Một ngày và một chuỗi nhiều năm',
    lead: 'Xem thời gian của mỗi ghi chép trước khi phân biệt thời tiết và khí hậu.',
    label: 'Ghi chép và chuỗi 30 năm giả định. Quy luật nhiều năm khác một lần quan sát; dữ kiện này không phải dự báo thời tiết cho một ngày cụ thể.',
    exercise: {
      evidence: ['A. Chiều nay trời có mưa rào.', 'B. Trong chuỗi số liệu 30 năm ở trạm, tháng 7 thường mưa nhiều hơn tháng 1.'],
      question: 'Ghi chép nào mô tả đặc điểm khí hậu?',
      options: ['Chỉ A, vì có mưa', 'Cả hai, vì đều ở một nơi', 'A và B đều là dự báo', 'Chỉ B, vì có quy luật rút ra từ nhiều năm'],
      answer: 3, explanation: 'A mô tả thời tiết một buổi chiều. B là quy luật rút ra từ chuỗi 30 năm, phù hợp mô tả khí hậu. Không dùng một ngày hoặc một năm để tự kết luận xu hướng dài hạn.',
    },
  },
  {
    lesson: 18, sections: [1, 2], kind: 'climate', title: 'Đọc biểu đồ và tính từ 12 tháng',
    lead: 'Đọc hai trục và chú giải, rồi tính từ đủ 12 tháng. Bảng vĩ độ P/Q/R là bài tập riêng, không gán vị trí cho các Mẫu A/B.',
    label: 'Mẫu A/B là hai dãy 12 tháng giả định trong một năm, không phải số liệu quan trắc của trạm hay bản sao biểu đồ SGK. Không thay tháng thiếu bằng 0 và không suy xu hướng khí hậu từ một năm.',
    exercise: {
      table: { title: 'Vĩ độ của ba điểm giả định', columns: ['Điểm', 'Vĩ độ'], rows: [['P', '14°B'], ['Q', '38°B'], ['R', '72°B']] },
      question: 'Điểm nào nằm giữa chí tuyến Bắc và vòng cực Bắc?',
      options: ['P', 'Q', 'R', 'Cả ba điểm'],
      answer: 1, explanation: '38°B lớn hơn khoảng 23,5°B và nhỏ hơn khoảng 66,5°B. Q thuộc đới ôn hoà ở bán cầu Bắc.',
    },
  },
  {
    lesson: 19, sections: [1, 2], title: 'Theo đường đi của một giọt nước',
    lead: 'Dùng mô hình thuỷ quyển để nối các bước chuyển từ biển qua khí quyển đến lục địa.',
    label: 'Tình huống giả định chọn một nhánh tuần hoàn, không phải mọi giọt nước đều theo cùng đường hoặc cùng thời gian. Mây có giọt nước nhỏ/tinh thể băng, khác hơi nước vô hình. Mũi tên mô hình không cho lượng, thời gian hoặc chất lượng nước.',
    exercise: {
      evidence: ['Một phần nước biển bốc hơi. Mây di chuyển vào đất liền, mưa rơi xuống lưu vực và nước theo sông ra biển.'],
      question: 'Chuỗi nào sắp xếp đúng các bước của tình huống?',
      options: ['Mưa → bốc hơi ở biển → ngưng tụ → nước về biển', 'Nước về biển → mưa → ngưng tụ → bốc hơi ở biển', 'Bốc hơi ở biển → ngưng tụ → mưa trên đất liền → nước về biển', 'Ngưng tụ → nước về biển → mưa → bốc hơi ở biển'],
      answer: 2, explanation: 'Nhánh được cho: nước biển bốc hơi, hơi ngưng tụ thành giọt trong mây, giáng thuỷ xuống đất liền rồi một phần nước theo sông về biển. Mặt Trời cấp năng lượng bốc hơi, trọng lực giúp nước rơi và chảy xuống. Ngoài nhánh này còn có lưu trữ, thấm, dòng ngầm và thoát hơi; không suy mọi giọt đều trở về biển ngay hoặc tự sạch sau một vòng.',
    },
  },
  {
    lesson: 20, sections: [1, 2], title: 'Đọc hướng chảy trong hệ thống sông',
    lead: 'Đọc hướng chảy của hai nhánh giả định: nơi nhập vào và nơi tách khỏi dòng sông chính.',
    label: 'Hai nhánh X/Y giả định để đọc phụ lưu, chi lưu; không phải bản đồ một con sông thực. Hướng chảy được nêu trong dữ kiện, không suy chỉ từ vị trí trên trang.',
    exercise: {
      evidence: ['Nhánh X chảy từ sườn đồi vào dòng chính.', 'Nhánh Y tách từ dòng chính và dẫn nước ra biển.'],
      question: 'X và Y lần lượt là gì?',
      options: ['Phụ lưu và chi lưu', 'Chi lưu và phụ lưu', 'Hai chi lưu', 'Hai lưu vực'],
      answer: 0, explanation: 'Dữ kiện cho X chảy vào nên X là phụ lưu; Y tách ra nên Y là chi lưu. Lưu vực là vùng đất cấp nước cho hệ thống, không phải một nhánh. Ví dụ không cho dữ kiện để xác định mùa lũ.',
    },
  },
  {
    lesson: 21, sections: [2, 3], title: 'Ba cách nước biển chuyển động',
    lead: 'Đọc ba tình huống giả định đã tách dấu hiệu để phân biệt sóng, thuỷ triều và dòng biển.',
    label: 'Nhật kí giả định; B được cho là quy luật lên xuống do lực hấp dẫn Mặt Trăng và Mặt Trời. Ba dạng có thể cùng xuất hiện ngoài thực tế; không dùng bảng để dự báo mực biển.',
    exercise: {
      table: { title: 'Ba quan sát ven biển', columns: ['Quan sát', 'Dấu hiệu'], rows: [
        ['A', 'Mặt nước nhấp nhô khi gió thổi'], ['B', 'Mực nước ở bến dâng và hạ theo chu kì'], ['C', 'Dòng nước di chuyển tương đối ổn định theo một hướng'],
      ] },
      question: 'Quan sát nào mô tả thuỷ triều?',
      options: ['A', 'C', 'A và C', 'B'],
      answer: 3, explanation: 'B được cho là mực nước lên xuống có quy luật do lực hấp dẫn Mặt Trăng và Mặt Trời nên mô tả thuỷ triều. A mô tả sóng mặt do gió, C mô tả khối nước chuyển động có hướng. Một lần nước dâng riêng lẻ chưa đủ nhận diện triều.',
    },
  },
  {
    lesson: 22, sections: [1, 2, 3], title: 'Đọc các tầng đất từ mặt xuống sâu',
    lead: 'So sánh dấu hiệu về mùn và đá mẹ trên mặt cắt. Liên hệ mô hình đất trong mục Quan sát 3D.',
    label: 'Mặt cắt đất giản lược giả định: A chứa mùn, B tích tụ, C vật chất mẹ. Các loại đất có số tầng, độ dày và màu khác nhau; không suy độ phì chỉ từ màu hoặc coi đây là mọi phẫu diện.',
    exercise: {
      table: { title: 'Ba tầng trên một mặt cắt minh họa', columns: ['Tầng', 'Dấu hiệu'], rows: [
        ['A, sát mặt đất', 'Sẫm màu, có mùn và rễ'], ['B, bên dưới', 'Tích tụ vật chất từ tầng trên'], ['C, sâu hơn', 'Vật chất mẹ đang phong hoá'],
      ] },
      question: 'Nếu tầng A bị rửa trôi, đất mất trực tiếp thành phần nào ở mặt cắt này?',
      options: ['Chỉ không khí ngoài trời', 'Lớp đất mặt có mùn', 'Toàn bộ vật chất mẹ', 'Tầng tích tụ B'],
      answer: 1, explanation: 'Trong mặt cắt giả định, A là lớp đất mặt có mùn nên mất A là mất trực tiếp lớp ấy. Không mất toàn bộ B hoặc C chỉ từ dữ kiện này. Lớp phủ thường giúp hạn chế xói mòn, không bảo đảm mọi trận mưa đều không mất đất.',
    },
  },
  {
    lesson: 23, sections: [1, 2], title: 'Sinh vật sống ở đâu?',
    lead: 'So sánh điều kiện ánh sáng của hai tầng nước giả định; chỉ kết luận điều dữ kiện cho phép.',
    label: 'Hai tầng A/B giả định, không phải lát cắt một vùng biển thực. So sánh ánh sáng cho quang hợp, không suy ra toàn bộ số loài hay coi biển sâu không có sự sống.',
    exercise: {
      evidence: ['Tầng nước A gần mặt biển, còn đủ ánh sáng cho quang hợp.', 'Tầng nước B rất sâu, ánh sáng Mặt Trời không tới được.'],
      question: 'Ở tầng nào sinh vật quang hợp có điều kiện ánh sáng thuận lợi hơn?',
      options: ['Tầng B', 'Hai tầng như nhau', 'Tầng A', 'Không thể dùng dữ kiện ánh sáng'],
      answer: 2, explanation: 'A được cho còn đủ ánh sáng cho quang hợp, B không nhận ánh sáng Mặt Trời nên A thuận lợi hơn về yếu tố này. Không thể từ đó kết luận B không có sinh vật, hoặc A chắc chắn có tổng số loài nhiều hơn.',
    },
  },
  {
    lesson: 24, sections: [1, 2], title: 'So sánh hai kiểu rừng nhiệt đới',
    lead: 'So sánh phân bố mưa trong năm và biến đổi lá của hai mẫu rừng ở vùng nóng.',
    label: 'Hai mẫu A/B giả định, khái quát dấu hiệu để nhận biết kiểu rừng. Không phải số liệu điều tra, không suy mọi cây rừng gió mùa đều rụng lá đồng loạt.',
    exercise: {
      table: { title: 'Hai khu rừng ở vùng nóng', columns: ['Khu rừng', 'Mưa', 'Cây'], rows: [
        ['A', 'Mưa nhiều quanh năm', 'Rậm, xanh quanh năm, nhiều tầng'], ['B', 'Mùa mưa và mùa khô rõ', 'Nhiều cây rụng lá vào mùa khô'],
      ] },
      question: 'Khu nào phù hợp với rừng nhiệt đới gió mùa?',
      options: ['B', 'A', 'A và B đều là rừng mưa nhiệt đới', 'Cả hai đều là đài nguyên'],
      answer: 0, explanation: 'B có mùa mưa, mùa khô rõ và nhiều cây rụng lá vào mùa khô để giảm mất nước, phù hợp rừng nhiệt đới gió mùa. A mưa nhiều quanh năm phù hợp rừng mưa. Không khái quát mọi loài trong B rụng lá cùng lúc.',
    },
  },
  {
    lesson: 25, sections: [1, 2, 3], title: 'Nhận biết đới thiên nhiên từ vĩ độ và cảnh quan',
    lead: 'Ghép vị trí với nhiệt độ và thảm thực vật của ba điểm trên tuyến giả định.',
    label: 'Ba điểm trên tuyến giả định minh hoạ kết hợp vĩ độ với khí hậu và cây. Chưa cho ranh giới đới toàn cầu; biển, gió, độ cao và độ ẩm làm các nơi cùng vĩ độ khác nhau.',
    exercise: {
      table: { title: 'Một tuyến từ gần Xích đạo về cực Bắc', columns: ['Điểm', 'Vĩ độ', 'Dấu hiệu'], rows: [
        ['A', '10°B', 'Nóng quanh năm, rừng rậm'], ['B', '45°B', 'Mùa rõ, có rừng lá rộng'], ['C', '72°B', 'Mùa hạ ngắn, có rêu và cây thấp'],
      ] },
      question: 'Điểm nào có đặc điểm phù hợp với đới lạnh?',
      options: ['A', 'B', 'A và B', 'C'],
      answer: 3, explanation: 'C kết hợp vĩ độ cao, hạ ngắn và cây thấp nên phù hợp đài nguyên thuộc đới lạnh trong ví dụ. Vĩ độ riêng lẻ chưa đủ xác lập mọi ranh giới đới; không nhầm lạnh do độ cao ở vĩ độ thấp với đới lạnh theo vĩ độ.',
    },
  },
  {
    lesson: 26, sections: [1, 2], title: 'Lập phiếu quan sát tự nhiên quanh trường',
    lead: 'Tách điều đã quan sát khỏi điều cần kiểm tra, rồi dùng phiếu để lập kế hoạch hoặc ghi dữ kiện thật.',
    label: 'A/B trong câu luyện là giả định. Phiếu EM TỰ GHI là nháp trong lần học; ghi rõ kế hoạch nếu chưa khảo sát, không nhận dữ kiện mẫu là kết quả thực địa của mình.',
    exercise: {
      evidence: ['Sau mưa, quan sát hai điểm cùng lúc. Ở A có vũng nước, ở B mặt sân ráo. Chưa đo độ dốc và độ thấm.'],
      question: 'Câu nào ghi đúng điều đã quan sát?',
      options: ['A thấp hơn B đúng 10 cm', 'Sau mưa, A có vũng nước còn B ráo', 'Ở A chắc chắn có đất sét', 'Ở A luôn ngập mỗi khi mưa'],
      answer: 1, explanation: 'Dữ kiện chỉ xác nhận A có vũng nước, B ráo vào cùng thời điểm sau mưa. Chưa đo chênh cao, độ thấm hoặc khảo sát nhiều lần nên không kết luận độ cao chính xác, đất sét hay A luôn ngập. Ghi khả năng nguyên nhân ở phần cần kiểm tra.',
      notebook: { title: 'Phiếu quan sát tự nhiên', fields: [
        { label: 'Chủ đề và điểm quan sát', hint: 'Chọn một thành phần, câu hỏi nhỏ và phạm vi điểm; ghi rõ kế hoạch nếu chưa khảo sát.' },
        { label: 'Thời điểm và cách thu thập', hint: 'Ghi ngày giờ, điều kiện, cách quan sát/đo hoặc tên nguồn và thời kì dữ liệu tra cứu.' },
        { label: 'Hai dấu hiệu ghi được', hint: 'Ghi điều thật sự thấy/đo, kèm đơn vị và nơi đo; chưa có dữ liệu thì ghi chưa có, không điền 0.' },
        { label: 'Nhận xét và điều cần kiểm tra', hint: 'Tách nhận xét có căn cứ khỏi giả thuyết; nêu phép kiểm tra thêm và giới hạn của một lần quan sát.' },
      ] },
    },
  },
  {
    lesson: 27, sections: [1, 2, 3], kind: 'density', title: 'Số dân lớn và mật độ cao khác nhau thế nào?',
    lead: 'Thay đổi số dân và diện tích của hai địa bàn. Sau đó so sánh mật độ từ bảng số liệu khác.',
    label: 'A/B trong bộ điều chỉnh và C/D trong bảng là các địa bàn giả định riêng. C/D cùng năm và cùng cách tính diện tích, không đổi theo A/B. Mật độ là trung bình, không chứng minh phân bố đều trong mỗi khu vực.',
    exercise: {
      table: { title: 'Hai khu vực khác trong cùng năm giả định', columns: ['Khu vực', 'Dân số (người)', 'Diện tích (km²)'], rows: [
        ['C', '60.000', '100'], ['D', '120.000', '400'],
      ] },
      question: 'Khu vực nào có mật độ dân số cao hơn?',
      options: ['D, vì số dân lớn hơn', 'Hai nơi bằng nhau', 'C, vì có 600 người/km² so với 300 người/km² ở D', 'Thiếu số liệu để tính'],
      answer: 2, explanation: 'C: 60 000 ÷ 100 = 600 người/km²; D: 120 000 ÷ 400 = 300 người/km². C ít dân hơn nhưng diện tích nhỏ hơn nhiều nên mật độ cao hơn. Đây là trung bình của C/D cùng năm, không cho phân bố từng ô hoặc giá trị đang chỉnh ở A/B.',
    },
  },
  {
    lesson: 28, sections: [1, 2], title: 'Đọc hai chiều tác động',
    lead: 'Đọc hai ghi chép giả định, xác định bên tác động và thành phần chịu tác động.',
    label: 'Hai tình huống giả định tách chiều tác động. Việc trồng lại cây là hoạt động đã nêu; mục đích giữ đất chưa phải số đo chứng minh hiệu quả đã đạt.',
    exercise: {
      evidence: ['A. Mưa lớn làm nước tràn vào ruộng thấp và ảnh hưởng cây trồng.', 'B. Người dân trồng lại cây trên sườn đồi để giữ đất.'],
      question: 'Ghi chép nào thể hiện con người tác động tới thiên nhiên?',
      options: ['B', 'A', 'Cả A và B chỉ nói về thời tiết', 'A và B đều chỉ nói về tác động tự nhiên'],
      answer: 0, explanation: 'B nêu con người trồng cây làm thay đổi lớp phủ, nên là chiều con người → thiên nhiên. A là mưa/ngập → cây trồng, thuộc chiều thiên nhiên → hoạt động con người. Muốn đánh giá hiệu quả giữ đất của B cần theo dõi thêm, không chỉ dựa vào mục đích trồng.',
    },
  },
  {
    lesson: 29, sections: [1, 2], title: 'Chọn cách sử dụng nước lâu dài',
    lead: 'Cân nhắc nhu cầu hiện tại cùng khả năng duy trì nguồn nước.',
    label: 'Vườn trường và tình huống tưới là giả định. So trên cùng diện tích, nhu cầu và điều kiện; giảm nước mỗi luống chưa chắc giảm tổng khai thác nếu mở rộng diện tích. Cần theo dõi tổng nước và nhu cầu hệ sinh thái.',
    exercise: {
      evidence: ['Vườn trường cần nước tưới mùa khô. Sau khi tưới còn nhiều nước chảy tràn, trong khi lượng nước dự trữ có hạn.'],
      question: 'Cách nào đáp ứng nhu cầu tưới và giảm lãng phí?',
      options: ['Tăng lượng nước tưới ở mọi luống', 'Bỏ qua nước chảy tràn', 'Tưới cả sân lát gạch', 'Tưới theo nhu cầu từng luống và sửa chỗ rò'],
      answer: 3, explanation: 'Với cùng diện tích, nhu cầu và điều kiện, tưới phù hợp từng luống và sửa rò giúp hạn chế thất thoát mà vẫn cấp nước cho cây. Cần đo tổng nước trước–sau; nếu tăng diện tích thì tiết kiệm mỗi luống chưa bảo đảm giảm tổng khai thác hoặc đáp ứng nhu cầu hệ sinh thái.',
    },
  },
  {
    lesson: 30, sections: [1, 2], title: 'Viết nhận xét có bằng chứng',
    lead: 'So sánh ba lần đếm trong bảng giả định, rồi lập dàn ý báo cáo có nguồn và giới hạn kết luận.',
    label: 'Số vỏ bánh là giả định, không phải số liệu trường thực. Ba lần đếm chưa xác định người bỏ rác, nguyên nhân hay mức đại diện cho cả trường; phiếu chỉ là ghi nháp trong lần học.',
    exercise: {
      table: { title: 'Số vỏ bánh sau giờ ra chơi, cùng phạm vi quan sát', columns: ['Ngày', 'Gần cổng', 'Gần vườn'], rows: [
        ['Thứ Hai', '9', '3'], ['Thứ Ba', '8', '4'], ['Thứ Tư', '10', '3'],
      ] },
      question: 'Nhận xét nào có căn cứ trực tiếp từ bảng?',
      options: ['Mọi học sinh đều vứt rác gần cổng', 'Trong ba lần đếm, gần cổng có nhiều vỏ bánh hơn gần vườn', 'Gần cổng lúc nào cũng có đúng 9 vỏ bánh', 'Mưa là nguyên nhân làm số vỏ bánh tăng'],
      answer: 1, explanation: 'Theo từng hàng: 9 > 3, 8 > 4, 10 > 3; cả ba lần gần cổng có số vỏ bánh lớn hơn gần vườn trong các phạm vi đã đếm. Chưa biết ai bỏ rác, thời tiết, cách vệ sinh hay lượng người qua lại, nên không gán nguyên nhân hoặc kết luận cho mọi ngày, cả trường.',
      notebook: { title: 'Dàn ý báo cáo địa phương', fields: [
        { label: 'Câu hỏi và phạm vi', hint: 'Nêu câu hỏi về hoạt động con người và thành phần tự nhiên, địa điểm, phạm vi, khung thời gian.' },
        { label: 'Dữ kiện và nguồn', hint: 'Ghi số đếm/số đo thật, đơn vị, cách làm, ngày giờ và nguồn; số mẫu giả định không là kết quả của em.' },
        { label: 'Nhận xét và tác động', hint: 'Nêu điều bảng cho thấy; tách khả năng nguyên nhân và dữ kiện cần kiểm tra, tránh suy cả trường từ vài lần đếm.' },
        { label: 'Việc làm và cách theo dõi', hint: 'Đề xuất việc gắn với vấn đề, cách ghi trước/sau cùng phạm vi và điều kiện cần theo dõi thêm.' },
      ] },
    },
  },
];

export const GRADE_6_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = entries.map(entry => {
  const lessonId = entry.lesson === 0 ? 'geo6-mo-dau' : `geo6-b${String(entry.lesson).padStart(2, '0')}`;
  return {
    lessonId, grade: 6, kind: entry.kind ?? 'evidence', title: entry.title, lead: entry.lead,
    sectionIds: entry.sections.map(section => `${lessonId}-sgk-${section}`),
    syntheticLabel: entry.label ?? 'Tình huống và dữ kiện giả định để luyện tập',
    updatedAt: [0, 6, 11, 13, 14, 15, 19, 22, 25, 27, 29].includes(entry.lesson) ? '2026-11-15' : '2026-11-13',
    exercise: entry.exercise,
  };
});
