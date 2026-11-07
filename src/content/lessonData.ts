import { LessonDetailContent } from '../types/lessonEngine';
import { getLessonById, getGradeCurriculum } from '../utils/curriculum';

/**
 * Pilot lesson data for Grade 6 - Lesson 1:
 * "Hệ thống kinh, vĩ tuyến. Tọa độ địa lí" (geo6-b01)
 * Under Chapter 1: Bản đồ - Phương tiện thể hiện bề mặt Trái Đất
 */
export const PILOT_LESSON_GEO6_B01: LessonDetailContent = {
  lessonId: 'geo6-b01',
  grade: 6,
  chapterId: 'g6-grp-2',
  chapterTitle: 'CHƯƠNG 1: BẢN ĐỒ - PHƯƠNG TIỆN THỂ HIỆN BỀ MẶT TRÁI ĐẤT',
  title: 'Hệ thống kinh, vĩ tuyến. Tọa độ địa lí',
  subtitle: 'Nền tảng xác định vị trí và phương hướng không gian địa lí trên Trái Đất',
  estimatedMinutes: 45,
  reviewStatus: 'in_review',
  sources: [
    'Sách giáo khoa Lịch sử và Địa lí 6 (Phần Địa lí) - Bộ sách Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam',
    'Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)'
  ],
  objectives: [
    'Xác định được các đường kinh tuyến, vĩ tuyến, kinh tuyến gốc, vĩ tuyến gốc (Xích đạo) trên quả Địa Cầu.',
    'Nhận biết và phân biệt 4 bán cầu: Bán cầu Bắc, Bán cầu Nam, Bán cầu Đông, Bán cầu Tây.',
    'Hiểu khái niệm kinh độ, vĩ độ và biết cách xác định, ghi tọa độ địa lí của một điểm trên bản đồ và quả Địa Cầu.'
  ],
  sections: [
    {
      id: 'sec-kinh-vi-tuyen',
      order: 1,
      title: '1. Hệ thống kinh, vĩ tuyến',
      contentType: 'concept_list',
      reviewStatus: 'in_review',
      curriculumSourceNote: 'SGK Lịch sử và Địa lí 6 - Kết nối tri thức với cuộc sống (Mục 1: Hệ thống kinh, vĩ tuyến)',
      unverifiedNotice: 'Khung đề mục chuẩn chương trình GDPT 2018. Tóm lược khái niệm cốt lõi theo quy ước địa lí quốc tế; văn bản SGK chi tiết đang được đối chiếu với bản in.',
      concepts: [
        {
          term: 'Kinh tuyến (Meridians)',
          definition: 'Là các đường nửa hình tròn nối liền hai điểm Cực Bắc và Cực Nam trên bề mặt quả Địa Cầu. Tất cả các đường kinh tuyến đều có độ dài bằng nhau.',
          keyCharacteristic: 'Gặp nhau tại hai cực Trái Đất; chỉ hướng Bắc - Nam.'
        },
        {
          term: 'Kinh tuyến gốc (Prime Meridian)',
          definition: 'Đường kinh tuyến đi qua đài thiên văn Greenwich (Luân Đôn, Vương quốc Anh), được quy ước quốc tế mang số đo 0°.',
          keyCharacteristic: 'Chia Trái Đất thành Bán cầu Đông (từ 0° sang đông đến 180°) và Bán cầu Tây (từ 0° sang tây đến 180°).'
        },
        {
          term: 'Vĩ tuyến (Parallels)',
          definition: 'Là các vòng tròn bao quanh quả Địa Cầu, song song với đường Xích đạo và vuông góc với các đường kinh tuyến.',
          keyCharacteristic: 'Các vòng tròn vĩ tuyến có chu vi nhỏ dần khi đi từ Xích đạo về hai cực.'
        },
        {
          term: 'Vĩ tuyến gốc - Xích đạo (Equator)',
          definition: 'Vòng tròn vĩ tuyến lớn nhất trên bề mặt quả Địa Cầu, quy ước mang số đo 0°.',
          keyCharacteristic: 'Chia Trái Đất thành hai nửa bằng nhau: Bán cầu Bắc (từ Xích đạo đến Cực Bắc) và Bán cầu Nam (từ Xích đạo đến Cực Nam).'
        }
      ],
      keyTakeaways: [
        'Hệ thống kinh tuyến và vĩ tuyến đan xen nhau tạo thành mạng lưới kinh vĩ tuyến trên quả Địa Cầu.',
        'Mạng lưới này là cơ sở toán học để định vị chính xác vị trí và phương hướng của bất kỳ địa điểm nào trên bề mặt Trái Đất.'
      ],
      detailedContent: {
        paragraphs: [
          'Trên quả Địa Cầu, để xác định vị trí của các địa điểm, người ta vẽ một hệ thống các đường kinh tuyến và vĩ tuyến đan xen vào nhau.',
          'Các đường kinh tuyến là những đường nửa hình tròn nối liền hai cực, có độ dài bằng nhau và chỉ hướng Bắc - Nam. Kinh tuyến gốc (0°) là kinh tuyến đi qua đài thiên văn Greenwich ở ngoại ô thành phố Luân Đôn (Vương quốc Anh).',
          'Các đường vĩ tuyến là những vòng tròn bao quanh quả Địa Cầu, vuông góc với kinh tuyến và song song với Xích đạo. Vĩ tuyến gốc (0° hay Xích đạo) là vĩ tuyến lớn nhất, chia Trái Đất thành Bán cầu Bắc và Bán cầu Nam.'
        ],
        concepts: [
          {
            term: 'Kinh tuyến',
            definition: 'Đường nửa hình tròn nối Cực Bắc và Cực Nam, độ dài bằng nhau, chỉ hướng Bắc - Nam.',
            keyCharacteristic: 'Quy ước 0° qua Greenwich.'
          },
          {
            term: 'Vĩ tuyến',
            definition: 'Vòng tròn bao quanh Trái Đất, song song với Xích đạo và vuông góc kinh tuyến, chu vi nhỏ dần về cực.',
            keyCharacteristic: 'Xích đạo là vĩ tuyến 0° lớn nhất.'
          }
        ],
        keyTakeaways: [
          'Kinh tuyến gốc (0°) và kinh tuyến 180° chia Trái Đất thành Bán cầu Đông và Bán cầu Tây.',
          'Xích đạo (0°) chia Trái Đất thành Bán cầu Bắc và Bán cầu Nam.'
        ]
      },
      summaryContent: {
        summaryPoints: [
          'Kinh tuyến: Nối Bắc - Nam, độ dài bằng nhau.',
          'Kinh tuyến gốc (0°): Đi qua Greenwich (Anh).',
          'Vĩ tuyến: Vòng tròn song song Xích đạo, nhỏ dần về cực.',
          'Xích đạo (0°): Vĩ tuyến lớn nhất, chia Bắc - Nam.'
        ],
        quickTable: {
          headers: ['Yếu tố', 'Đặc điểm chính', 'Quy ước / Mốc số đo'],
          rows: [
            ['Kinh tuyến', 'Nối liền Cực Bắc và Cực Nam', 'Độ dài bằng nhau, chỉ hướng Bắc - Nam'],
            ['Kinh tuyến gốc', 'Kinh tuyến 0°', 'Đi qua đài thiên văn Greenwich (Anh)'],
            ['Vĩ tuyến', 'Vòng tròn song song Xích đạo', 'Vuông góc kinh tuyến, nhỏ dần về 2 cực'],
            ['Xích đạo', 'Vĩ tuyến 0°', 'Vòng tròn lớn nhất chia Bắc và Nam']
          ]
        },
        coreRule: 'Hệ thống kinh vĩ tuyến tạo thành lưới tọa độ địa lí trên mặt cầu Trái Đất.'
      }
    },
    {
      id: 'sec-toa-do-dia-li',
      order: 2,
      title: '2. Tọa độ địa lí',
      contentType: 'concept_list',
      reviewStatus: 'in_review',
      curriculumSourceNote: 'SGK Lịch sử và Địa lí 6 - Kết nối tri thức với cuộc sống (Mục 2: Tọa độ địa lí)',
      unverifiedNotice: 'Khung phương pháp chuẩn mực. Minh họa số liệu bài tập đang được thẩm định theo hướng dẫn chuyên môn.',
      concepts: [
        {
          term: 'Kinh độ của một điểm',
          definition: 'Là khoảng cách tính bằng số độ từ kinh tuyến đi qua điểm đó đến kinh tuyến gốc (0°).',
          keyCharacteristic: 'Điểm nằm ở Bán cầu Đông có kinh độ Đông (kí hiệu: Đ), điểm ở Bán cầu Tây có kinh độ Tây (kí hiệu: T).'
        },
        {
          term: 'Vĩ độ của một điểm',
          definition: 'Là khoảng cách tính bằng số độ từ vĩ tuyến đi qua điểm đó đến vĩ tuyến gốc (Xích đạo 0°).',
          keyCharacteristic: 'Điểm nằm ở Bán cầu Bắc có vĩ độ Bắc (kí hiệu: B), điểm nằm ở Bán cầu Nam có vĩ độ Nam (kí hiệu: N).'
        },
        {
          term: 'Tọa độ địa lí của một điểm',
          definition: 'Là kinh độ và vĩ độ của điểm đó được xác định bởi giao điểm của đường kinh tuyến và đường vĩ tuyến đi qua nó.',
          keyCharacteristic: 'Cách ghi quy ước: Vĩ độ viết trước (hoặc ở trên), Kinh độ viết sau (hoặc ở dưới). Ví dụ Hà Nội: 21°02\'B, 105°50\'Đ.'
        }
      ],
      keyTakeaways: [
        'Mỗi điểm trên Trái Đất có duy nhất một cặp giá trị (Vĩ độ, Kinh độ) xác định tọa độ địa lí.',
        'Kinh độ có giá trị từ 0° đến 180° (Đông hoặc Tây); Vĩ độ có giá trị từ 0° đến 90° (Bắc hoặc Nam).'
      ],
      detailedContent: {
        paragraphs: [
          'Tọa độ địa lí của một điểm trên bản đồ hoặc quả Địa Cầu được xác định bằng kinh độ và vĩ độ của điểm đó.',
          'Kinh độ là khoảng cách tính bằng số độ từ kinh tuyến qua điểm đó đến kinh tuyến gốc. Vĩ độ là khoảng cách tính bằng số độ từ vĩ tuyến qua điểm đó đến Xích đạo.',
          'Khi viết tọa độ địa lí của một điểm, quy ước viết vĩ độ trước, kinh độ sau (ví dụ: Hà Nội (21°B, 105°Đ)).'
        ],
        concepts: [
          {
            term: 'Kinh độ',
            definition: 'Số độ từ kinh tuyến điểm đó đến kinh tuyến gốc (0° - 180° Đông hoặc Tây).',
            keyCharacteristic: 'Ký hiệu Đ hoặc T.'
          },
          {
            term: 'Vĩ độ',
            definition: 'Số độ từ vĩ tuyến điểm đó đến Xích đạo (0° - 90° Bắc hoặc Nam).',
            keyCharacteristic: 'Ký hiệu B hoặc N.'
          }
        ],
        keyTakeaways: [
          'Tọa độ địa lí giúp xác định chính xác vị trí bất kỳ điểm nào trên Trái Đất.',
          'Quy ước viết: Vĩ độ trước, Kinh độ sau.'
        ]
      },
      summaryContent: {
        summaryPoints: [
          'Kinh độ: Khoảng cách đến kinh tuyến gốc (0° - 180° Đ/T).',
          'Vĩ độ: Khoảng cách đến Xích đạo (0° - 90° B/N).',
          'Tọa độ địa lí: Cặp (Vĩ độ, Kinh độ) của một điểm.',
          'Cách ghi: Vĩ độ viết trước, kinh độ viết sau.'
        ],
        quickTable: {
          headers: ['Thành phần', 'Mốc tính', 'Phạm vi giá trị & Ký hiệu'],
          rows: [
            ['Kinh độ', 'Kinh tuyến gốc (0°)', 'Từ 0° đến 180° (Ký hiệu: Đ hoặc T)'],
            ['Vĩ độ', 'Xích đạo (0°)', 'Từ 0° đến 90° (Ký hiệu: B hoặc N)'],
            ['Tọa độ địa lí', 'Giao điểm Kinh & Vĩ tuyến', 'Cách viết chuẩn: Vĩ độ trước, Kinh độ sau']
          ]
        },
        coreRule: 'Mỗi điểm trên bề mặt Trái Đất có một tọa độ địa lí duy nhất (Vĩ độ, Kinh độ).'
      }
    },
    {
      id: 'sec-kham-pha-3d',
      order: 3,
      title: '3. Khám phá thực hành trên Địa cầu 3D',
      contentType: 'simulation_embed',
      reviewStatus: 'published',
      simulationId: 'trai-dat-3d',
      curriculumSourceNote: 'Hệ thống tương tác số hóa 3D GEOEASY (Giai đoạn 3: Chuẩn hóa tọa độ địa lí)',
      paragraphs: [
        'Học sinh có thể quan sát trực tiếp quả Địa Cầu 3 chiều với lưới kinh vĩ tuyến được phủ sát bề mặt thực tế: Đường Xích đạo (0°), Kinh tuyến gốc Greenwich (0°), hai đường Chí tuyến (23°27\' B/N) và hai Vòng cực (66°33\' B/N).',
        'Sử dụng chuột hoặc cảm ứng để xoay đa hướng, thu phóng và nhấp vào các điểm mốc chuẩn hóa (Hà Nội, London, New York, Sydney) để đọc tọa độ kinh độ và vĩ độ trực quan.'
      ],
      detailedContent: {
        paragraphs: [
          'Trải nghiệm tương tác trên Earth Viewer giúp học sinh quan sát trực quan mô hình Trái Đất 3D với hệ thống kinh vĩ tuyến chính xác.',
          'Học sinh dễ dàng xoay quả địa cầu, bật/tắt lưới kinh vĩ tuyến và ghim tọa độ các thành phố lớn trên thế giới.'
        ],
        keyTakeaways: [
          'Mô hình 3D kết hợp công nghệ WebGL giúp hình dung không gian địa lí trực quan sinh động.',
          'Hỗ trợ kiểm tra tọa độ thực tế của Hà Nội, Luân Đôn, Niu-rốc, Xít-ni.'
        ]
      },
      summaryContent: {
        summaryPoints: [
          'Sử dụng Earth Viewer 3D để quan sát lưới kinh vĩ tuyến.',
          'Tương tác xoay, thu phóng và nhấp ghim thành phố.',
          'Xác minh trực quan tọa độ địa lí thực tế.'
        ],
        coreRule: 'Quan sát trực quan trên mô hình 3D giúp hiểu sâu sắc hệ thống kinh vĩ tuyến và tọa độ địa lí.'
      }
    }
  ],
  relatedSimulationIds: ['trai-dat-3d'],
  activities: [
    {
      id: 'act-geo6-01',
      type: 'multiple_choice',
      question: 'Kinh tuyến gốc (0°) theo quy ước quốc tế là đường kinh tuyến đi qua địa danh nào sau đây?',
      options: [
        { id: 'A', label: 'A', text: 'Đài thiên văn Greenwich (Luân Đôn, Vương quốc Anh)' },
        { id: 'B', label: 'B', text: 'Tháp Eiffel (Paris, Cộng hòa Pháp)' },
        { id: 'C', label: 'C', text: 'Tượng Nữ thần Tự do (New York, Hoa Kỳ)' },
        { id: 'D', label: 'D', text: 'Khu di tích Cột cờ Hà Nội (Hà Nội, Việt Nam)' }
      ],
      correctAnswer: 'A',
      explanation: 'Kinh tuyến gốc (0°) được quy ước quốc tế là đường kinh tuyến đi qua đài thiên văn Greenwich thuộc ngoại ô Luân Đôn, Vương quốc Anh.',
      reviewStatus: 'in_review',
      verificationSource: 'SGK Lịch sử và Địa lí 6 (Phần Địa lí) - Kết nối tri thức với cuộc sống, Bài 1.'
    },
    {
      id: 'act-geo6-02',
      type: 'true_false',
      question: 'Đường Xích đạo (Vĩ tuyến 0°) là vĩ tuyến dài nhất trên Trái Đất và chia quả Địa Cầu thành hai nửa bằng nhau là Bán cầu Đông và Bán cầu Tây.',
      options: [
        { id: 'true', label: 'Đúng', text: 'Đúng' },
        { id: 'false', label: 'Sai', text: 'Sai' }
      ],
      correctAnswer: 'false',
      explanation: 'Khẳng định này SAI. Xích đạo là vĩ tuyến lớn nhất nhưng chia Trái Đất thành Bán cầu Bắc và Bán cầu Nam. Kinh tuyến gốc (0°) cùng kinh tuyến 180° mới chia Trái Đất thành Bán cầu Đông và Bán cầu Tây.',
      reviewStatus: 'in_review',
      verificationSource: 'SGK Lịch sử và Địa lí 6 (Phần Địa lí) - Khái niệm Xích đạo và Bán cầu.'
    },
    {
      id: 'act-geo6-03',
      type: 'geo_identification',
      question: 'Khoảng cách tính bằng số độ từ vĩ tuyến đi qua một điểm đến vĩ tuyến gốc (Xích đạo) được định nghĩa là gì?',
      options: [
        { id: 'A', label: 'A', text: 'Kinh độ của điểm đó' },
        { id: 'B', label: 'B', text: 'Vĩ độ của điểm đó' },
        { id: 'C', label: 'C', text: 'Tọa độ địa lí của điểm đó' },
        { id: 'D', label: 'D', text: 'Khoảng cách phương vị của điểm đó' }
      ],
      correctAnswer: 'B',
      explanation: 'Khoảng cách tính bằng số độ từ vĩ tuyến đi qua một điểm đến vĩ tuyến gốc (đường Xích đạo) chính là VĨ ĐỘ của điểm đó. Nếu điểm nằm phía bắc Xích đạo có vĩ độ Bắc (B), nằm phía nam có vĩ độ Nam (N).',
      reviewStatus: 'in_review',
      verificationSource: 'SGK Lịch sử và Địa lí 6 (Phần Địa lí) - Khái niệm Tọa độ địa lí.'
    }
  ],
  references: [
    {
      title: 'Sách giáo khoa Lịch sử và Địa lí 6 (Phần Địa lí)',
      authorOrPublisher: 'Nhà xuất bản Giáo dục Việt Nam - Bộ sách Kết nối tri thức với cuộc sống',
      type: 'textbook',
      year: 'Chương trình GDPT 2018',
      note: 'Tài liệu giáo khoa chính thức'
    },
    {
      title: 'Kế hoạch giáo dục môn Địa lí năm học 2026–2027',
      authorOrPublisher: 'Tổ bộ môn Lịch sử - Địa lí (Dự thảo phân phối chương trình)',
      type: 'curriculum_doc',
      year: '2026',
      note: 'Nguồn phân bổ 31 mục bài học Lớp 6'
    }
  ]
};

/**
 * Registry of curated lessons. Extensible for upcoming lessons.
 */
const CURATED_LESSONS: Record<string, LessonDetailContent> = {
  'geo6-b01': PILOT_LESSON_GEO6_B01
};

/**
 * Retrieves full LessonDetailContent for any lesson ID.
 * If a curated lesson exists, returns it.
 * Otherwise, generates an authentic structural scaffold from curriculum metadata,
 * explicitly set to 'needs_source' with anti-fabrication notices.
 */
export function getLessonDetailContent(lessonId: string | undefined): LessonDetailContent | null {
  if (!lessonId) return null;
  const normalizedId = lessonId.toLowerCase();

  if (CURATED_LESSONS[normalizedId]) {
    return CURATED_LESSONS[normalizedId];
  }

  const catalogItem = getLessonById(normalizedId);
  if (!catalogItem) return null;

  const gradeCurriculum = getGradeCurriculum(catalogItem.grade);

  // Return a clean un-fabricated lesson scaffold
  return {
    lessonId: catalogItem.id,
    grade: catalogItem.grade,
    chapterId: `group-${catalogItem.grade}`,
    chapterTitle: catalogItem.group,
    title: catalogItem.title,
    subtitle: `${catalogItem.group} · Địa lí Lớp ${catalogItem.grade}`,
    estimatedMinutes: 45,
    reviewStatus: 'needs_source',
    sources: [catalogItem.source],
    objectives: [
      `Tiếp thu các khái niệm và kiến thức trọng tâm của bài ${catalogItem.title}.`,
      `Vận dụng kiến thức để giải thích các hiện tượng địa lí trong đời sống thực tế.`
    ],
    sections: [
      {
        id: 'sec-scaffold-1',
        order: 1,
        title: 'Nội dung bài học',
        contentType: 'text',
        reviewStatus: 'needs_source',
        curriculumSourceNote: `Nguồn danh mục: ${catalogItem.source}`,
        unverifiedNotice: 'Nội dung chi tiết đang được biên soạn và đối chiếu với bản in SGK. GEOEASY tuân thủ nguyên tắc không tự sinh kiến thức giả định khi chưa có dữ liệu chính thức.',
        paragraphs: [
          'Bài học này hiện đang trong lộ trình biên soạn nội dung giáo khoa chi tiết. Khi tài liệu SGK chính thức được thẩm định và phê duyệt, toàn bộ hệ thống lý thuyết, biểu đồ và câu hỏi thực hành sẽ được cập nhật đồng bộ.'
        ]
      }
    ],
    relatedSimulationIds: catalogItem.simulationId ? [catalogItem.simulationId] : [],
    relatedAtlasIds: ['geo7-b01', 'geo7-b05', 'geo7-b09'].includes(normalizedId) ? ['G01'] : [],
    activities: [],
    references: [
      {
        title: `Chương trình Địa lí Lớp ${catalogItem.grade} (${gradeCurriculum.bookSeries})`,
        authorOrPublisher: 'Nhà xuất bản Giáo dục Việt Nam',
        type: 'textbook',
        year: 'Chương trình GDPT 2018',
        note: catalogItem.source
      }
    ]
  };
}
