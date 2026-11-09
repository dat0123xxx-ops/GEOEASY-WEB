import { Hemisphere, MonsoonRegionId, WeatherState, WeatherView } from '../types/earthSystems';

export const WEATHER_COLORS = { low: '#ed997b', high: '#91cddd', air: '#d5edf1', january: '#dfbc73', july: '#83d3bc', itcz: '#c4b2eb' };

export const WEATHER_SOURCES = [
  { id: 'nws-pressure', title: 'NOAA/NWS · Khí áp, đối lưu và lực tác động lên gió', url: 'https://www.weather.gov/jkl/education' },
  { id: 'met-wind', title: 'Met Office · Gió quanh áp cao, áp thấp và hai bán cầu', url: 'https://weather.metoffice.gov.uk/learn-about/weather/how-weather-works/high-and-low-pressure/wind-flow' },
  { id: 'noaa-circulation', title: 'NOAA · Hoàn lưu khí quyển toàn cầu', url: 'https://www.noaa.gov/jetstream/global/global-atmospheric-circulations' },
  { id: 'met-itcz', title: 'Met Office · Dải hội tụ nhiệt đới dịch chuyển theo mùa', url: 'https://weather.metoffice.gov.uk/learn-about/weather/atmosphere/intertropical-convergence-zone' },
  { id: 'nws-monsoon', title: 'NOAA/NWS · Gió mùa Nam Á tháng 1 và tháng 7', url: 'https://www.weather.gov/twc/Monsooninfo' },
  { id: 'bom-monsoon', title: 'BOM · Gió mùa ở Bắc Ô-xtrây-li-a', url: 'https://www.bom.gov.au/resources/learn-and-explore/climate-knowledge-centre/climate-factors/monsoon' },
  { id: 'fao-west-africa', title: 'FAO · Khí hậu và dòng gió mùa Tây Phi', url: 'https://www.fao.org/4/x6543e/x6543e01.htm' },
  { id: 'vnmha-monsoon', title: 'Cục Khí tượng Thủy văn · Đặc điểm gió mùa Việt Nam', url: 'https://vnmha.mae.gov.vn/khi-hau-nhiet-doi-am-gio-mua-co-nhung-dac-trung-gi-noi-bat-16096.htm' },
];

interface WeatherTopic {
  id: WeatherView;
  name: string;
  short: string;
  summary: string;
  remember: string;
  sourceIds: string[];
  reviewStatus: 'in_review';
  question: { question: string; options: string[]; answer: number; explanation: string };
}

export const WEATHER_TOPICS: WeatherTopic[] = [
  {
    id: 'formation', name: 'Hình thành khí áp', short: 'Cột khí · đối lưu',
    summary: 'Khí áp tại bề mặt liên quan đến trọng lượng cột không khí phía trên. Quan sát đối lưu và sự phân bố lại không khí giữa hai vùng cùng độ cao.',
    remember: 'Khí áp chịu ảnh hưởng của nhiệt và hoàn lưu. Áp cao cận nhiệt hình thành chủ yếu do không khí hạ xuống trong hoàn lưu.',
    sourceIds: ['nws-pressure', 'noaa-circulation'], reviewStatus: 'in_review',
    question: {
      question: 'Trong mô hình hai cột khí cùng độ cao, vùng bớt không khí phía trên có xu hướng thế nào?',
      options: ['Khí áp mặt đất giảm tương đối.', 'Khí áp luôn tăng.', 'Khí áp luôn cân bằng giữa hai vùng.', 'Áp cao phát triển do cột khí nhẹ hơn.'],
      answer: 0,
      explanation: 'Cột khí bớt khối lượng nên sức nén xuống bề mặt giảm. Giãn nở và phân bố lại không khí là hai bước khác nhau.',
    },
  },
  {
    id: 'circulation', name: 'Gió quanh tâm áp', short: 'Áp cao/thấp · bán cầu',
    summary: 'Gần mặt đất, gió hội tụ vào áp thấp và phân kỳ khỏi áp cao. Trái Đất tự quay làm chiều xoáy khác nhau giữa hai bán cầu. Ma sát góp phần làm gió cắt qua đường đẳng áp.',
    remember: 'Đọc chiều xoáy khi nhìn từ trên xuống, với Bắc ở trên. Thanh dịch tâm cho thấy cả vùng gió có thể di chuyển cùng tâm áp.',
    sourceIds: ['met-wind', 'nws-pressure'], reviewStatus: 'in_review',
    question: {
      question: 'Nhìn từ trên xuống ở Bắc bán cầu, gió gần mặt đất quanh áp thấp thường thế nào?',
      options: ['Cùng chiều kim đồng hồ và đi ra.', 'Ngược chiều kim đồng hồ và đi vào.', 'Cùng chiều kim đồng hồ và đi vào.', 'Ngược chiều kim đồng hồ và đi ra.'],
      answer: 1,
      explanation: 'Ở Bắc bán cầu, dòng gần mặt đất quanh áp thấp xoáy ngược chiều kim đồng hồ và hội tụ. Nam bán cầu có chiều xoáy ngược lại.',
    },
  },
  {
    id: 'belts', name: 'Đai khí áp theo mùa', short: 'Địa cầu · dịch chuyển',
    summary: 'Các đai áp thấp nằm gần Xích đạo và ôn đới. Các đai áp cao nằm ở cận nhiệt và cực. Sự phân bố thay đổi theo mùa, lục địa và đại dương.',
    remember: 'Vĩ độ và mức dịch chuyển của các vòng là quy ước. Trên thực tế, các đai bị chia cắt và dải hội tụ có thể dịch xa hơn trên đất liền.',
    sourceIds: ['noaa-circulation', 'met-itcz', 'natural-earth'], reviewStatus: 'in_review',
    question: {
      question: 'Những yếu tố nào làm vị trí các đai khí áp thay đổi?',
      options: ['Chỉ độ dài kinh tuyến.', 'Chỉ khoảng cách tới cực.', 'Mùa và sự phân bố lục địa, đại dương.', 'Chỉ số lượng quốc gia.'],
      answer: 2,
      explanation: 'Hoàn lưu thay đổi theo mùa. Lục địa và đại dương hấp thụ nhiệt khác nhau, làm phân bố áp cao, áp thấp phức tạp hơn các vòng đai khái quát.',
    },
  },
  {
    id: 'monsoon', name: 'Gió mùa trên Trái Đất', short: 'Tháng 1 ↔ tháng 7',
    summary: 'Gió đổi hướng theo mùa cùng với hoàn lưu, tương phản nhiệt lục địa–đại dương và sự dịch chuyển của dải hội tụ. Chọn một khu vực để đối chiếu hai tháng điển hình.',
    remember: 'Tên gió chỉ hướng gió thổi từ đó tới. Gió Tây Nam đi về phía Đông Bắc. H/L và đường gió thể hiện các vị trí, hướng đi quy ước.',
    sourceIds: ['nws-monsoon', 'bom-monsoon', 'fao-west-africa', 'vnmha-monsoon', 'met-itcz', 'natural-earth'], reviewStatus: 'in_review',
    question: {
      question: 'Đặc điểm nào giúp phân biệt gió mùa với các hệ gió thổi thường xuyên?',
      options: ['Không khí đứng yên trong nửa năm.', 'Gió chỉ thổi vào ban đêm.', 'Lượng mưa giống nhau ở mọi nơi.', 'Hướng gió có sự đổi rõ rệt theo mùa.'],
      answer: 3,
      explanation: 'Gió mùa đổi hướng theo mùa. Mưa và thời gian hoạt động khác nhau theo khu vực, địa hình và từng đợt gió.',
    },
  },
];
export const getWeatherTopic = (id: unknown) => WEATHER_TOPICS.find(item => item.id === id);

export const FORMATION_STAGES = [
  { name: 'Hai cột khí', text: 'Ban đầu hai vùng cùng độ cao có lượng không khí tương đương.' },
  { name: 'Nóng – lạnh', text: 'Bên ấm nở ra, bên lạnh co lại. Lượng không khí ở mỗi cột còn như ban đầu.' },
  { name: 'Phân bố lại', text: 'Trong hoàn lưu đang phát triển, dòng trên cao chuyển bớt không khí sang phía bên kia.' },
  { name: 'Dòng bù', text: 'Hai vùng có khí áp khác nhau. Dòng khí gần mặt đất thổi từ phía áp cao về phía áp thấp.' },
];

const FEATURES = {
  formation: [
    { id: 'warm-column', name: 'Cột khí ấm', detail: 'Không khí nở ra khi nóng lên và có chuyển động đi lên trong hoàn lưu này.' },
    { id: 'cold-column', name: 'Cột khí lạnh', detail: 'Không khí co lại khi lạnh đi và có chuyển động đi xuống trong hoàn lưu này.' },
    { id: 'upper-flow', name: 'Dòng trên cao', detail: 'Dòng khí phân bố lại khối lượng và làm thay đổi sức nén tương đối ở bề mặt.' },
    { id: 'surface-flow', name: 'Gió gần mặt đất', detail: 'Dòng bù đi từ phía áp cao về phía áp thấp trong cảnh đối lưu nhiệt.' },
  ],
  circulation: [
    { id: 'pressure-center', name: 'Tâm khí áp', detail: 'H là áp cao, L là áp thấp tương đối so với vùng xung quanh.' },
    { id: 'surface-flow', name: 'Gió gần mặt đất', detail: 'Mũi tên chỉ chiều dòng khí. Các đường vòng mảnh là đường đẳng áp quy ước.' },
  ],
  belts: [
    { id: 'equatorial-low', name: 'Áp thấp gần Xích đạo', detail: 'Không khí hội tụ và đi lên. Dải hội tụ dịch Bắc–Nam theo mùa.' },
    { id: 'subtropical-high', name: 'Áp cao cận nhiệt', detail: 'Không khí hạ xuống trong hoàn lưu, tạo áp cao có nguồn gốc động lực.' },
    { id: 'subpolar-low', name: 'Áp thấp ôn đới', detail: 'Sơ đồ khái quát đặt gần khoảng 50–60° ở hai bán cầu.' },
    { id: 'polar-high', name: 'Áp cao cực', detail: 'Vùng áp cao khái quát ở gần hai cực.' },
  ],
  monsoon: [
    { id: 'seasonal-high', name: 'Áp cao theo mùa', detail: 'H chỉ vùng áp tương đối cao trong sơ đồ mùa đang chọn.' },
    { id: 'seasonal-low', name: 'Áp thấp theo mùa', detail: 'L chỉ vùng áp tương đối thấp, thay đổi cùng hoàn lưu mùa.' },
    { id: 'monsoon-wind', name: 'Hướng gió mùa', detail: 'Mũi tên đi từ nơi gió xuất phát tới nơi đến. Đường gió minh họa hướng dòng khí điển hình.' },
    { id: 'itcz', name: 'Dải hội tụ nhiệt đới', detail: 'Dải gần Xích đạo dịch theo mùa, thường xa hơn trên đất liền.' },
  ],
} as const;
export const getWeatherFeatures = (view: WeatherView) => FEATURES[view];

interface SeasonPattern {
  wind: string;
  text: string;
  high: [number, number];
  low: [number, number];
  route: [number, number][];
}
interface MonsoonRegion {
  id: MonsoonRegionId;
  name: string;
  focus: [number, number];
  january: SeasonPattern;
  july: SeasonPattern;
  sourceIds: string[];
  note: string;
}

// The coordinates define teaching schematics. They do not encode measured weather.
export const MONSOON_REGIONS: MonsoonRegion[] = [
  {
    id: 'south-asia', name: 'Nam Á', focus: [78, 18],
    january: { wind: 'Đông Bắc', text: 'Mùa đông Bắc bán cầu, lục địa lạnh tương đối và gió thường thổi từ lục địa về biển.', high: [90, 42], low: [65, -10], route: [[95, 32], [86, 25], [77, 17], [67, 7]] },
    july: { wind: 'Tây Nam', text: 'Mùa hạ, lục địa nóng hơn tương đối và dòng khí ẩm từ Ấn Độ Dương đi vào Nam Á.', high: [62, -25], low: [78, 28], route: [[65, -15], [57, -3], [65, 8], [75, 17], [83, 24]] },
    sourceIds: ['nws-monsoon'], note: 'Gió Tây Nam là đoạn dòng khí ở phía Bắc Xích đạo. Lượng mưa thay đổi theo địa điểm.',
  },
  {
    id: 'southeast-asia', name: 'Đông Nam Á', focus: [107, 16],
    january: { wind: 'Đông Bắc', text: 'Gió từ phía lục địa châu Á ảnh hưởng tới khu vực, với tác động khác nhau theo vĩ độ và địa hình.', high: [112, 42], low: [108, -8], route: [[122, 35], [115, 27], [109, 20], [105, 10]] },
    july: { wind: 'Tây Nam', text: 'Dòng Tây Nam ẩm có vai trò quan trọng ở nhiều nơi trong mùa hạ, đặc biệt Nam Bộ và Tây Nguyên.', high: [72, -25], low: [105, 28], route: [[82, -12], [83, -2], [94, 6], [104, 12], [110, 18]] },
    sourceIds: ['vnmha-monsoon', 'nws-monsoon'], note: 'Ở Việt Nam, gió Đông Bắc hoạt động theo đợt. Gió Tây Nam có thể gây phơn ở Trung Bộ, nơi mùa mưa thường lệch về thu–đông.',
  },
  {
    id: 'west-africa', name: 'Tây Phi', focus: [-2, 13],
    january: { wind: 'Đông Bắc (Harmattan)', text: 'Dòng từ lục địa Sahara thường khô, tiến xa hơn về phía Nam trong mùa đông.', high: [12, 28], low: [-12, -5], route: [[16, 25], [10, 19], [2, 13], [-6, 7]] },
    july: { wind: 'Tây Nam', text: 'Dòng ẩm từ Đại Tây Dương đi vào lục địa và tiến xa hơn về phía Bắc.', high: [-25, -20], low: [4, 22], route: [[-21, -8], [-14, 0], [-7, 8], [1, 17]] },
    sourceIds: ['fao-west-africa', 'met-itcz'], note: 'Chọn hai tháng để so sánh gió từ Sahara và gió ẩm từ Đại Tây Dương.',
  },
  {
    id: 'australia', name: 'Bắc Ô-xtrây-li-a', focus: [130, -13],
    january: { wind: 'Tây Bắc', text: 'Mùa hạ Nam bán cầu, các đợt gió mùa Tây Bắc ẩm có thể hoạt động ở miền Bắc.', high: [105, 25], low: [132, -17], route: [[112, -2], [118, -7], [124, -12], [130, -16]] },
    july: { wind: 'Đông–Đông Nam', text: 'Mùa đông Nam bán cầu, gió Đông hoặc Đông Nam thịnh hành và tương đối khô hơn.', high: [143, -29], low: [118, 5], route: [[148, -26], [141, -20], [132, -13], [122, -6]] },
    sourceIds: ['bom-monsoon'], note: 'Gió mùa thường hoạt động theo đợt trong tháng 11–4. Tháng 1 ở đây là mùa hạ Nam bán cầu.',
  },
];
export const getMonsoonRegion = (id: unknown) => MONSOON_REGIONS.find(item => item.id === id);
export function defaultWeatherState(focus?: string): WeatherState {
  return { view: getWeatherTopic(focus)?.id ?? 'formation', pressure: 'low', hemisphere: 'north', thermal: 'warm', season: 0, region: 'southeast-asia', centerShift: 0, feature: '' };
}
export const hemisphereName = (value: Hemisphere) => value === 'north' ? 'Bắc bán cầu' : value === 'south' ? 'Nam bán cầu' : 'Xích đạo';
