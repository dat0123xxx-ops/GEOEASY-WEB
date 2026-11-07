import {
  GradeCurriculum,
  GradeNumber,
  EducationLevel,
  GradeNoticeConfig,
  ChapterGroup
} from "../types";

export const OFFICIAL_BOOK_SERIES = "Kết nối tri thức với cuộc sống";
export const CURRICULUM_STATUS_NOTICE = "Nội dung theo định hướng SGK Kết nối tri thức đã có bản biên soạn, đang chờ giáo viên duyệt";

/**
 * Mandatory notices for Grades 11 and 12
 */
export const GRADE_NOTICES: Partial<Record<GradeNumber, GradeNoticeConfig>> = {
  11: {
    shortLabel: "Đang tinh chỉnh nội dung",
    title: "Thông báo cập nhật nội dung",
    content:
      "Nội dung Địa lí lớp 11 đang được rà soát, đối chiếu với sách giáo khoa và tiếp tục tinh chỉnh. Đã có bản biên soạn và câu hỏi tự luyện; nội dung vẫn chờ giáo viên đối chiếu ấn bản sử dụng và phê duyệt."
  },
  12: {
    shortLabel: "Đang tinh chỉnh nội dung",
    title: "Thông báo cập nhật nội dung",
    content:
      "Nội dung Địa lí lớp 12 đã có bản biên soạn theo định hướng bản chỉnh sửa 2026, đang chờ giáo viên duyệt. Số liệu thực tế cần đọc cùng năm và nguồn; bài tập số liệu giả định được ghi nhãn riêng."
  }
};

export const GRADE_METAS: Record<GradeNumber, {
  level: EducationLevel;
  levelTitle: string;
  title: string;
  subtitle: string;
  description: string;
  subjectDomain: string;
  upcomingHighlights: string[];
}> = {
  6: {
    level: "thcs",
    levelTitle: "Trung học cơ sở",
    title: "Địa lí Lớp 6",
    subtitle: "Nhập môn Địa lí & Trái Đất hành tinh của chúng ta",
    description: "Khám phá hình dạng, kích thước Trái Đất, các chuyển động chính và những thành phần tự nhiên cấu tạo nên lớp vỏ cảnh quan bề mặt.",
    subjectDomain: "Địa lí đại cương tự nhiên & Bản đồ học cơ bản",
    upcomingHighlights: [
      "Bản đồ và các công cụ thể hiện bề mặt Trái Đất",
      "Trái Đất trong Hệ Mặt Trời và các hệ quả chuyển động",
      "Cấu tạo của Trái Đất và các hiện tượng nội sinh, ngoại sinh",
      "Khí hậu, nước trên Trái Đất và đới sinh vật"
    ]
  },
  7: {
    level: "thcs",
    levelTitle: "Trung học cơ sở",
    title: "Địa lí Lớp 7",
    subtitle: "Địa lí các châu lục và đại dương trên thế giới",
    description: "Hành trình qua các châu lục: Châu Âu, Châu Á, Châu Phi, Châu Mỹ, Châu Đại Dương và Châu Nam Cực với đặc điểm tự nhiên và xã hội đặc trưng.",
    subjectDomain: "Địa lí khu vực thế giới",
    upcomingHighlights: [
      "Đặc điểm tự nhiên và dân cư Châu Âu",
      "Đặc điểm tự nhiên và dân cư Châu Á",
      "Thiên nhiên và môi trường Châu Phi",
      "Vùng đất Châu Mỹ và các hải đảo Châu Đại Dương"
    ]
  },
  8: {
    level: "thcs",
    levelTitle: "Trung học cơ sở",
    title: "Địa lí Lớp 8",
    subtitle: "Địa lí tự nhiên Việt Nam & Biển đảo quê hương",
    description: "Tìm hiểu vị trí địa lí, phạm vi lãnh thổ, địa hình, khoáng sản, khí hậu, thủy văn, thổ nhưỡng và sinh vật của đất nước Việt Nam.",
    subjectDomain: "Địa lí tự nhiên Việt Nam",
    upcomingHighlights: [
      "Vị trí địa lí và phạm vi lãnh thổ Việt Nam",
      "Địa hình và khoáng sản Việt Nam",
      "Khí hậu và thủy văn nước ta",
      "Biển đảo Việt Nam và chủ quyền quốc gia"
    ]
  },
  9: {
    level: "thcs",
    levelTitle: "Trung học cơ sở",
    title: "Địa lí Lớp 9",
    subtitle: "Địa lí kinh tế - xã hội Việt Nam & Các vùng kinh tế",
    description: "Nghiên cứu dân cư, các ngành kinh tế nông nghiệp, công nghiệp, dịch vụ và sự phân hóa lãnh thổ qua các vùng kinh tế – xã hội.",
    subjectDomain: "Địa lí kinh tế - xã hội Việt Nam",
    upcomingHighlights: [
      "Địa lí dân cư và nguồn lao động Việt Nam",
      "Các ngành kinh tế then chốt: Nông nghiệp, Công nghiệp, Dịch vụ",
      "Sự phân hóa lãnh thổ qua các vùng kinh tế Bắc, Trung, Nam",
      "Kinh tế biển và định hướng phát triển bền vững"
    ]
  },
  10: {
    level: "thpt",
    levelTitle: "Trung học phổ thông",
    title: "Địa lí Lớp 10",
    subtitle: "Địa lí đại cương chuyên sâu & Quy luật địa lí",
    description: "Hệ thống hóa các quy luật địa lí tự nhiên, địa lí dân cư và các quy luật kinh tế học không gian của thế giới đương đại.",
    subjectDomain: "Địa lí đại cương nâng cao & Tư duy không gian",
    upcomingHighlights: [
      "Sử dụng bản đồ và hệ thống thông tin địa lí (GIS)",
      "Thạch quyển, Khí quyển, Thủy quyển và Sinh quyển",
      "Các quy luật địa lí tổng quát của vỏ địa lí",
      "Địa lí dân cư và đô thị hóa toàn cầu"
    ]
  },
  11: {
    level: "thpt",
    levelTitle: "Trung học phổ thông",
    title: "Địa lí Lớp 11",
    subtitle: "Địa lí khu vực và quốc gia trên thế giới",
    description: "Nghiên cứu các tổ chức khu vực như EU, ASEAN và các nền kinh tế lớn: Hoa Kỳ, Liên bang Nga, Nhật Bản, Trung Quốc.",
    subjectDomain: "Địa lí kinh tế - xã hội thế giới & Quốc gia tiêu biểu",
    upcomingHighlights: [
      "Toàn cầu hóa và khu vực hóa kinh tế",
      "Khu vực Đông Nam Á và vị thế ASEAN",
      "Các cường quốc kinh tế: Hoa Kỳ, Nhật Bản, Trung Quốc",
      "Tài nguyên thiên nhiên và an ninh phi truyền thống"
    ]
  },
  12: {
    level: "thpt",
    levelTitle: "Trung học phổ thông",
    title: "Địa lí Lớp 12",
    subtitle: "Địa lí Việt Nam toàn diện & Định hướng tương lai",
    description: "Nghiên cứu chuyên sâu toàn diện về tự nhiên, dân cư, kinh tế ngành, các vùng kinh tế và chiến lược phát triển kinh tế biển đảo Việt Nam.",
    subjectDomain: "Địa lí Việt Nam tổng hợp & Chiến lược phát triển",
    upcomingHighlights: [
      "Đặc điểm nổi bật của tự nhiên Việt Nam và vấn đề bảo vệ môi trường",
      "Chuyển dịch cơ cấu kinh tế theo ngành và theo lãnh thổ",
      "Sự phân hoá lãnh thổ và các vùng kinh tế – xã hội",
      "Phát triển kinh tế biển, an ninh quốc phòng biển đảo quê hương"
    ]
  }
};

export const CURRICULUM_GROUPS: Record<GradeNumber, ChapterGroup[]> = {
  "6": [
    {
      "id": "g6-grp-1",
      "order": 1,
      "title": "Mở đầu",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo6-mo-dau",
          "grade": 6,
          "group": "Mở đầu",
          "lessonNumber": null,
          "title": "Bài mở đầu",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "intro",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g6-grp-2",
      "order": 2,
      "title": "CHƯƠNG 1: BẢN ĐỒ -PHƯƠNG TIỆN THỂ HIỆN BỀ MẶT TRÁI ĐẤT",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo6-b01",
          "grade": 6,
          "group": "CHƯƠNG 1: BẢN ĐỒ -PHƯƠNG TIỆN THỂ HIỆN BỀ MẶT TRÁI ĐẤT",
          "lessonNumber": 1,
          "title": "Hệ thống kinh, vĩ tuyến. Tọa độ địa lí",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "simulationId": "trai-dat-3d",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b02",
          "grade": 6,
          "group": "CHƯƠNG 1: BẢN ĐỒ -PHƯƠNG TIỆN THỂ HIỆN BỀ MẶT TRÁI ĐẤT",
          "lessonNumber": 2,
          "title": "Bản đồ. Một số lưới kinh, vĩ tuyến. Phương hướng trên bản đồ",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b03",
          "grade": 6,
          "group": "CHƯƠNG 1: BẢN ĐỒ -PHƯƠNG TIỆN THỂ HIỆN BỀ MẶT TRÁI ĐẤT",
          "lessonNumber": 3,
          "title": "Tỉ lệ bản đồ. Tính khoảng cách thực tế dựa vào tỉ lệ bản đồ",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b04",
          "grade": 6,
          "group": "CHƯƠNG 1: BẢN ĐỒ -PHƯƠNG TIỆN THỂ HIỆN BỀ MẶT TRÁI ĐẤT",
          "lessonNumber": 4,
          "title": "Kí hiệu và bảng chú giải bản đồ. Tìm đường đi trên bản đồ",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b05",
          "grade": 6,
          "group": "CHƯƠNG 1: BẢN ĐỒ -PHƯƠNG TIỆN THỂ HIỆN BỀ MẶT TRÁI ĐẤT",
          "lessonNumber": 5,
          "title": "Lược đồ trí nhớ",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g6-grp-3",
      "order": 3,
      "title": "CHƯƠNG 2: TRÁI ĐẤT –HÀNH TINH CỦA HỆ MẶT TRỜI",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo6-b06",
          "grade": 6,
          "group": "CHƯƠNG 2: TRÁI ĐẤT –HÀNH TINH CỦA HỆ MẶT TRỜI",
          "lessonNumber": 6,
          "title": "Trái Đất trong hệ Mặt Trời",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b07",
          "grade": 6,
          "group": "CHƯƠNG 2: TRÁI ĐẤT –HÀNH TINH CỦA HỆ MẶT TRỜI",
          "lessonNumber": 7,
          "title": "Chuyển động tự quay quanh trục của Trái Đất và hệ quả",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b08",
          "grade": 6,
          "group": "CHƯƠNG 2: TRÁI ĐẤT –HÀNH TINH CỦA HỆ MẶT TRỜI",
          "lessonNumber": 8,
          "title": "Chuyển động của Trái Đất quanh Mặt Trời và hệ quả",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b09",
          "grade": 6,
          "group": "CHƯƠNG 2: TRÁI ĐẤT –HÀNH TINH CỦA HỆ MẶT TRỜI",
          "lessonNumber": 9,
          "title": "Xác định phương hướng ngoài thực tế",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g6-grp-4",
      "order": 4,
      "title": "CHƯƠNG 3: CẤU TẠO CỦA TRÁI ĐẤT. VỎ TRÁI ĐẤT",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo6-b10",
          "grade": 6,
          "group": "CHƯƠNG 3: CẤU TẠO CỦA TRÁI ĐẤT. VỎ TRÁI ĐẤT",
          "lessonNumber": 10,
          "title": "Cấu tạo của Trái Đất. Các mảng kiến tạo",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b11",
          "grade": 6,
          "group": "CHƯƠNG 3: CẤU TẠO CỦA TRÁI ĐẤT. VỎ TRÁI ĐẤT",
          "lessonNumber": 11,
          "title": "Quá trình nội sinh và quá trình ngoại sinh. Hiện tượng tạo núi",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b12",
          "grade": 6,
          "group": "CHƯƠNG 3: CẤU TẠO CỦA TRÁI ĐẤT. VỎ TRÁI ĐẤT",
          "lessonNumber": 12,
          "title": "Núi lửa và động đất",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b13",
          "grade": 6,
          "group": "CHƯƠNG 3: CẤU TẠO CỦA TRÁI ĐẤT. VỎ TRÁI ĐẤT",
          "lessonNumber": 13,
          "title": "Các dạng địa hình chính trên Trái Đất. Khoáng sản",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b14",
          "grade": 6,
          "group": "CHƯƠNG 3: CẤU TẠO CỦA TRÁI ĐẤT. VỎ TRÁI ĐẤT",
          "lessonNumber": 14,
          "title": "Thực hành: Đọc lược đồ địa hình tỉ lệ lớn và lát cắt địa hình đơn giản",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g6-grp-5",
      "order": 5,
      "title": "CHƯƠNG 4: KHÍ HẬU VÀ BIẾN ĐỔI KHÍ HẬU",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo6-b15",
          "grade": 6,
          "group": "CHƯƠNG 4: KHÍ HẬU VÀ BIẾN ĐỔI KHÍ HẬU",
          "lessonNumber": 15,
          "title": "Lớp vỏ khí của Trái Đất. Khí áp và gió",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b16",
          "grade": 6,
          "group": "CHƯƠNG 4: KHÍ HẬU VÀ BIẾN ĐỔI KHÍ HẬU",
          "lessonNumber": 16,
          "title": "Nhiệt độ không khí. Mây và mưa",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b17",
          "grade": 6,
          "group": "CHƯƠNG 4: KHÍ HẬU VÀ BIẾN ĐỔI KHÍ HẬU",
          "lessonNumber": 17,
          "title": "Thời tiết và khí hậu. Biến đổi khí hậu",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b18",
          "grade": 6,
          "group": "CHƯƠNG 4: KHÍ HẬU VÀ BIẾN ĐỔI KHÍ HẬU",
          "lessonNumber": 18,
          "title": "Thực hành: Phân tích biểu đồ nhiệt độ, lượng mưa",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g6-grp-6",
      "order": 6,
      "title": "CHƯƠNG 5: NƯỚC TRÊN TRÁI ĐẤT",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo6-b19",
          "grade": 6,
          "group": "CHƯƠNG 5: NƯỚC TRÊN TRÁI ĐẤT",
          "lessonNumber": 19,
          "title": "Thủy quyển và vòng tuần hoàn lớn của nước",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b20",
          "grade": 6,
          "group": "CHƯƠNG 5: NƯỚC TRÊN TRÁI ĐẤT",
          "lessonNumber": 20,
          "title": "Sông và hồ. Nước ngầm và băng hà",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b21",
          "grade": 6,
          "group": "CHƯƠNG 5: NƯỚC TRÊN TRÁI ĐẤT",
          "lessonNumber": 21,
          "title": "Biển và đại dương",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g6-grp-7",
      "order": 7,
      "title": "CHƯƠNG 6: ĐẤT VÀ SINH VẬT TRÊN TRÁI ĐẤT",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo6-b22",
          "grade": 6,
          "group": "CHƯƠNG 6: ĐẤT VÀ SINH VẬT TRÊN TRÁI ĐẤT",
          "lessonNumber": 22,
          "title": "Lớp đất trên Trái Đất",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b23",
          "grade": 6,
          "group": "CHƯƠNG 6: ĐẤT VÀ SINH VẬT TRÊN TRÁI ĐẤT",
          "lessonNumber": 23,
          "title": "Sự sống trên Trái Đất",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b24",
          "grade": 6,
          "group": "CHƯƠNG 6: ĐẤT VÀ SINH VẬT TRÊN TRÁI ĐẤT",
          "lessonNumber": 24,
          "title": "Rừng nhiệt đới",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b25",
          "grade": 6,
          "group": "CHƯƠNG 6: ĐẤT VÀ SINH VẬT TRÊN TRÁI ĐẤT",
          "lessonNumber": 25,
          "title": "Sự phân bố các đới thiên nhiên trên Trái Đất",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b26",
          "grade": 6,
          "group": "CHƯƠNG 6: ĐẤT VÀ SINH VẬT TRÊN TRÁI ĐẤT",
          "lessonNumber": 26,
          "title": "Thực hành: Tìm hiểu môi trường tự nhiên địa phương",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g6-grp-8",
      "order": 8,
      "title": "CHƯƠNG 7: CON NGƯỜI VÀ THIÊN NHIÊN",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo6-b27",
          "grade": 6,
          "group": "CHƯƠNG 7: CON NGƯỜI VÀ THIÊN NHIÊN",
          "lessonNumber": 27,
          "title": "Dân số và sự phân bố dân cư trên thế giới",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b28",
          "grade": 6,
          "group": "CHƯƠNG 7: CON NGƯỜI VÀ THIÊN NHIÊN",
          "lessonNumber": 28,
          "title": "Mối quan hệ giữa con người và thiên nhiên",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b29",
          "grade": 6,
          "group": "CHƯƠNG 7: CON NGƯỜI VÀ THIÊN NHIÊN",
          "lessonNumber": 29,
          "title": "Bảo vệ tự nhiên và khai thác thông minh các tài nguyên thiên nhiên vì sự phát triển bền vững",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo6-b30",
          "grade": 6,
          "group": "CHƯƠNG 7: CON NGƯỜI VÀ THIÊN NHIÊN",
          "lessonNumber": 30,
          "title": "Thực hành: Tìm hiểu mối quan hệ giữa con người và thiên nhiên địa phương",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    }
  ],
  "7": [
    {
      "id": "g7-grp-1",
      "order": 1,
      "title": "Chương 1: Châu Âu",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo7-b01",
          "grade": 7,
          "group": "Chương 1: Châu Âu",
          "lessonNumber": 1,
          "title": "Vị trí địa lí, đặc điểm tự nhiên châu Âu",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo7-b02",
          "grade": 7,
          "group": "Chương 1: Châu Âu",
          "lessonNumber": 2,
          "title": "Đặc điểm dân cư xã hội Châu Âu",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo7-b03",
          "grade": 7,
          "group": "Chương 1: Châu Âu",
          "lessonNumber": 3,
          "title": "Khai thác sử dụng và bảo vệ thiên nhiên ở Châu Âu",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo7-b04",
          "grade": 7,
          "group": "Chương 1: Châu Âu",
          "lessonNumber": 4,
          "title": "Liên Minh Châu Âu",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g7-grp-2",
      "order": 2,
      "title": "Chương 2: Châu Á",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo7-b05",
          "grade": 7,
          "group": "Chương 2: Châu Á",
          "lessonNumber": 5,
          "title": "Vị trí địa lí, đặc điểm tự nhiên Châu Á",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo7-b06",
          "grade": 7,
          "group": "Chương 2: Châu Á",
          "lessonNumber": 6,
          "title": "Đặc điểm dân cư, xã hội châu Á",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo7-b07",
          "grade": 7,
          "group": "Chương 2: Châu Á",
          "lessonNumber": 7,
          "title": "Bản đồ chính trị Châu Á, các khu vực của Châu Á",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo7-b08",
          "grade": 7,
          "group": "Chương 2: Châu Á",
          "lessonNumber": 8,
          "title": "Thực hành: Tìm hiểu về các nền kinh tế lớn và kinh tế mới nổi của châu Á",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g7-grp-3",
      "order": 3,
      "title": "Chương 3: Châu Phi",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo7-b09",
          "grade": 7,
          "group": "Chương 3: Châu Phi",
          "lessonNumber": 9,
          "title": "Vị trí địa lí, đặc điểm tự nhiên Châu Phi",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo7-b10",
          "grade": 7,
          "group": "Chương 3: Châu Phi",
          "lessonNumber": 10,
          "title": "Đặc điểm dân cư xã hội Châu Phi",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo7-b11",
          "grade": 7,
          "group": "Chương 3: Châu Phi",
          "lessonNumber": 11,
          "title": "Phương thức con người khai thác, sử dụng và bảo vệ thiên nhiên ở châu Phi",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo7-b12",
          "grade": 7,
          "group": "Chương 3: Châu Phi",
          "lessonNumber": 12,
          "title": "Thực hành: Tìm hiểu khái quát Cộng hòa Nam Phi",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g7-grp-4",
      "order": 4,
      "title": "Chương 4: Châu Mỹ",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo7-b13",
          "grade": 7,
          "group": "Chương 4: Châu Mỹ",
          "lessonNumber": 13,
          "title": "Vị trí địa lí, phạm vi châu Mĩ. Sự phát kiến ra châu Mĩ",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo7-b14",
          "grade": 7,
          "group": "Chương 4: Châu Mỹ",
          "lessonNumber": 14,
          "title": "Đặc điểm tự nhiên Bắc Mĩ",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo7-b15",
          "grade": 7,
          "group": "Chương 4: Châu Mỹ",
          "lessonNumber": 15,
          "title": "Đặc điểm dân cư, xã hội, phương thức khai thác tự nhiên bền vững ở Bắc Mĩ",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo7-b16",
          "grade": 7,
          "group": "Chương 4: Châu Mỹ",
          "lessonNumber": 16,
          "title": "Đặc điểm tự nhiên Trung và Nam Mĩ",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo7-b17",
          "grade": 7,
          "group": "Chương 4: Châu Mỹ",
          "lessonNumber": 17,
          "title": "Đặc điểm dân cư, xã hội Trung và Nam Mĩ, khai thác, sử dụng và bảo vệ rừng A-ma-dôn",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g7-grp-5",
      "order": 5,
      "title": "Chương 5: Châu Đại Dương Và Châu Nam Cực",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo7-b18",
          "grade": 7,
          "group": "Chương 5: Châu Đại Dương Và Châu Nam Cực",
          "lessonNumber": 18,
          "title": "Châu Đại Dương",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo7-b19",
          "grade": 7,
          "group": "Chương 5: Châu Đại Dương Và Châu Nam Cực",
          "lessonNumber": 19,
          "title": "Châu Nam Cực",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g7-grp-6",
      "order": 6,
      "title": "CHỦ ĐỀ CHUNG",
      "isNeutralGroup": false,
      "isGeneralTopic": true,
      "lessons": [
        {
          "id": "geo7-chude-51",
          "grade": 7,
          "group": "CHỦ ĐỀ CHUNG",
          "lessonNumber": null,
          "title": "Chủ đề chung 1: Các cuộc đại phát kiến địa lý",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "general_topic",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    }
  ],
  "8": [
    {
      "id": "g8-grp-1",
      "order": 1,
      "title": "CHƯƠNG 1: VỊ TRÍ ĐỊA LÍ VÀ PHẠM VI LÃNH THỔ, ĐỊA HÌNH VÀ KHOÁNG SẢN VIỆT NAM",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo8-b01",
          "grade": 8,
          "group": "CHƯƠNG 1: VỊ TRÍ ĐỊA LÍ VÀ PHẠM VI LÃNH THỔ, ĐỊA HÌNH VÀ KHOÁNG SẢN VIỆT NAM",
          "lessonNumber": 1,
          "title": "Vị trí địa lí và phạm vi lãnh thổ Việt Nam",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo8-b02",
          "grade": 8,
          "group": "CHƯƠNG 1: VỊ TRÍ ĐỊA LÍ VÀ PHẠM VI LÃNH THỔ, ĐỊA HÌNH VÀ KHOÁNG SẢN VIỆT NAM",
          "lessonNumber": 2,
          "title": "Địa hình Việt Nam",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo8-b03",
          "grade": 8,
          "group": "CHƯƠNG 1: VỊ TRÍ ĐỊA LÍ VÀ PHẠM VI LÃNH THỔ, ĐỊA HÌNH VÀ KHOÁNG SẢN VIỆT NAM",
          "lessonNumber": 3,
          "title": "Khoáng sản Việt Nam",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g8-grp-2",
      "order": 2,
      "title": "CHƯƠNG 2: KHÍ HẬU VÀ THỦY VĂN VIỆT NAM",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo8-b04",
          "grade": 8,
          "group": "CHƯƠNG 2: KHÍ HẬU VÀ THỦY VĂN VIỆT NAM",
          "lessonNumber": 4,
          "title": "Khí hậu Việt Nam",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo8-b05",
          "grade": 8,
          "group": "CHƯƠNG 2: KHÍ HẬU VÀ THỦY VĂN VIỆT NAM",
          "lessonNumber": 5,
          "title": "Thực hành: Đọc biểu đồ khí hậu",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo8-b06",
          "grade": 8,
          "group": "CHƯƠNG 2: KHÍ HẬU VÀ THỦY VĂN VIỆT NAM",
          "lessonNumber": 6,
          "title": "Thủy văn Việt Nam",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo8-b07",
          "grade": 8,
          "group": "CHƯƠNG 2: KHÍ HẬU VÀ THỦY VĂN VIỆT NAM",
          "lessonNumber": 7,
          "title": "Vai trò của tài nguyên khí hậu và tài nguyên nước đối với sự phát triển kinh tế-xã hội của nước ta",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo8-b08",
          "grade": 8,
          "group": "CHƯƠNG 2: KHÍ HẬU VÀ THỦY VĂN VIỆT NAM",
          "lessonNumber": 8,
          "title": "Tác động của biến đổi khí hậu đối với tự nhiên Việt Nam",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g8-grp-3",
      "order": 3,
      "title": "CHƯƠNG 3: THỔ NHƯỠNG VÀ SINH VẬT VIỆT NAM",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo8-b09",
          "grade": 8,
          "group": "CHƯƠNG 3: THỔ NHƯỠNG VÀ SINH VẬT VIỆT NAM",
          "lessonNumber": 9,
          "title": "Thổ nhưỡng Việt Nam",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo8-b10",
          "grade": 8,
          "group": "CHƯƠNG 3: THỔ NHƯỠNG VÀ SINH VẬT VIỆT NAM",
          "lessonNumber": 10,
          "title": "Sinh vật Việt Nam",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g8-grp-4",
      "order": 4,
      "title": "CHƯƠNG 4: BIỂN ĐẢO VIỆT NAM",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo8-b11",
          "grade": 8,
          "group": "CHƯƠNG 4: BIỂN ĐẢO VIỆT NAM",
          "lessonNumber": 11,
          "title": "Phạm vi Biển Đông. Vùng biển đảo và đặc điểm tự nhiên vùng biển đảo Việt Nam",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo8-b12",
          "grade": 8,
          "group": "CHƯƠNG 4: BIỂN ĐẢO VIỆT NAM",
          "lessonNumber": 12,
          "title": "Môi trường và tài nguyên biển đảo Việt Nam",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g8-grp-5",
      "order": 5,
      "title": "CHỦ ĐỀ CHUNG",
      "isNeutralGroup": false,
      "isGeneralTopic": true,
      "lessons": [
        {
          "id": "geo8-chude-64",
          "grade": 8,
          "group": "CHỦ ĐỀ CHUNG",
          "lessonNumber": null,
          "title": "Chủ đề chung 1. Văn minh châu thổ sông Hồng và sông Cửu Long",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "general_topic",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo8-chude-65",
          "grade": 8,
          "group": "CHỦ ĐỀ CHUNG",
          "lessonNumber": null,
          "title": "Chủ đề chung 2: Bảo vệ chủ quyền. Các quyền và lợi ích hợp pháp của Việt Nam ở biển đông",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "general_topic",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    }
  ],
  "9": [
    {
      "id": "g9-grp-1",
      "order": 1,
      "title": "CHƯƠNG 1. ĐỊA LÍ DÂN CƯ",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo9-b01",
          "grade": 9,
          "group": "CHƯƠNG 1. ĐỊA LÍ DÂN CƯ",
          "lessonNumber": 1,
          "title": "Dân tộc và dân số",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo9-b02",
          "grade": 9,
          "group": "CHƯƠNG 1. ĐỊA LÍ DÂN CƯ",
          "lessonNumber": 2,
          "title": "Phân bố dân cư và các loại hình quần cư",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo9-b03",
          "grade": 9,
          "group": "CHƯƠNG 1. ĐỊA LÍ DÂN CƯ",
          "lessonNumber": 3,
          "title": "Lao động và việc làm",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo9-b04",
          "grade": 9,
          "group": "CHƯƠNG 1. ĐỊA LÍ DÂN CƯ",
          "lessonNumber": 4,
          "title": "Thực hành: Tìm hiểu vấn đề việc làm ở địa phương và phân hóa thu nhập theo vùng",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g9-grp-2",
      "order": 2,
      "title": "CHƯƠNG 2. ĐỊA LÍ CÁC NGÀNH KINH TẾ",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo9-b05",
          "grade": 9,
          "group": "CHƯƠNG 2. ĐỊA LÍ CÁC NGÀNH KINH TẾ",
          "lessonNumber": 5,
          "title": "Nông nghiệp",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo9-b06",
          "grade": 9,
          "group": "CHƯƠNG 2. ĐỊA LÍ CÁC NGÀNH KINH TẾ",
          "lessonNumber": 6,
          "title": "Lâm nghiệp và thủy sản",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo9-b07",
          "grade": 9,
          "group": "CHƯƠNG 2. ĐỊA LÍ CÁC NGÀNH KINH TẾ",
          "lessonNumber": 7,
          "title": "Thực hành: viết báo cáo về một mô hình sản xuất nông nghiệp có hiệu quả",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo9-b08",
          "grade": 9,
          "group": "CHƯƠNG 2. ĐỊA LÍ CÁC NGÀNH KINH TẾ",
          "lessonNumber": 8,
          "title": "Công nghiệp",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo9-b09",
          "grade": 9,
          "group": "CHƯƠNG 2. ĐỊA LÍ CÁC NGÀNH KINH TẾ",
          "lessonNumber": 9,
          "title": "Thực hành: Xác định các trung tâm công nghiệp chính ở nước ta",
          "source": "SGK điện tử Lịch sử và Địa lí 9 – bản cập nhật 2026, NXBGD Việt Nam",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Tên bài đối chiếu sách điện tử Lịch sử và Địa lí 9 cập nhật 2026 của NXBGD.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b10",
          "grade": 9,
          "group": "CHƯƠNG 2. ĐỊA LÍ CÁC NGÀNH KINH TẾ",
          "lessonNumber": 10,
          "title": "Dịch vụ",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo9-b11",
          "grade": 9,
          "group": "CHƯƠNG 2. ĐỊA LÍ CÁC NGÀNH KINH TẾ",
          "lessonNumber": 11,
          "title": "Thực hành: Tìm hiểu xu hướng phát triển ngành thương mại, du lịch",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g9-grp-3",
      "order": 3,
      "title": "CHƯƠNG 3. ĐỊA LÍ CÁC VÙNG KINH TẾ - XH",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo9-b12",
          "grade": 9,
          "group": "CHƯƠNG 3. ĐỊA LÍ CÁC VÙNG KINH TẾ - XH",
          "lessonNumber": 12,
          "title": "Vùng Trung du và miền núi Phía Bắc",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo9-b13",
          "grade": 9,
          "group": "CHƯƠNG 3. ĐỊA LÍ CÁC VÙNG KINH TẾ - XH",
          "lessonNumber": 13,
          "title": "Vùng Đồng bằng sông Hồng",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo9-b14",
          "grade": 9,
          "group": "CHƯƠNG 3. ĐỊA LÍ CÁC VÙNG KINH TẾ - XH",
          "lessonNumber": 14,
          "title": "Vùng Bắc Trung Bộ",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo9-b15",
          "grade": 9,
          "group": "CHƯƠNG 3. ĐỊA LÍ CÁC VÙNG KINH TẾ - XH",
          "lessonNumber": 15,
          "title": "Thực hành: Tìm hiểu vấn đề phòng chống thiên tai và ứng phó với biến đổi khí hậu ở vùng Bắc Trung Bộ",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo9-b16",
          "grade": 9,
          "group": "CHƯƠNG 3. ĐỊA LÍ CÁC VÙNG KINH TẾ - XH",
          "lessonNumber": 16,
          "title": "Vùng Duyên hải Nam Trung Bộ và Tây Nguyên",
          "source": "SGK điện tử Lịch sử và Địa lí 9 – bản cập nhật 2026, NXBGD Việt Nam",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Tên vùng đối chiếu sách điện tử Lịch sử và Địa lí 9 cập nhật 2026 của NXBGD.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b17",
          "grade": 9,
          "group": "CHƯƠNG 3. ĐỊA LÍ CÁC VÙNG KINH TẾ - XH",
          "lessonNumber": 17,
          "title": "Vùng Đông Nam Bộ",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo9-b18",
          "grade": 9,
          "group": "CHƯƠNG 3. ĐỊA LÍ CÁC VÙNG KINH TẾ - XH",
          "lessonNumber": 18,
          "title": "Thực hành: Phân tích ý nghĩa của việc tăng cường kết nối liên vùng đối với sự phát triển của vùng Đông Nam Bộ",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo9-b19",
          "grade": 9,
          "group": "CHƯƠNG 3. ĐỊA LÍ CÁC VÙNG KINH TẾ - XH",
          "lessonNumber": 19,
          "title": "Vùng Đồng bằng sông Cửu Long",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo9-b20",
          "grade": 9,
          "group": "CHƯƠNG 3. ĐỊA LÍ CÁC VÙNG KINH TẾ - XH",
          "lessonNumber": 20,
          "title": "Thực hành: Tìm hiểu về tác động của biến đổi khí hậu đối với vùng Đồng bằng sông Cửu Long",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo9-b21",
          "grade": 9,
          "group": "CHƯƠNG 3. ĐỊA LÍ CÁC VÙNG KINH TẾ - XH",
          "lessonNumber": 21,
          "title": "Phát triển tổng hợp kinh tế và bảo vệ tài nguyên, môi trường biển đảo",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g9-grp-4",
      "order": 4,
      "title": "CHỦ ĐỀ CHUNG",
      "isNeutralGroup": false,
      "isGeneralTopic": true,
      "lessons": [
        {
          "id": "geo9-chude-do-thi",
          "grade": 9,
          "group": "CHỦ ĐỀ CHUNG",
          "lessonNumber": null,
          "title": "Chủ đề 1. Đô thị: Lịch sử và hiện tại (2)",
          "source": "SGK điện tử Lịch sử và Địa lí 9 – bản cập nhật 2026, NXBGD Việt Nam",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "general_topic",
          "catalogRole": "textbook",
          "curriculumNote": "Bổ sung theo mục lục sách điện tử hiện hành; thời điểm dạy cần giáo viên bố trí."
        },
        {
          "id": "geo9-chude-87",
          "grade": 9,
          "group": "CHỦ ĐỀ CHUNG",
          "lessonNumber": null,
          "title": "Chủ đề 2. Văn minh châu thổ sông Hồng và sông Cửu Long(2)",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "general_topic",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "geo9-bo-tro",
      "order": 5,
      "title": "HỌC LIỆU BỔ TRỢ",
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo9-chude-88",
          "grade": 9,
          "group": "HỌC LIỆU BỔ TRỢ",
          "lessonNumber": null,
          "title": "Bài bổ trợ: Bảo vệ chủ quyền, các quyền và lợi ích hợp pháp của Việt Nam ở Biển Đông",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "general_topic",
          "curriculumNote": "Bài bổ trợ theo kế hoạch giáo viên; không coi là Chủ đề chung 3 trong SGK điện tử 2026 đã đối chiếu.",
          "catalogRole": "supplement"
        }
      ]
    }
  ],
  "10": [
    {
      "id": "g10-grp-1",
      "order": 1,
      "title": "Danh sách bài học",
      "isNeutralGroup": true,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo10-b01",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 1,
          "title": "Môn Địa lí với định hướng nghề nghiệp",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b02",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 2,
          "title": "Phương pháp biểu hiện các đối tượng địa lí trên bản đồ",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b03",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 3,
          "title": "Sử dụng bản đồ trong học tập và đời sống, một số ứng dụng của GPS và bản đồ số trong đời sống",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b04",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 4,
          "title": "Sự hình thành Trái Đất, vỏ Trái Đất và vật liệu cấu tạo vỏ Trái đất",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b05",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 5,
          "title": "Hệ quả địa lí các chuyển động của Trái Đất",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b06",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 6,
          "title": "Thạch quyển, thuyết kiến tạo mảng",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b07",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 7,
          "title": "Nội lực và ngoại lực",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b08",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 8,
          "title": "Thực hành: Sự phân bố các vành đai động đất, núi lửa",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b09",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 9,
          "title": "Khí quyển, các yếu tố khí hậu",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b10",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 10,
          "title": "Thực hành: Đọc bản đồ các đới và các kiểu khí hậu trên Trái Đất, phân tích biểu đồ một số kiểu khí hậu",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b11",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 11,
          "title": "Thủy quyển, nước trên lục địa",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b12",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 12,
          "title": "Nước biển và đại dương",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b13",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 13,
          "title": "Thực hành: Phân tích chế độ nước của sông Hồng",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b14",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 14,
          "title": "Đất trên Trái Đất",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b15",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 15,
          "title": "Sinh quyển",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b16",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 16,
          "title": "Thực hành: Tìm hiểu về sự phân bố đất và sinh vật trên Trái Đất",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b17",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 17,
          "title": "Vỏ địa lí, quy luật thống nhất và hoàn chỉnh của vỏ địa lí",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b18",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 18,
          "title": "Quy luật địa đới và quy luật phi địa đới",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b19",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 19,
          "title": "Quy mô dân số, gia tăng dân số và cơ cấu dân số thế giới",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b20",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 20,
          "title": "Phân bố dân cư và đô thị hóa trên thế giới",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b21",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 21,
          "title": "Các nguồn lực phát triển kinh tế",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b22",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 22,
          "title": "Cơ cấu kinh tế, tổng sản phẩm trong nước và tổng thu nhập quốc gia",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b23",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 23,
          "title": "Vai trò, đặc điểm, các nhân tố ảnh hưởng đến sự phát triển và phân bố nông nghiệp, lâm nghiệp, thủy sản",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b24",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 24,
          "title": "Địa lí ngành nông nghiệp",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b25",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 25,
          "title": "Địa lí ngành lâm nghiệp và ngành thủy sản",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b26",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 26,
          "title": "Tổ chức lãnh thổ nông nghiệp, một số vấn đề phát triển nông nghiệp hiện đại trên thế giới và định hướng phát triển nông nghiệp trong tương lai",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b27",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 27,
          "title": "Thực hành: Vẽ và nhận xét biểu đồ về sản lượng lương thực của thế giới",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b28",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 28,
          "title": "Vai trò, đặc điểm, cơ cấu ngành công nghiệp và các nhân tố ảnh hưởng đến sự phát triển và phân bố công nghiệp",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b29",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 29,
          "title": "Địa lí một số ngành công nghiệp",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b30",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 30,
          "title": "Tổ chức lãnh thổ công nghiệp",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b31",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 31,
          "title": "Tác động của công nghiệp đối với môi trường, phát triển năng lượng tái tạo, định hướng phát triển công nghiệp trong tương lai",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b32",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 32,
          "title": "Thực hành: Viết báo cáo tìm hiểu một vấn đề về công nghiệp",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b33",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 33,
          "title": "Cơ cấu, vai trò, đặc điểm các nhân tố ảnh hưởng đến sự phát triển và phân bố dịch vụ",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b34",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 34,
          "title": "Địa lí ngành giao thông vận tải",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b35",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 35,
          "title": "Địa lí ngành bưu chính viễn thông",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b36",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 36,
          "title": "Địa lí ngành du lịch",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b37",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 37,
          "title": "Địa lí ngành thương mại và ngành tài chính ngân hàng",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b38",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 38,
          "title": "Thực hành: Viết báo cáo tìm hiểu về một ngành dịch vụ",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b39",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 39,
          "title": "Môi trường và tài nguyên thiên nhiên",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo10-b40",
          "grade": 10,
          "group": "Danh sách bài học",
          "lessonNumber": 40,
          "title": "Phát triển bền vững và tăng trưởng xanh",
          "source": "Kế hoạch giáo dục môn Địa lí năm học 2026–2027 (Bản dự thảo giáo viên)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    }
  ],
  "11": [
    {
      "id": "g11-grp-1",
      "order": 1,
      "title": "Phần 1. Một số vấn đề về kinh tế – xã hội thế giới",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo11-b01",
          "grade": 11,
          "group": "Phần 1. Một số vấn đề về kinh tế – xã hội thế giới",
          "lessonNumber": 1,
          "title": "Sự khác biệt về trình độ phát triển kinh tế – xã hội của các nhóm nước",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b02",
          "grade": 11,
          "group": "Phần 1. Một số vấn đề về kinh tế – xã hội thế giới",
          "lessonNumber": 2,
          "title": "Toàn cầu hoá và khu vực hoá kinh tế",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b03",
          "grade": 11,
          "group": "Phần 1. Một số vấn đề về kinh tế – xã hội thế giới",
          "lessonNumber": 3,
          "title": "Thực hành: Tìm hiểu về cơ hội và thách thức của toàn cầu hoá và khu vực hoá kinh tế",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b04",
          "grade": 11,
          "group": "Phần 1. Một số vấn đề về kinh tế – xã hội thế giới",
          "lessonNumber": 4,
          "title": "Một số tổ chức quốc tế và khu vực, an ninh toàn cầu",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b05",
          "grade": 11,
          "group": "Phần 1. Một số vấn đề về kinh tế – xã hội thế giới",
          "lessonNumber": 5,
          "title": "Thực hành: Viết báo cáo về đặc điểm và biểu hiện của nền kinh tế tri thức",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g11-grp-2",
      "order": 2,
      "title": "Phần 2. Địa lí khu vực và quốc gia / Khu vực Mỹ La-tinh",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo11-b06",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Khu vực Mỹ La-tinh",
          "lessonNumber": 6,
          "title": "Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội khu vực Mỹ La-tinh",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b07",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Khu vực Mỹ La-tinh",
          "lessonNumber": 7,
          "title": "Kinh tế khu vực Mỹ La-tinh",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b08",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Khu vực Mỹ La-tinh",
          "lessonNumber": 8,
          "title": "Thực hành: Viết báo cáo về tình hình phát triển kinh tế – xã hội ở Cộng hoà Liên bang Bra-xin",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g11-grp-3",
      "order": 3,
      "title": "Phần 2. Địa lí khu vực và quốc gia / Liên minh châu Âu",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo11-b09",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Liên minh châu Âu",
          "lessonNumber": 9,
          "title": "Liên minh châu Âu – Một liên kết kinh tế khu vực lớn",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b10",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Liên minh châu Âu",
          "lessonNumber": 10,
          "title": "Thực hành: Viết báo cáo về sự phát triển công nghiệp của Cộng hoà Liên bang Đức",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g11-grp-4",
      "order": 4,
      "title": "Phần 2. Địa lí khu vực và quốc gia / Đông Nam Á",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo11-b11",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Đông Nam Á",
          "lessonNumber": 11,
          "title": "Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội khu vực Đông Nam Á",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b12",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Đông Nam Á",
          "lessonNumber": 12,
          "title": "Kinh tế khu vực Đông Nam Á",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b13",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Đông Nam Á",
          "lessonNumber": 13,
          "title": "Hiệp hội các quốc gia Đông Nam Á (ASEAN)",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b14",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Đông Nam Á",
          "lessonNumber": 14,
          "title": "Thực hành: Tìm hiểu hoạt động kinh tế đối ngoại của khu vực Đông Nam Á",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g11-grp-5",
      "order": 5,
      "title": "Phần 2. Địa lí khu vực và quốc gia / Tây Nam Á",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo11-b15",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Tây Nam Á",
          "lessonNumber": 15,
          "title": "Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội khu vực Tây Nam Á",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b16",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Tây Nam Á",
          "lessonNumber": 16,
          "title": "Kinh tế khu vực Tây Nam Á",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b17",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Tây Nam Á",
          "lessonNumber": 17,
          "title": "Thực hành: Viết báo cáo về vấn đề dầu mỏ của khu vực Tây Nam Á",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g11-grp-6",
      "order": 6,
      "title": "Phần 2. Địa lí khu vực và quốc gia / Hoa Kỳ",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo11-b18",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Hoa Kỳ",
          "lessonNumber": 18,
          "title": "Vị trí địa lí, điều kiện tự nhiên và dân cư Hoa Kỳ",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b19",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Hoa Kỳ",
          "lessonNumber": 19,
          "title": "Kinh tế Hoa Kỳ",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g11-grp-7",
      "order": 7,
      "title": "Phần 2. Địa lí khu vực và quốc gia / Liên bang Nga",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo11-b20",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Liên bang Nga",
          "lessonNumber": 20,
          "title": "Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Liên bang Nga",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b21",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Liên bang Nga",
          "lessonNumber": 21,
          "title": "Kinh tế Liên bang Nga",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b22",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Liên bang Nga",
          "lessonNumber": 22,
          "title": "Thực hành: Tìm hiểu về công nghiệp khai thác dầu khí của Liên bang Nga",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g11-grp-8",
      "order": 8,
      "title": "Phần 2. Địa lí khu vực và quốc gia / Nhật Bản",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo11-b23",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Nhật Bản",
          "lessonNumber": 23,
          "title": "Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Nhật Bản",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b24",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Nhật Bản",
          "lessonNumber": 24,
          "title": "Kinh tế Nhật Bản",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b25",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Nhật Bản",
          "lessonNumber": 25,
          "title": "Thực hành: Viết báo cáo về hoạt động kinh tế đối ngoại của Nhật Bản",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g11-grp-9",
      "order": 9,
      "title": "Phần 2. Địa lí khu vực và quốc gia / Trung Quốc",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo11-b26",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Trung Quốc",
          "lessonNumber": 26,
          "title": "Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Trung Quốc",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b27",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Trung Quốc",
          "lessonNumber": 27,
          "title": "Kinh tế Trung Quốc",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b28",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Trung Quốc",
          "lessonNumber": 28,
          "title": "Thực hành: Viết báo cáo về sự thay đổi của kinh tế vùng duyên hải Trung Quốc",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g11-grp-10",
      "order": 10,
      "title": "Phần 2. Địa lí khu vực và quốc gia / Ô-xtrây-li-a",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo11-b29",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Ô-xtrây-li-a",
          "lessonNumber": 29,
          "title": "Thực hành: Tìm hiểu về kinh tế của Ô-xtrây-li-a",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g11-grp-11",
      "order": 11,
      "title": "Phần 2. Địa lí khu vực và quốc gia / Cộng hoà Nam Phi",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo11-b30",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Cộng hoà Nam Phi",
          "lessonNumber": 30,
          "title": "Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Cộng hoà Nam Phi",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo11-b31",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Cộng hoà Nam Phi",
          "lessonNumber": 31,
          "title": "Kinh tế Cộng hoà Nam Phi",
          "source": "Tài liệu tra cứu đối chiếu nguồn công khai SGK Địa lí 11 (Bản rà soát)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    }
  ],
  "12": [
    {
      "id": "g12-grp-1",
      "order": 1,
      "title": "Phần 1. Địa lí tự nhiên",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo12-b01",
          "grade": 12,
          "group": "Phần 1. Địa lí tự nhiên",
          "lessonNumber": 1,
          "title": "Vị trí địa lí và phạm vi lãnh thổ",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b02",
          "grade": 12,
          "group": "Phần 1. Địa lí tự nhiên",
          "lessonNumber": 2,
          "title": "Thiên nhiên nhiệt đới ẩm gió mùa",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b03",
          "grade": 12,
          "group": "Phần 1. Địa lí tự nhiên",
          "lessonNumber": 3,
          "title": "Sự phân hoá đa dạng của thiên nhiên",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b04",
          "grade": 12,
          "group": "Phần 1. Địa lí tự nhiên",
          "lessonNumber": 4,
          "title": "Thực hành: Viết báo cáo về sự phân hoá tự nhiên Việt Nam",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b05",
          "grade": 12,
          "group": "Phần 1. Địa lí tự nhiên",
          "lessonNumber": 5,
          "title": "Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b06",
          "grade": 12,
          "group": "Phần 1. Địa lí tự nhiên",
          "lessonNumber": 6,
          "title": "Thực hành: Tuyên truyền, sử dụng hợp lí tài nguyên thiên nhiên hoặc bảo vệ môi trường ở địa phương",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g12-grp-2",
      "order": 2,
      "title": "Phần 2. Địa lí dân cư",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo12-b07",
          "grade": 12,
          "group": "Phần 2. Địa lí dân cư",
          "lessonNumber": 7,
          "title": "Dân số Việt Nam",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b08",
          "grade": 12,
          "group": "Phần 2. Địa lí dân cư",
          "lessonNumber": 8,
          "title": "Lao động và việc làm",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b09",
          "grade": 12,
          "group": "Phần 2. Địa lí dân cư",
          "lessonNumber": 9,
          "title": "Đô thị hoá",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b10",
          "grade": 12,
          "group": "Phần 2. Địa lí dân cư",
          "lessonNumber": 10,
          "title": "Thực hành: Viết báo cáo về một chủ đề dân cư ở Việt Nam",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g12-grp-3",
      "order": 3,
      "title": "Phần 3. Địa lí các ngành kinh tế",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo12-b11",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 11,
          "title": "Chuyển dịch cơ cấu kinh tế",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b12",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 12,
          "title": "Vấn đề phát triển ngành nông nghiệp",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b13",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 13,
          "title": "Vấn đề phát triển ngành lâm nghiệp và thuỷ sản",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b14",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 14,
          "title": "Tổ chức lãnh thổ nông nghiệp",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b15",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 15,
          "title": "Thực hành: Tìm hiểu vai trò, tình hình phát triển và chuyển dịch cơ cấu ngành nông nghiệp, lâm nghiệp và thủy sản",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b16",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 16,
          "title": "Chuyển dịch cơ cấu ngành công nghiệp",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b17",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 17,
          "title": "Một số ngành công nghiệp",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b18",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 18,
          "title": "Tổ chức lãnh thổ công nghiệp",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b19",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 19,
          "title": "Thực hành: Vẽ biểu đồ, nhận xét và giải thích tình hình phát triển ngành công nghiệp",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b20",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 20,
          "title": "Vai trò, các nhân tố ảnh hưởng đến sự phát triển và phân bố các ngành dịch vụ",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b21",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 21,
          "title": "Giao thông vận tải và bưu chính viễn thông",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b22",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 22,
          "title": "Thương mại và du lịch",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b23",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 23,
          "title": "Thực hành: Tìm hiểu sự phát triển một số ngành dịch vụ",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g12-grp-4",
      "order": 4,
      "title": "Phần 4. Địa lí các vùng kinh tế",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo12-b24",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế",
          "lessonNumber": 24,
          "title": "Khai thác thế mạnh ở Trung du và miền núi phía Bắc",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b25",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế",
          "lessonNumber": 25,
          "title": "Phát triển kinh tế – xã hội ở Đồng bằng sông Hồng",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b26",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế",
          "lessonNumber": 26,
          "title": "Thực hành: Tìm hiểu vấn đề phát triển kinh tế biển ở Đồng bằng sông Hồng",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b27",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế",
          "lessonNumber": 27,
          "title": "Phát triển kinh tế – xã hội ở Bắc Trung Bộ",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b28",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế",
          "lessonNumber": 28,
          "title": "Phát triển kinh tế – xã hội ở Duyên hải Nam Trung Bộ và Tây Nguyên (Nam Trung Bộ)",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b29",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế",
          "lessonNumber": 29,
          "title": "Thực hành: Phân tích ý nghĩa của phát triển kinh tế – xã hội đối với quốc phòng, an ninh ở Duyên hải Nam Trung Bộ và Tây Nguyên (Nam Trung Bộ)",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b30",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế",
          "lessonNumber": 30,
          "title": "Phát triển kinh tế – xã hội ở Đông Nam Bộ",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b31",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế",
          "lessonNumber": 31,
          "title": "Sử dụng hợp lí tự nhiên để phát triển kinh tế ở Đồng bằng sông Cửu Long",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b32",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế",
          "lessonNumber": 32,
          "title": "Thực hành: Viết báo cáo về biến đổi khí hậu ở Đồng bằng sông Cửu Long",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b33",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế",
          "lessonNumber": 33,
          "title": "Phát triển kinh tế và đảm bảo quốc phòng an ninh ở Biển Đông và các đảo, quần đảo",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        },
        {
          "id": "geo12-b34",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế",
          "lessonNumber": 34,
          "title": "Thực hành: Viết báo cáo tuyên truyền về bảo vệ chủ quyền biển, đảo của Việt Nam",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    },
    {
      "id": "g12-grp-5",
      "order": 5,
      "title": "Phần 5. Địa lí địa phương",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo12-b35",
          "grade": 12,
          "group": "Phần 5. Địa lí địa phương",
          "lessonNumber": 35,
          "title": "Thực hành: Tìm hiểu địa lí địa phương",
          "source": "Danh mục tra cứu đối chiếu nguồn công khai SGK Địa lí 12 (Bản rà soát hiện hành)",
          "reviewStatus": "draft",
          "publicationStatus": "draft",
          "contentStatus": "draft",
          "contentType": "standard",
          "curriculumNote": "Nội dung chi tiết đang được biên soạn và kiểm duyệt"
        }
      ]
    }
  ]
};

export const GRADES_DATA: Record<GradeNumber, GradeCurriculum> = {
  6: {
    grade: 6,
    ...GRADE_METAS[6],
    bookSeries: OFFICIAL_BOOK_SERIES,
    statusNotice: CURRICULUM_STATUS_NOTICE,
    chapters: [],
    groups: CURRICULUM_GROUPS[6],
    totalLessons: CURRICULUM_GROUPS[6].reduce((sum, g) => sum + g.lessons.length, 0)
  },
  7: {
    grade: 7,
    ...GRADE_METAS[7],
    bookSeries: OFFICIAL_BOOK_SERIES,
    statusNotice: CURRICULUM_STATUS_NOTICE,
    chapters: [],
    groups: CURRICULUM_GROUPS[7],
    totalLessons: CURRICULUM_GROUPS[7].reduce((sum, g) => sum + g.lessons.length, 0)
  },
  8: {
    grade: 8,
    ...GRADE_METAS[8],
    bookSeries: OFFICIAL_BOOK_SERIES,
    statusNotice: CURRICULUM_STATUS_NOTICE,
    chapters: [],
    groups: CURRICULUM_GROUPS[8],
    totalLessons: CURRICULUM_GROUPS[8].reduce((sum, g) => sum + g.lessons.length, 0)
  },
  9: {
    grade: 9,
    ...GRADE_METAS[9],
    bookSeries: OFFICIAL_BOOK_SERIES,
    statusNotice: CURRICULUM_STATUS_NOTICE,
    chapters: [],
    groups: CURRICULUM_GROUPS[9],
    totalLessons: CURRICULUM_GROUPS[9].reduce((sum, g) => sum + g.lessons.length, 0)
  },
  10: {
    grade: 10,
    ...GRADE_METAS[10],
    bookSeries: OFFICIAL_BOOK_SERIES,
    statusNotice: CURRICULUM_STATUS_NOTICE,
    chapters: [],
    groups: CURRICULUM_GROUPS[10],
    totalLessons: CURRICULUM_GROUPS[10].reduce((sum, g) => sum + g.lessons.length, 0)
  },
  11: {
    grade: 11,
    ...GRADE_METAS[11],
    bookSeries: OFFICIAL_BOOK_SERIES,
    statusNotice: CURRICULUM_STATUS_NOTICE,
    chapters: [],
    groups: CURRICULUM_GROUPS[11],
    totalLessons: CURRICULUM_GROUPS[11].reduce((sum, g) => sum + g.lessons.length, 0)
  },
  12: {
    grade: 12,
    ...GRADE_METAS[12],
    bookSeries: OFFICIAL_BOOK_SERIES,
    statusNotice: CURRICULUM_STATUS_NOTICE,
    chapters: [],
    groups: CURRICULUM_GROUPS[12],
    totalLessons: CURRICULUM_GROUPS[12].reduce((sum, g) => sum + g.lessons.length, 0)
  }
};

export const LEVEL_METADATA: Record<EducationLevel, {
  level: EducationLevel;
  title: string;
  shortTitle: string;
  gradeRange: string;
  grades: GradeNumber[];
  summary: string;
  themeColor: string;
  accentColor: string;
}> = {
  thcs: {
    level: "thcs",
    title: "Cấp Trung học Cơ sở",
    shortTitle: "Khối THCS",
    gradeRange: "Lớp 6, 7, 8, 9",
    grades: [6, 7, 8, 9],
    summary: "Xây dựng nền tảng kiến thức bản đồ, nhận thức tự nhiên Trái Đất và bức tranh tổng quan về Địa lí Việt Nam.",
    themeColor: "#367EC7",
    accentColor: "#B8FF70"
  },
  thpt: {
    level: "thpt",
    title: "Cấp Trung học Phổ thông",
    shortTitle: "Khối THPT",
    gradeRange: "Lớp 10, 11, 12",
    grades: [10, 11, 12],
    summary: "Phát triển tư duy phân tích không gian, quy luật tự nhiên - kinh tế xã hội toàn cầu và chiến lược phát triển đất nước.",
    themeColor: "#3B5374",
    accentColor: "#79B9F2"
  }
};
