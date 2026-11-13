import type { VisualExercise, VisualLessonSpec } from '../types/visualLearning';

export interface EuropeStudyScenario {
  id: string;
  title: string;
  sourceNote: string;
  exercise: VisualExercise;
  comparison?: {
    title: string;
    unit: string;
    rows: { label: string; value: number }[];
  };
}

// Historical textbook values, not current European statistics.
export const EUROPE_AGE_STRUCTURE = [
  { year: 1990, young: 20.5, workingAge: 66.9, older: 12.6 },
  { year: 2020, young: 16.1, workingAge: 64.8, older: 19.1 },
] as const;
export const ECONOMIC_CENTRES_2020 = [
  { name: 'EU', gdp: 15276, perCapita: 34115 },
  { name: 'Hoa Kỳ', gdp: 20937, perCapita: 63544 },
  { name: 'Nhật Bản', gdp: 4975, perCapita: 39539 },
  { name: 'Trung Quốc', gdp: 14723, perCapita: 10500 },
] as const;
const textbook = (page: number) => `Nguồn: SGK Lịch sử và Địa lí 7, Kết nối tri thức, bản điện tử G1HH7U001h26, tr. ${page}.`;

export const EUROPE_STUDY_SCENARIOS: Readonly<Record<string, readonly EuropeStudyScenario[]>> = {
  'geo7-b01': [
    {
      id: 'nature-climate', title: 'Biển và khí hậu',
      sourceNote: `${textbook(98)} Đối chiếu thêm tr. 99; tình huống so sánh do GEOEASY biên soạn.`,
      exercise: {
        evidence: ['A ở ven Đại Tây Dương; B nằm sâu trong nội địa châu Âu, ở vĩ độ gần tương đương.', 'Giả sử hai địa điểm không có chênh lệch lớn về độ cao; ảnh hưởng của biển đến A mạnh hơn B.'],
        question: 'Nhận xét nào phù hợp nhất với điều kiện đã cho?',
        options: ['B luôn ấm hơn A vào mùa đông.', 'A thường có mùa đông ôn hoà hơn B nhờ ảnh hưởng của biển.', 'A và B phải có khí hậu giống hệt nhau vì cùng vĩ độ.', 'Biển không ảnh hưởng đến nhiệt độ trên đất liền.'],
        answer: 1,
        explanation: 'Biển góp phần điều hoà nhiệt độ. Ở phía tây châu Âu, gió Tây và dòng biển nóng cũng góp phần làm mùa đông ôn hoà. Khi xét một nơi cụ thể, cần đọc thêm vị trí và địa hình; đây không phải quy luật chỉ do một nhân tố quyết định.',
      },
    },
    {
      id: 'nature-rivers', title: 'Đọc hướng thoát nước', sourceNote: `${textbook(99)} Dữ kiện được diễn đạt lại từ phần sông ngòi.`,
      exercise: {
        table: { title: 'Ba sông lớn và nơi đổ nước', columns: ['Sông', 'Nơi đổ nước'], rows: [['Rai-nơ', 'Biển Bắc'], ['Đa-nuýp', 'Biển Đen'], ['Von-ga', 'Hồ Ca-xpi']] },
        question: 'Từ bảng trên, kết luận nào đúng?',
        options: ['Cả ba sông đều đổ vào cùng một biển.', 'Von-ga đổ vào Biển Đen.', 'Các sông lớn châu Âu không cùng đổ về một nơi.', 'Đa-nuýp đổ vào Đại Tây Dương qua Biển Bắc.'],
        answer: 2,
        explanation: 'Ba sông có ba nơi đổ nước khác nhau. Không suy ra mọi sông châu Âu đều chảy cùng hướng; hãy mở Atlat để tìm vị trí từng sông và đối chiếu địa hình.',
      },
    },
  ],
  'geo7-b02': [
    {
      id: 'population-age', title: 'Cơ cấu tuổi', sourceNote: `${textbook(101)} Bảng 1, châu Âu năm 1990 và 2020; đơn vị %. Không phải số liệu hiện tại.`,
      comparison: { title: 'Tỉ lệ người từ 65 tuổi trở lên', unit: '%', rows: EUROPE_AGE_STRUCTURE.map(row => ({ label: String(row.year), value: row.older })) },
      exercise: {
        table: { title: 'Cơ cấu dân số châu Âu theo nhóm tuổi (%)', columns: ['Năm', '0–14 tuổi', '15–64 tuổi', 'Từ 65 tuổi'], rows: EUROPE_AGE_STRUCTURE.map(row => [String(row.year), String(row.young).replace('.', ','), String(row.workingAge).replace('.', ','), String(row.older).replace('.', ',')]) },
        question: 'Từ năm 1990 đến 2020, tỉ lệ người từ 65 tuổi trở lên thay đổi thế nào?',
        options: ['Tăng 6,5 điểm phần trăm, cùng với tỉ lệ trẻ em giảm cho thấy già hoá dân số.', 'Tăng 6,5 triệu người; chỉ cần lấy hai tỉ lệ trừ nhau.', 'Giảm 6,5 điểm phần trăm.', 'Không đổi vì tổng cơ cấu mỗi năm đều bằng 100%.'],
        answer: 0,
        explanation: '19,1 − 12,6 = 6,5 điểm phần trăm. Đồng thời, tỉ lệ 0–14 tuổi giảm từ 20,5% xuống 16,1%. Đây là thay đổi cơ cấu; muốn tính số người phải có thêm tổng dân số của từng năm.',
      },
    },
    {
      id: 'population-urban', title: 'Đô thị hoá', sourceNote: `${textbook(103)} Tỉ lệ dân đô thị châu Âu năm 2020 được SGK làm tròn khoảng 75%.`,
      exercise: {
        evidence: ['Theo SGK, năm 2020 khoảng 75% dân số châu Âu sống ở khu vực đô thị.', 'Tỉ lệ dân đô thị = số dân đô thị ÷ tổng số dân × 100%.'],
        question: 'Cách hiểu nào đúng với con số khoảng 75%?',
        options: ['Khoảng 75% diện tích châu Âu là đất đô thị.', 'Mọi quốc gia châu Âu đều có đúng 75% dân số ở đô thị.', 'Châu Âu chỉ có 75 đô thị.', 'Trong 100 người dân châu Âu, trung bình có khoảng 75 người sống ở đô thị vào năm 2020.'],
        answer: 3,
        explanation: 'Tỉ lệ này so sánh số dân đô thị với tổng dân số, không so sánh diện tích. Đây là mức khái quát của châu lục ở năm 2020; mỗi quốc gia có thể có tỉ lệ khác nhau.',
      },
    },
    {
      id: 'population-migration', title: 'Di cư và lao động', sourceNote: `${textbook(103)} Tình huống giả định, không đại diện cho quốc gia cụ thể.`,
      exercise: {
        evidence: ['Một nước giả định đang thiếu lao động trong một số ngành.', 'Nước này tiếp nhận người nhập cư; người mới đến cần học ngôn ngữ và tiếp cận nhà ở, dịch vụ.'],
        question: 'Nhận xét nào phản ánh được cả cơ hội và yêu cầu đặt ra?',
        options: ['Nhập cư chắc chắn xoá bỏ hoàn toàn già hoá dân số.', 'Nhập cư có thể bổ sung lao động; cần hỗ trợ hoà nhập và đáp ứng nhu cầu dịch vụ.', 'Người nhập cư không tham gia thị trường lao động.', 'Chỉ cần tăng số người nhập cư, không cần quan tâm điều kiện tiếp nhận.'],
        answer: 1,
        explanation: 'Di cư có thể bổ sung lao động và làm đa dạng văn hoá, đồng thời đặt ra nhu cầu về nhà ở, dịch vụ và hoà nhập. Không thể kết luận một biện pháp sẽ giải quyết hoàn toàn mọi vấn đề dân số.',
      },
    },
  ],
  'geo7-b03': [
    {
      id: 'environment-air', title: 'Không khí', sourceNote: `${textbook(104)} Tình huống giả định do GEOEASY biên soạn.`,
      exercise: {
        evidence: ['Một đô thị giả định có nhiều xe cá nhân sử dụng nhiên liệu hoá thạch.', 'Mục tiêu là giảm khí thải giao thông ngay tại nguồn.'],
        question: 'Phương án nào tác động trực tiếp nhất vào nguyên nhân đã nêu?',
        options: ['Chỉ đổi màu biển báo trên đường.', 'Chuyển điểm đo ô nhiễm ra xa đường.', 'Phát triển giao thông công cộng sạch và hạ tầng đi bộ, xe đạp.', 'Khuyến khích sử dụng thêm xe cá nhân chạy xăng.'],
        answer: 2,
        explanation: 'Giao thông công cộng sạch và phương thức đi lại ít phát thải giúp giảm nhu cầu dùng xe cá nhân chạy nhiên liệu hoá thạch. Đổi chỗ đo không làm giảm nguồn thải.',
      },
    },
    {
      id: 'environment-water', title: 'Nước', sourceNote: `${textbook(105)} Tình huống lưu vực sông giả định.`,
      exercise: {
        evidence: ['Nước thải chưa xử lí từ các cơ sở phía thượng nguồn đang chảy vào sông.', 'Người dân phía hạ lưu cũng sử dụng nguồn nước này.'],
        question: 'Biện pháp nào xử lí đúng nguồn gây ô nhiễm?',
        options: ['Xử lí nước thải đạt yêu cầu trước khi xả và phối hợp quản lí cả lưu vực.', 'Dời ống xả xuống hạ lưu, giữ nguyên chất lượng nước thải.', 'Pha loãng để không còn nhìn thấy màu nước thải.', 'Chỉ làm đẹp bờ sông, không kiểm soát nước thải.'],
        answer: 0,
        explanation: 'Cần ngăn chất ô nhiễm vào sông và phối hợp thượng lưu – hạ lưu. Chuyển điểm xả chỉ chuyển tác động sang nơi khác; pha loãng không thay cho xử lí.',
      },
    },
    {
      id: 'environment-biodiversity', title: 'Đa dạng sinh học', sourceNote: `${textbook(105)} Tình huống sinh cảnh giả định.`,
      exercise: {
        evidence: ['Một khu rừng bị chia cắt làm nơi sống của nhiều loài bị thu hẹp.', 'Mục tiêu là bảo vệ các loài cùng môi trường sống của chúng.'],
        question: 'Giải pháp nào phù hợp nhất?',
        options: ['Chỉ bảo vệ một cây, tiếp tục phá phần rừng còn lại.', 'Thay toàn bộ rừng bằng bãi đỗ xe.', 'Chỉ đặt tên cho khu rừng, không thay đổi cách khai thác.', 'Bảo vệ, phục hồi sinh cảnh và quản lí khai thác rừng bền vững.'],
        answer: 3,
        explanation: 'Các loài phụ thuộc vào nơi sống và mối liên hệ với sinh vật khác. Bảo vệ sinh cảnh, phục hồi phần bị suy thoái và khai thác bền vững giúp bảo tồn cả hệ sinh thái.',
      },
    },
    {
      id: 'environment-climate', title: 'Biến đổi khí hậu', sourceNote: `${textbook(106)} Phân biệt mục tiêu của các biện pháp; tình huống giả định.`,
      exercise: {
        table: { title: 'Hai nhóm hành động trong tình huống giả định', columns: ['Nhóm', 'Hành động'], rows: [['A', 'Thay một phần điện từ nhiên liệu hoá thạch bằng năng lượng tái tạo'], ['B', 'Lập cảnh báo lũ và phương án sơ tán cho vùng có nguy cơ']] },
        question: 'Cách phân biệt nào đúng?',
        options: ['A và B đều chỉ có tác dụng đổi nơi xảy ra thiên tai.', 'A góp phần giảm phát thải; B giúp thích ứng, hạn chế thiệt hại.', 'A giúp thích ứng với lũ; B trực tiếp thay thế nhiên liệu hoá thạch.', 'Có cảnh báo lũ thì không cần giảm phát thải nữa.'],
        answer: 1,
        explanation: 'Giảm phát thải tác động vào nguyên nhân gây biến đổi khí hậu. Thích ứng giúp giảm mức dễ bị tổn thương trước tác động đã hoặc có thể xảy ra. Hai nhóm giải pháp bổ sung cho nhau.',
      },
    },
  ],
  'geo7-b04': [
    {
      id: 'eu-market', title: 'Thị trường chung', sourceNote: `${textbook(108)} Đối chiếu thêm About the EU của Liên minh châu Âu; ví dụ giao dịch là giả định.`,
      exercise: {
        evidence: ['Thị trường chung EU tạo thuận lợi cho lưu thông hàng hoá, dịch vụ, con người và vốn theo các quy định chung.', 'Một doanh nghiệp giả định mua nguyên liệu từ nước thành viên khác rồi bán sản phẩm trong thị trường chung.'],
        question: 'Lợi ích nào phù hợp với ví dụ này?',
        options: ['Mở rộng nguồn cung và thị trường tiêu thụ, nhưng vẫn phải tuân thủ quy định chung.', 'Được bỏ qua mọi tiêu chuẩn về sản phẩm.', 'Mọi hàng hoá đều có giá bằng nhau tại mọi nơi.', 'Doanh nghiệp không còn phải cạnh tranh.'],
        answer: 0,
        explanation: 'Thị trường chung tạo cơ hội tiếp cận nguồn cung và người mua rộng hơn. Điều đó không có nghĩa mọi giá bán bằng nhau, không còn cạnh tranh hoặc không còn quy định.',
      },
    },
    {
      id: 'eu-euro', title: 'EU và đồng euro', sourceNote: 'Nguồn: Ủy ban châu Âu, EU countries and the euro; tình huống giả định, không dùng số thành viên hiện tại.',
      exercise: {
        table: { title: 'Hai nước thành viên EU giả định', columns: ['Nước', 'Thành viên EU', 'Đã sử dụng euro'], rows: [['A', 'Có', 'Có'], ['B', 'Có', 'Chưa']] },
        question: 'Kết luận nào đúng từ dữ kiện?',
        options: ['Nước B chắc chắn không nằm ở châu Âu.', 'EU và khu vực euro luôn có thành viên giống hệt nhau.', 'Là thành viên EU không đồng nghĩa đã sử dụng đồng euro.', 'Bảng cho biết mọi nước châu Âu đều thuộc EU.'],
        answer: 2,
        explanation: 'EU là một liên kết kinh tế – chính trị; khu vực euro gồm các thành viên EU đã đưa euro vào sử dụng. Hai phạm vi này cần được phân biệt; bảng giả định không mô tả tình trạng của một nước cụ thể.',
      },
    },
    {
      id: 'eu-economy', title: 'Đọc dữ liệu kinh tế', sourceNote: `${textbook(108)} Bảng GDP và GDP/người năm 2020. Giữ số liệu lịch sử của SGK, không dùng để xếp hạng hiện tại.`,
      comparison: { title: 'GDP năm 2020 theo bảng SGK', unit: 'tỉ USD', rows: ECONOMIC_CENTRES_2020.map(row => ({ label: row.name, value: row.gdp })) },
      exercise: {
        table: { title: 'Các trung tâm kinh tế trong bảng SGK, năm 2020', columns: ['Trung tâm', 'GDP (tỉ USD)', 'GDP/người (USD/năm)'], rows: ECONOMIC_CENTRES_2020.map(row => [row.name, row.gdp.toLocaleString('vi-VN'), row.perCapita.toLocaleString('vi-VN')]) },
        question: 'So sánh EU với Nhật Bản trong cùng bảng năm 2020, nhận xét nào đúng?',
        options: ['EU có cả GDP và GDP/người thấp hơn Nhật Bản.', 'EU có GDP lớn hơn nhưng GDP/người thấp hơn Nhật Bản.', 'GDP/người là thu nhập bằng nhau của mọi người dân.', 'GDP và GDP/người dùng cùng đơn vị nên có thể cộng trực tiếp.'],
        answer: 1,
        explanation: '15.276 > 4.975 tỉ USD, nhưng 34.115 < 39.539 USD/người/năm. GDP phản ánh quy mô nền kinh tế; GDP/người là mức bình quân, không phải thu nhập bằng nhau của từng người.',
      },
    },
  ],
};

export const GRADE_7_EUROPE_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    lessonId: 'geo7-b02', grade: 7, kind: 'europe_study', updatedAt: '2026-11-13',
    title: 'Đọc cơ cấu dân cư và đô thị hoá',
    lead: 'Chọn từng tình huống, đọc dữ kiện rồi kiểm tra cách hiểu về dân cư châu Âu.',
    sectionIds: ['geo7-b02-sgk-1', 'geo7-b02-sgk-2', 'geo7-b02-sgk-3'],
    syntheticLabel: 'Số liệu lịch sử năm 1990, 2020 từ SGK; tình huống di cư được ghi riêng là giả định.',
  },
  {
    lessonId: 'geo7-b03', grade: 7, kind: 'europe_study', updatedAt: '2026-11-13',
    title: 'Từ vấn đề môi trường đến giải pháp',
    lead: 'Tìm nguyên nhân trong mỗi tình huống và chọn biện pháp tác động đúng vào vấn đề.',
    sectionIds: ['geo7-b03-sgk-1', 'geo7-b03-sgk-2', 'geo7-b03-sgk-3'],
    syntheticLabel: 'Tình huống giả định để vận dụng kiến thức; không phải báo cáo của địa phương cụ thể.',
  },
  {
    lessonId: 'geo7-b04', grade: 7, kind: 'europe_study', updatedAt: '2026-11-13',
    title: 'Hiểu liên kết và sức mạnh kinh tế của EU',
    lead: 'Phân biệt EU với khu vực euro, tìm hiểu thị trường chung và đọc bảng kinh tế cùng năm.',
    sectionIds: ['geo7-b04-sgk-1', 'geo7-b04-sgk-2'],
    syntheticLabel: 'GDP và GDP/người dùng số liệu SGK năm 2020; các nước A, B và giao dịch là giả định.',
  },
];
