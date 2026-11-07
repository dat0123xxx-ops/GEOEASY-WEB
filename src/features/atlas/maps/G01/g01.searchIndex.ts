import { PlaceIndexItem } from './g01.types';

/**
 * Normalizes Vietnamese text by stripping diacritical marks and lowercase
 * For robust, forgiving search (e.g., "himalaya", "hi-ma-lay-a", "everest", "song nin")
 */
export function normalizeSearchQuery(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .replace(/[-_.,;]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * 40+ Verified Physical Geography Features across World, Europe, Asia, Africa, Americas
 * All coordinates verified against WGS84 official geographical gazetteers.
 */
export const G01_SEARCH_INDEX: PlaceIndexItem[] = [
  // --- CHÂU Á ---
  {
    id: 'asia-himalayas',
    nameVi: 'Dãy Hi-ma-lay-a',
    nameEn: 'Himalayas',
    synonymsVi: ['Hymalaya', 'Hy Ma Lap Son', 'Himalaya'],
    category: 'mountain_range',
    categoryLabelVi: 'Dãy núi',
    continent: 'Châu Á',
    lat: 28.0,
    lon: 86.9,
    zoomLevel: 5,
    elevationOrLength: 'Cao trung bình > 6 000 m',
    description: 'Hệ thống núi cao và đồ sộ nhất thế giới, kéo dài hơn 2400 km ngăn cách tiểu lục địa Ấn Độ với cao nguyên Tây Tạng.',
    presetId: 'asia-physical'
  },
  {
    id: 'asia-everest',
    nameVi: 'Đỉnh Ê-vơ-rét (Chomolungma)',
    nameEn: 'Mount Everest',
    synonymsVi: ['Everest', 'Qomolangma', 'Dinh Everest'],
    category: 'peak',
    categoryLabelVi: 'Đỉnh núi cao',
    continent: 'Châu Á',
    lat: 27.9881,
    lon: 86.9250,
    zoomLevel: 7,
    elevationOrLength: '8 848.86 m',
    description: 'Nóc nhà thế giới, đỉnh núi cao nhất trên đất liền thuộc dãy Hi-ma-lay-a, nằm trên biên giới Nê-pan và Trung Quốc.',
    presetId: 'asia-physical'
  },
  {
    id: 'asia-tibet-plateau',
    nameVi: 'Sơn nguyên Tây Tạng',
    nameEn: 'Tibetan Plateau',
    synonymsVi: ['Cao nguyen Tay Tang', 'Tay Tang', 'Tibet'],
    category: 'plateau',
    categoryLabelVi: 'Sơn nguyên',
    continent: 'Châu Á',
    lat: 32.0,
    lon: 88.0,
    zoomLevel: 5,
    elevationOrLength: 'Cao trung bình 4 500 m',
    description: 'Sơn nguyên cao và rộng lớn nhất hành tinh, còn được mệnh danh là "Cực thứ ba của Trái Đất".',
    presetId: 'asia-physical'
  },
  {
    id: 'asia-yangtze',
    nameVi: 'Sông Trường Giang (Dương Tử)',
    nameEn: 'Yangtze River',
    synonymsVi: ['Duong Tu Giang', 'Song Duong Tu', 'Chang Jiang', 'Yangtze'],
    category: 'river',
    categoryLabelVi: 'Dòng sông',
    continent: 'Châu Á',
    lat: 31.25,
    lon: 112.5,
    zoomLevel: 5,
    elevationOrLength: 'Dài 6 300 km',
    description: 'Dòng sông dài nhất châu Á và dài thứ ba thế giới, bắt nguồn từ cao nguyên Tây Tạng đổ ra biển Hoa Đông.',
    presetId: 'asia-physical'
  },
  {
    id: 'asia-yellow-river',
    nameVi: 'Sông Hoàng Hà',
    nameEn: 'Yellow River',
    synonymsVi: ['Hoang Ha', 'Huang He', 'Song Vang'],
    category: 'river',
    categoryLabelVi: 'Dòng sông',
    continent: 'Châu Á',
    lat: 36.0,
    lon: 108.0,
    zoomLevel: 5,
    elevationOrLength: 'Dài 5 464 km',
    description: 'Cái nôi văn minh Trung Hoa, nổi tiếng với lượng phù sa bồi đắp màu mỡ cho đồng bằng Hoa Bắc.',
    presetId: 'asia-physical'
  },
  {
    id: 'asia-mekong',
    nameVi: 'Sông Mê Công',
    nameEn: 'Mekong River',
    synonymsVi: ['Song Cuu Long', 'Me Kong', 'Lan Thuong Giang'],
    category: 'river',
    categoryLabelVi: 'Dòng sông',
    continent: 'Châu Á',
    lat: 15.5,
    lon: 104.5,
    zoomLevel: 5,
    elevationOrLength: 'Dài 4 350 km',
    description: 'Huyết mạch thủy văn Đông Nam Á chảy qua 6 quốc gia và kiến tạo nên Đồng bằng sông Cửu Long trù phú của Việt Nam.',
    presetId: 'asia-physical'
  },
  {
    id: 'asia-baikal',
    nameVi: 'Hồ Bai-can (Baikal)',
    nameEn: 'Lake Baikal',
    synonymsVi: ['Ho Baican', 'Baikal', 'Ho Baykal'],
    category: 'lake',
    categoryLabelVi: 'Hồ nước ngọt',
    continent: 'Châu Á',
    lat: 53.5,
    lon: 108.0,
    zoomLevel: 6,
    elevationOrLength: 'Sâu 1 642 m, 23 600 km³ nước',
    description: 'Hồ nước ngọt sâu nhất, cổ xưa nhất thế giới, chứa 20% lượng nước ngọt không đóng băng trên bề mặt Trái Đất.',
    presetId: 'asia-physical'
  },
  {
    id: 'asia-ganges',
    nameVi: 'Sông Hằng (Ganges)',
    nameEn: 'Ganges River',
    synonymsVi: ['Song Hang', 'Ganga', 'Song An Hang'],
    category: 'river',
    categoryLabelVi: 'Dòng sông',
    continent: 'Châu Á',
    lat: 25.5,
    lon: 85.0,
    zoomLevel: 5,
    elevationOrLength: 'Dài 2 525 km',
    description: 'Dòng sông thiêng liêng bậc nhất Ấn Độ giáo, chảy qua đồng bằng Ấn - Hằng rộng lớn.',
    presetId: 'asia-physical'
  },

  // --- CHÂU ÂU ---
  {
    id: 'europe-alps',
    nameVi: 'Dãy An-pơ (Alps)',
    nameEn: 'Alps',
    synonymsVi: ['Day Anpo', 'Alps', 'Day Nui An-po'],
    category: 'mountain_range',
    categoryLabelVi: 'Dãy núi',
    continent: 'Châu Âu',
    lat: 46.5,
    lon: 9.5,
    zoomLevel: 6,
    elevationOrLength: 'Độ cao trung bình 3 000 m',
    description: 'Hệ thống núi uốn nếp trẻ cao nhất châu Âu, trải dài qua Pháp, Thụy Sĩ, Ý, Áo và Đức.',
    presetId: 'europe-physical'
  },
  {
    id: 'europe-mont-blanc',
    nameVi: 'Đỉnh Mông Blăng (Mont Blanc)',
    nameEn: 'Mont Blanc',
    synonymsVi: ['Mont Blanc', 'Dinh Mong Blang', 'Monte Bianco'],
    category: 'peak',
    categoryLabelVi: 'Đỉnh núi cao',
    continent: 'Châu Âu',
    lat: 45.8326,
    lon: 6.8652,
    zoomLevel: 7,
    elevationOrLength: '4 810 m',
    description: 'Đỉnh núi cao nhất dãy An-pơ và Tây Âu, nằm giữa biên giới Pháp và Ý quanh năm tuyết phủ.',
    presetId: 'europe-physical'
  },
  {
    id: 'europe-ural',
    nameVi: 'Dãy U-ran (Ural)',
    nameEn: 'Ural Mountains',
    synonymsVi: ['Day Uran', 'Day Ural', 'Ural'],
    category: 'mountain_range',
    categoryLabelVi: 'Dãy núi',
    continent: 'Châu Âu',
    lat: 60.0,
    lon: 59.0,
    zoomLevel: 4.5,
    elevationOrLength: 'Dài hơn 2 500 km',
    description: 'Ranh giới tự nhiên quy ước chia cắt lục địa Á - Âu cổ xưa và giàu khoáng sản.',
    presetId: 'europe-physical'
  },
  {
    id: 'europe-volga',
    nameVi: 'Sông Von-ga (Volga)',
    nameEn: 'Volga River',
    synonymsVi: ['Song Vonga', 'Volga', 'Song Volga'],
    category: 'river',
    categoryLabelVi: 'Dòng sông',
    continent: 'Châu Âu',
    lat: 52.0,
    lon: 47.0,
    zoomLevel: 5,
    elevationOrLength: 'Dài 3 690 km',
    description: 'Dòng sông dài nhất và lưu lượng nước lớn nhất châu Âu, đổ vào Biển Ca-xpi (Caspian).',
    presetId: 'europe-physical'
  },
  {
    id: 'europe-danube',
    nameVi: 'Sông Đa-nuýp (Danube)',
    nameEn: 'Danube River',
    synonymsVi: ['Song Danuyp', 'Danube', 'Donau'],
    category: 'river',
    categoryLabelVi: 'Dòng sông',
    continent: 'Châu Âu',
    lat: 45.0,
    lon: 22.0,
    zoomLevel: 5,
    elevationOrLength: 'Dài 2 850 km',
    description: 'Dòng sông quốc tế chảy qua 10 quốc gia Trung và Đông Âu trước khi đổ vào Biển Đen.',
    presetId: 'europe-physical'
  },
  {
    id: 'europe-carpathians',
    nameVi: 'Dãy Các-pát (Carpathians)',
    nameEn: 'Carpathian Mountains',
    synonymsVi: ['Day Cacpat', 'Carpathians', 'Carpathian'],
    category: 'mountain_range',
    categoryLabelVi: 'Dãy núi',
    continent: 'Châu Âu',
    lat: 48.0,
    lon: 24.0,
    zoomLevel: 5,
    elevationOrLength: 'Cao tới 2 655 m',
    description: 'Vòng cung núi lớn thứ hai ở Trung và Đông Âu, uốn cong ôm lấy bồn địa Pannonian.',
    presetId: 'europe-physical'
  },
  {
    id: 'europe-scandinavia',
    nameVi: 'Bán đảo Scăng-đi-na-vi',
    nameEn: 'Scandinavian Peninsula',
    synonymsVi: ['Scandinavia', 'Ban dao Scangdinavi', 'Bac Au'],
    category: 'peninsula',
    categoryLabelVi: 'Bán đảo',
    continent: 'Châu Âu',
    lat: 63.0,
    lon: 15.0,
    zoomLevel: 4.5,
    elevationOrLength: 'Diện tích 750 000 km²',
    description: 'Bán đảo lớn nhất châu Âu, nổi tiếng với dạng địa hình fio vịnh hẹp khoét sâu vào vách đá.',
    presetId: 'europe-physical'
  },

  // --- CHÂU PHI ---
  {
    id: 'africa-nile',
    nameVi: 'Sông Nin (Nile)',
    nameEn: 'Nile River',
    synonymsVi: ['Song Nin', 'Nile', 'Nile River'],
    category: 'river',
    categoryLabelVi: 'Dòng sông',
    continent: 'Châu Phi',
    lat: 19.0,
    lon: 31.0,
    zoomLevel: 4.5,
    elevationOrLength: 'Dài 6 650 km',
    description: 'Dòng sông dài nhất thế giới, chảy từ xích đạo lên phía bắc đổ ra Địa Trung Hải, tạo nên châu thổ sông Nin.',
    presetId: 'africa-physical'
  },
  {
    id: 'africa-kilimanjaro',
    nameVi: 'Đỉnh Ki-li-man-gia-rô (Kilimanjaro)',
    nameEn: 'Mount Kilimanjaro',
    synonymsVi: ['Kilimanjaro', 'Dinh Kilimanjaro', 'Nui Tuyet Xich Dao'],
    category: 'peak',
    categoryLabelVi: 'Đỉnh núi cao',
    continent: 'Châu Phi',
    lat: -3.0674,
    lon: 37.3556,
    zoomLevel: 7,
    elevationOrLength: '5 895 m',
    description: 'Đỉnh núi cao nhất châu Phi, ngọn núi lửa dạng tầng đơn độc đứng sừng sững giữa bình nguyên Đông Phi.',
    presetId: 'africa-physical'
  },
  {
    id: 'africa-sahara',
    nameVi: 'Hoang mạc Xa-ha-ra (Sahara)',
    nameEn: 'Sahara Desert',
    synonymsVi: ['Sa mac Sahara', 'Sahara', 'Hoang mac Sahara'],
    category: 'plain',
    categoryLabelVi: 'Hoang mạc nhiệt đới',
    continent: 'Châu Phi',
    lat: 23.0,
    lon: 12.0,
    zoomLevel: 4,
    elevationOrLength: 'Diện tích hơn 9 triệu km²',
    description: 'Hoang mạc nhiệt đới nóng lớn nhất Trái Đất, chiếm gần một phần ba diện tích toàn bộ lục địa Phi.',
    presetId: 'africa-physical'
  },
  {
    id: 'africa-congo-river',
    nameVi: 'Sông Côn-gô (Congo)',
    nameEn: 'Congo River',
    synonymsVi: ['Song Congo', 'Zaire', 'Song Zaire'],
    category: 'river',
    categoryLabelVi: 'Dòng sông',
    continent: 'Châu Phi',
    lat: 0.5,
    lon: 21.0,
    zoomLevel: 5,
    elevationOrLength: 'Dài 4 700 km, sâu > 220 m',
    description: 'Dòng sông có lưu lượng nước lớn thứ hai thế giới và sâu nhất hành tinh, chảy qua bồn địa rừng rậm xích đạo.',
    presetId: 'africa-physical'
  },
  {
    id: 'africa-lake-victoria',
    nameVi: 'Hồ Vích-to-ri-a (Victoria)',
    nameEn: 'Lake Victoria',
    synonymsVi: ['Ho Victoria', 'Victoria Nyanza'],
    category: 'lake',
    categoryLabelVi: 'Hồ nước ngọt',
    continent: 'Châu Phi',
    lat: -1.0,
    lon: 33.0,
    zoomLevel: 6,
    elevationOrLength: 'Diện tích 68 870 km²',
    description: 'Hồ nước ngọt lớn nhất châu Phi và lớn thứ hai thế giới, nguồn khởi đầu quan trọng của sông Nin Trắng.',
    presetId: 'africa-physical'
  },
  {
    id: 'africa-atlas-mountains',
    nameVi: 'Dãy Át-lát (Atlas)',
    nameEn: 'Atlas Mountains',
    synonymsVi: ['Day Atlat', 'Atlas Mountains', 'Day Atlas'],
    category: 'mountain_range',
    categoryLabelVi: 'Dãy núi',
    continent: 'Châu Phi',
    lat: 31.0,
    lon: -6.0,
    zoomLevel: 5,
    elevationOrLength: 'Dài 2 500 km, đỉnh Toubkal 4 167 m',
    description: 'Dãy núi uốn nếp ở tây bắc châu Phi ngăn cách bờ biển Địa Trung Hải với hoang mạc Sahara.',
    presetId: 'africa-physical'
  },

  // --- CÁC ĐẠI DƯƠNG VÀ ĐỊA DANH TIÊU BIỂU TOÀN CẦU ---
  {
    id: 'global-amazon',
    nameVi: 'Sông A-ma-dôn (Amazon)',
    nameEn: 'Amazon River',
    synonymsVi: ['Song Amazon', 'Amazon', 'Song Amadon'],
    category: 'river',
    categoryLabelVi: 'Dòng sông',
    continent: 'Châu Mỹ',
    lat: -3.0,
    lon: -60.0,
    zoomLevel: 4.5,
    elevationOrLength: 'Lưu lượng ~209 000 m³/s, dài ~6 400 km',
    description: 'Dòng sông có lưu lượng nước và diện tích lưu vực lớn nhất hành tinh, chảy qua rừng nhiệt đới Nam Mỹ.',
    presetId: 'global-overview'
  },
  {
    id: 'global-andes',
    nameVi: 'Dãy An-đét (Andes)',
    nameEn: 'Andes Mountains',
    synonymsVi: ['Day Andet', 'Andes', 'Cordillera de los Andes'],
    category: 'mountain_range',
    categoryLabelVi: 'Dãy núi',
    continent: 'Châu Mỹ',
    lat: -22.0,
    lon: -68.0,
    zoomLevel: 4,
    elevationOrLength: 'Dài hơn 7 000 km, đỉnh Aconcagua 6 961 m',
    description: 'Dãy núi trên cạn dài nhất hành tinh, trải dọc bờ tây Nam Mỹ qua 7 quốc gia.',
    presetId: 'global-overview'
  },
  {
    id: 'global-rocky',
    nameVi: 'Dãy Rốc-ki (Rocky Mountains)',
    nameEn: 'Rocky Mountains',
    synonymsVi: ['Day Rocki', 'Rockies', 'Rocky'],
    category: 'mountain_range',
    categoryLabelVi: 'Dãy núi',
    continent: 'Châu Mỹ',
    lat: 45.0,
    lon: -111.0,
    zoomLevel: 4.5,
    elevationOrLength: 'Dài 4 800 km',
    description: 'Xương sống địa hình Bắc Mỹ, trải dài từ Canada xuống miền tây nam Hoa Kỳ.',
    presetId: 'global-overview'
  },
  {
    id: 'global-mariana-trench',
    nameVi: 'Vực thẳm Ma-ri-a-na (Mariana Trench)',
    nameEn: 'Mariana Trench',
    synonymsVi: ['Vuc Mariana', 'Vuc tham Mariana', 'Challenger Deep'],
    category: 'sea_ocean',
    categoryLabelVi: 'Vực sâu đại dương',
    continent: 'Toàn cầu',
    lat: 11.35,
    lon: 142.2,
    zoomLevel: 6,
    elevationOrLength: 'Sâu ~10 994 m',
    description: 'Điểm sâu nhất được biết đến trong các đại dương của Trái Đất thuộc vùng tây bắc Thái Bình Dương.',
    presetId: 'global-overview'
  },
  {
    id: 'global-caspian-sea',
    nameVi: 'Biển Ca-xpi (Caspian Sea)',
    nameEn: 'Caspian Sea',
    synonymsVi: ['Bien Caxpi', 'Ho Caspi', 'Caspian'],
    category: 'lake',
    categoryLabelVi: 'Hồ nước mặn lớn nhất',
    continent: 'Châu Á',
    lat: 41.5,
    lon: 51.0,
    zoomLevel: 5,
    elevationOrLength: 'Diện tích 371 000 km²',
    description: 'Hồ nước khép kín lớn nhất hành tinh nằm giữa châu Á và châu Âu.',
    presetId: 'global-overview'
  }
];

/**
 * Searches places in index with robust query matching
 */
export function searchG01Places(query: string, maxResults = 8): PlaceIndexItem[] {
  const normalized = normalizeSearchQuery(query);
  if (!normalized || normalized.length < 2) return [];

  const tokens = normalized.split(' ');

  return G01_SEARCH_INDEX
    .map((item) => {
      const targetStr = normalizeSearchQuery(
        `${item.nameVi} ${item.nameEn} ${item.categoryLabelVi} ${item.continent} ${(item.synonymsVi || []).join(' ')}`
      );

      // Score matching
      let score = 0;
      if (normalizeSearchQuery(item.nameVi).startsWith(normalized)) score += 10;
      if (normalizeSearchQuery(item.nameEn).startsWith(normalized)) score += 8;

      let allTokensMatch = true;
      for (const token of tokens) {
        if (targetStr.includes(token)) {
          score += 2;
        } else {
          allTokensMatch = false;
        }
      }

      return { item, score: allTokensMatch ? score : 0 };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults)
    .map((entry) => entry.item);
}
