import { GRADE_12_CLOSING_VISUALS } from './grade12ClosingLearning';
import { GRADE_12_INDUSTRY_REGIONS_VISUALS } from './grade12IndustryRegionsLearning';
import {GRADE_12_GDP_EXERCISE,GRADE_12_GDP_EXERCISE_NOTE,GRADE_12_U56_U58_VISUALS} from './grade12OpeningLearning';
import {VisualLessonSpec} from '../types/visualLearning';
import {GRADE_11_REGIONS_VISUALS} from './grade11RegionsLearning';
import {GRADE_11_SOUTH_AFRICA_VISUALS} from './grade11SouthAfricaLearning';
import {GRADE_8_OPENING_VISUALS} from './grade8OpeningLearning';
import {GRADE_8_WATER_ENVIRONMENT_VISUALS} from './grade8WaterEnvironmentLearning';
import {GRADE_9_OPENING_VISUALS} from './grade9OpeningLearning';
import {GRADE_9_AGRICULTURE_INDUSTRY_VISUALS} from './grade9AgricultureIndustryLearning';
import {GRADE_9_SERVICES_REGIONS_VISUALS} from './grade9ServicesRegionsLearning';
import {GRADE_9_COMMON_TOPICS_VISUALS} from './grade9CommonTopicsLearning';
import {GRADE_10_PRACTICE_VISUALS} from './grade10PracticeLearning';
import {GRADE_10_ADVANCED_VISUALS} from './grade10AdvancedLearning';
import {GRADE_11_CHAIN_EXERCISE,GRADE_11_CHAIN_LIMIT,GRADE_11_OPENING_VISUALS} from './grade11OpeningLearning';
import {GRADE_10_MAP_METHODS_EXERCISE,GRADE_10_MAP_METHODS_LIMIT,GRADE_10_REVIEWED_VISUALS} from './grade10ReviewedLearning';
import {GRADE_6_VISUALS} from './grade6VisualLearning';
import {GRADE_7_EUROPE_VISUALS} from './grade7EuropeLearning';
import {GRADE_7_ASIA_VISUALS} from './grade7AsiaLearning';
import {GRADE_7_ASIA_REGIONS_VISUALS} from './grade7AsiaRegionsLearning';
import {GRADE_7_AFRICA_VISUALS} from './grade7AfricaLearning';
import {GRADE_7_AFRICA_PRACTICE_VISUALS} from './grade7AfricaPracticeLearning';
import {GRADE_7_NORTH_AMERICA_VISUALS} from './grade7NorthAmericaLearning';
import {GRADE_7_SOUTH_AMERICA_VISUALS} from './grade7SouthAmericaLearning';
import {GRADE_7_OCEANIA_ANTARCTICA_VISUALS} from './grade7OceaniaAntarcticaLearning';
import {GRADE_7_COMMON_TOPICS_VISUALS} from './grade7CommonTopicsLearning';

const visualLessons:Omit<VisualLessonSpec,'reviewStatus'>[]=[
  {lessonId:'geo6-b01',grade:6,kind:'coordinates',updatedAt:'2026-11-15',title:'Một điểm, hai thành phần tọa độ',lead:'Di chuyển điểm A để đọc vĩ độ và kinh độ, rồi thử đọc và đặt điểm trên lưới.',sectionIds:['geo6-b01-sgk-1','geo6-b01-sgk-2'],syntheticLabel:'Lưới phẳng giản lược và điểm giả định; số đo góc không biểu diễn khoảng cách km. Bài luyện ghi (vĩ độ, kinh độ); B/N/Đ/T là Bắc/Nam/Đông/Tây trong tiếng Việt. Hai mép 180°Đ/T là cùng kinh tuyến; tại cực, các kinh tuyến gặp nhau.',prompt:'Điểm A có tọa độ (15°N, 30°T). A nằm ở những bán cầu nào?',hint:'Vĩ độ 15°N thuộc bán cầu Nam. Kinh độ 30°T thuộc bán cầu Tây.'},
  {
    lessonId: 'geo6-b02', grade: 6, kind: 'map_orientation',
    title: 'Đọc lưới và tìm phương hướng',
    lead: 'Làm nổi bật từng hệ đường để so sánh hai mẫu lưới. Sau đó đọc mũi tên Bắc và xác định hướng từ A đến B.',
    sectionIds: ['geo6-b02-sgk-2', 'geo6-b02-sgk-3'],
    syntheticLabel: 'Hai mẫu lưới giản lược và điểm giả định, không phải bản đồ dùng đo diện tích hay khoảng cách. Xác định hướng theo mũi tên Bắc của từng tình huống, kể cả khi hướng đó không ở phía trên trang.',
    updatedAt: '2026-11-15',
    prompt: 'Nếu mũi tên Bắc chỉ sang phải trang giấy, hướng Tây ở phía nào?',
    hint: 'Tây cách Bắc một góc vuông ngược chiều kim đồng hồ. Trên sơ đồ này, Tây chỉ lên phía trên trang.',
  },
  {
    lessonId: 'geo6-b03', grade: 6, kind: 'map_scale',
    title: 'Từ số đo trên bản đồ đến khoảng cách thực tế',
    lead: 'Chọn một mẫu, đọc tỉ lệ số và thước tỉ lệ, rồi tính khoảng cách theo số đo đã cho.',
    sectionIds: ['geo6-b03-sgk-1', 'geo6-b03-sgk-2'],
    syntheticLabel: 'Số đo và khoảng cách giả định. Dùng độ dài cm đã cho; kích thước hiển thị thay đổi theo màn hình, không đo cm trực tiếp trên hình. Thanh thước minh hoạ cùng quan hệ đổi độ dài.',
    updatedAt: '2026-11-15',
    prompt: 'Sau khi nhân số đo theo cm với mẫu số tỉ lệ, em có kết quả theo đơn vị nào?',
    hint: 'Kết quả vẫn tính bằng cm. Chia cho 100.000 để đổi sang km.',
  },
  {
    lessonId: 'geo6-b04', grade: 6, kind: 'map_legend',
    title: 'Từ bảng chú giải đến đường đi',
    lead: 'Chọn kí hiệu để tìm đối tượng trên lược đồ. Đối chiếu khoảng cách và điều kiện để chọn tuyến phù hợp.',
    sectionIds: ['geo6-b04-sgk-1', 'geo6-b04-sgk-2', 'geo6-b04-sgk-3'],
    syntheticLabel: 'Địa điểm, tuyến và chiều dài là giả định; kí hiệu chỉ có ý nghĩa theo chú giải của hình này. Dùng độ dài đã cho, không đo trên nét vẽ. Chỉ chọn tuyến trong các phương án đi được; chưa đủ dữ kiện để kết luận nhanh nhất.',
    updatedAt: '2026-11-15',
    prompt: 'Ngoài độ dài, em cần đọc thêm dữ kiện nào để chọn đường đi?',
    hint: 'Kiểm tra các tuyến đang mở và điều kiện từng đoạn đường, rồi so sánh độ dài các tuyến có thể đi.',
  },
  {
    lessonId: 'geo6-b05', grade: 6, kind: 'memory_map',
    title: 'Dựng lại một tuyến đường từ trí nhớ',
    lead: 'Quan sát điểm xuất phát, các mốc và hướng đi. Khi đã nhớ, thử dựng lại từng chặng rồi đối chiếu với mẫu.',
    sectionIds: ['geo6-b05-sgk-1', 'geo6-b05-sgk-2'],
    syntheticLabel: 'Tuyến và các mốc là giả định, Bắc ở phía trên. Chặng Cổng trường → Cây đa → Nhà văn hoá → Thư viện luyện thứ tự và hướng, không cho khoảng cách đo đạc. Trái/phải phụ thuộc chiều đi; hoạt động không đánh giá bản vẽ một khu vực của em.',
    updatedAt: '2026-11-15',
    prompt: 'Khi vẽ lược đồ trí nhớ, chi tiết nào giúp người xem theo được tuyến?',
    hint: 'Ghi điểm xuất phát và đích, sắp xếp các mốc theo thứ tự, nối các chặng và chỉ hướng đi.',
  },
  ...GRADE_6_VISUALS,
  {lessonId:'geo7-b01',grade:7,kind:'europe',updatedAt:'2026-11-13',title:'Kết nối các đặc điểm tự nhiên châu Âu',lead:'Chọn một nhánh để xem đặc điểm, rồi thử giải thích khí hậu và đọc nơi đổ nước của các sông lớn.',sectionIds:['geo7-b01-sgk-2'],syntheticLabel:'Sơ đồ khái niệm không thể hiện vị trí hay tỉ lệ bản đồ; tình huống so sánh khí hậu là giả định.',prompt:'Vì sao miền ven Đại Tây Dương thường có mùa đông ôn hòa hơn vùng sâu trong nội địa?',hint:'Ảnh hưởng của biển góp phần điều hòa nhiệt độ. Khi giải thích một nơi cụ thể, cần kết hợp vị trí, gió, dòng biển và địa hình.'},
  ...GRADE_7_EUROPE_VISUALS,
  ...GRADE_7_ASIA_VISUALS,
  ...GRADE_7_ASIA_REGIONS_VISUALS,
  ...GRADE_7_AFRICA_VISUALS,
  ...GRADE_7_AFRICA_PRACTICE_VISUALS,
  ...GRADE_7_NORTH_AMERICA_VISUALS,
  ...GRADE_7_SOUTH_AMERICA_VISUALS,
  ...GRADE_7_OCEANIA_ANTARCTICA_VISUALS,
  ...GRADE_7_COMMON_TOPICS_VISUALS,
  ...GRADE_8_WATER_ENVIRONMENT_VISUALS,
  ...GRADE_8_OPENING_VISUALS,
  ...GRADE_9_OPENING_VISUALS,
  ...GRADE_9_AGRICULTURE_INDUSTRY_VISUALS,
  ...GRADE_9_SERVICES_REGIONS_VISUALS,
  ...GRADE_9_COMMON_TOPICS_VISUALS,
  ...GRADE_10_PRACTICE_VISUALS,
  {lessonId:'geo10-b02',grade:10,kind:'map_methods',title:'Một lược đồ, năm cách biểu hiện',lead:'Chuyển phương pháp và đọc chú giải để thấy mỗi cách trả lời một loại câu hỏi.',sectionIds:['geo10-b02-sgk-1','geo10-b02-sgk-2','geo10-b02-sgk-3','geo10-b02-sgk-4','geo10-b02-sgk-5'],syntheticLabel:GRADE_10_MAP_METHODS_LIMIT,updatedAt:'2026-11-16',exercise:GRADE_10_MAP_METHODS_EXERCISE,prompt:'Muốn thể hiện hướng vận chuyển hàng, em chọn phương pháp nào?',hint:'Chọn kí hiệu đường chuyển động. Đầu mũi tên chỉ hướng; độ rộng chỉ quy mô khi chú giải có quy định.'},
  ...GRADE_10_REVIEWED_VISUALS,
  {lessonId:'geo11-b02',grade:11,kind:'production_chain',title:'Theo dấu một chuỗi sản xuất',lead:'Chọn từng công đoạn, rồi thử một tình huống gián đoạn để quan sát mối liên hệ.',sectionIds:['geo11-b02-sgk2-t1'],syntheticLabel:GRADE_11_CHAIN_LIMIT,updatedAt:'2026-11-17',exercise:GRADE_11_CHAIN_EXERCISE,prompt:'Nếu khâu làm linh kiện bị gián đoạn, khâu lắp ráp có thể chịu ảnh hưởng gì?',hint:'Khâu lắp ráp có thể thiếu linh kiện và chậm tiến độ. Liên kết sản xuất tạo ra sự phụ thuộc giữa các công đoạn, đồng thời mở cơ hội hợp tác.'},
  ...GRADE_10_ADVANCED_VISUALS,
  ...GRADE_11_OPENING_VISUALS,
  ...GRADE_11_REGIONS_VISUALS,
  ...GRADE_11_SOUTH_AFRICA_VISUALS,
  ...GRADE_12_U56_U58_VISUALS,
  ...GRADE_12_INDUSTRY_REGIONS_VISUALS,
  ...GRADE_12_CLOSING_VISUALS,
  {lessonId:'geo12-b11',grade:12,kind:'sector_shares',title:'Tỉ trọng đổi bao nhiêu điểm phần trăm?',lead:'So sánh cơ cấu của ba nhóm ngành tại thời điểm A và B; chọn từng nhóm để đọc mức thay đổi.',sectionIds:['geo12-b11-sgk2-t2'],syntheticLabel:'Cơ cấu giá trị ba nhóm ngành giả định · không phải thống kê GDP thực'+GRADE_12_GDP_EXERCISE_NOTE,updatedAt:'2026-11-17',exercise:GRADE_12_GDP_EXERCISE,prompt:'Tỉ trọng giảm có đủ để kết luận giá trị sản xuất giảm không?',hint:'Chưa đủ. Tỉ trọng là phần của một tổng; giá trị tuyệt đối còn phụ thuộc quy mô tổng tại từng thời điểm.'},
];
export const VISUAL_LESSONS:VisualLessonSpec[]=visualLessons.map(spec=>({...spec,reviewStatus:'in_review'}));
const byId=new Map(VISUAL_LESSONS.map(item=>[item.lessonId,item]));
export const getVisualLesson=(id:string)=>byId.get(id);
export const getGradeVisualLesson=(grade:number)=>VISUAL_LESSONS.find(item=>item.grade===grade);
