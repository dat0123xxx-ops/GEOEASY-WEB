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
    subtitle: "Địa lí tự nhiên và kinh tế – xã hội đại cương",
    description: "Tìm hiểu Trái Đất, các quy luật thiên nhiên, dân cư và các ngành kinh tế. Luyện đọc bản đồ, biểu đồ và bảng số liệu.",
    subjectDomain: "Địa lí đại cương",
    upcomingHighlights: [
      "Sử dụng bản đồ, GPS và bản đồ số",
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
    subtitle: "Tự nhiên, dân cư và kinh tế Việt Nam",
    description: "Tìm hiểu thiên nhiên, dân cư, các ngành và vùng kinh tế Việt Nam; vận dụng vào sử dụng tài nguyên, bảo vệ môi trường và học địa lí địa phương.",
    subjectDomain: "Địa lí Việt Nam",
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
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "intro",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 98–100. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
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
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "simulationId": "trai-dat-3d",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 102–103. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b02",
          "grade": 6,
          "group": "CHƯƠNG 1: BẢN ĐỒ -PHƯƠNG TIỆN THỂ HIỆN BỀ MẶT TRÁI ĐẤT",
          "lessonNumber": 2,
          "title": "Bản đồ. Một số lưới kinh, vĩ tuyến. Phương hướng trên bản đồ",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 104–105. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b03",
          "grade": 6,
          "group": "CHƯƠNG 1: BẢN ĐỒ -PHƯƠNG TIỆN THỂ HIỆN BỀ MẶT TRÁI ĐẤT",
          "lessonNumber": 3,
          "title": "Tỉ lệ bản đồ. Tính khoảng cách thực tế dựa vào tỉ lệ bản đồ",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 106–107. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b04",
          "grade": 6,
          "group": "CHƯƠNG 1: BẢN ĐỒ -PHƯƠNG TIỆN THỂ HIỆN BỀ MẶT TRÁI ĐẤT",
          "lessonNumber": 4,
          "title": "Kí hiệu và bảng chú giải bản đồ. Tìm đường đi trên bản đồ",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 108–112. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b05",
          "grade": 6,
          "group": "CHƯƠNG 1: BẢN ĐỒ -PHƯƠNG TIỆN THỂ HIỆN BỀ MẶT TRÁI ĐẤT",
          "lessonNumber": 5,
          "title": "Lược đồ trí nhớ",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 113–114. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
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
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 116–117. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b07",
          "grade": 6,
          "group": "CHƯƠNG 2: TRÁI ĐẤT –HÀNH TINH CỦA HỆ MẶT TRỜI",
          "lessonNumber": 7,
          "title": "Chuyển động tự quay quanh trục của Trái Đất và hệ quả",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 118–121. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b08",
          "grade": 6,
          "group": "CHƯƠNG 2: TRÁI ĐẤT –HÀNH TINH CỦA HỆ MẶT TRỜI",
          "lessonNumber": 8,
          "title": "Chuyển động của Trái Đất quanh Mặt Trời và hệ quả",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 122–124. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b09",
          "grade": 6,
          "group": "CHƯƠNG 2: TRÁI ĐẤT –HÀNH TINH CỦA HỆ MẶT TRỜI",
          "lessonNumber": 9,
          "title": "Xác định phương hướng ngoài thực tế",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 125–126. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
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
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 129–130. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b11",
          "grade": 6,
          "group": "CHƯƠNG 3: CẤU TẠO CỦA TRÁI ĐẤT. VỎ TRÁI ĐẤT",
          "lessonNumber": 11,
          "title": "Quá trình nội sinh và quá trình ngoại sinh. Hiện tượng tạo núi",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 131–132. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b12",
          "grade": 6,
          "group": "CHƯƠNG 3: CẤU TẠO CỦA TRÁI ĐẤT. VỎ TRÁI ĐẤT",
          "lessonNumber": 12,
          "title": "Núi lửa và động đất",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 133–134. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b13",
          "grade": 6,
          "group": "CHƯƠNG 3: CẤU TẠO CỦA TRÁI ĐẤT. VỎ TRÁI ĐẤT",
          "lessonNumber": 13,
          "title": "Các dạng địa hình chính trên Trái Đất. Khoáng sản",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 135–138. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b14",
          "grade": 6,
          "group": "CHƯƠNG 3: CẤU TẠO CỦA TRÁI ĐẤT. VỎ TRÁI ĐẤT",
          "lessonNumber": 14,
          "title": "Thực hành: Đọc lược đồ địa hình tỉ lệ lớn và lát cắt địa hình đơn giản",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 139–140. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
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
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 142–145. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b16",
          "grade": 6,
          "group": "CHƯƠNG 4: KHÍ HẬU VÀ BIẾN ĐỔI KHÍ HẬU",
          "lessonNumber": 16,
          "title": "Nhiệt độ không khí. Mây và mưa",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 146–149. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b17",
          "grade": 6,
          "group": "CHƯƠNG 4: KHÍ HẬU VÀ BIẾN ĐỔI KHÍ HẬU",
          "lessonNumber": 17,
          "title": "Thời tiết và khí hậu. Biến đổi khí hậu",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 150–152. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b18",
          "grade": 6,
          "group": "CHƯƠNG 4: KHÍ HẬU VÀ BIẾN ĐỔI KHÍ HẬU",
          "lessonNumber": 18,
          "title": "Thực hành: Phân tích biểu đồ nhiệt độ, lượng mưa",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 153–154. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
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
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 156–157. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b20",
          "grade": 6,
          "group": "CHƯƠNG 5: NƯỚC TRÊN TRÁI ĐẤT",
          "lessonNumber": 20,
          "title": "Sông và hồ. Nước ngầm và băng hà",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 158–162. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b21",
          "grade": 6,
          "group": "CHƯƠNG 5: NƯỚC TRÊN TRÁI ĐẤT",
          "lessonNumber": 21,
          "title": "Biển và đại dương",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 163–166. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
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
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 168–170. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b23",
          "grade": 6,
          "group": "CHƯƠNG 6: ĐẤT VÀ SINH VẬT TRÊN TRÁI ĐẤT",
          "lessonNumber": 23,
          "title": "Sự sống trên Trái Đất",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 171–172. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b24",
          "grade": 6,
          "group": "CHƯƠNG 6: ĐẤT VÀ SINH VẬT TRÊN TRÁI ĐẤT",
          "lessonNumber": 24,
          "title": "Rừng nhiệt đới",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 173–174. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b25",
          "grade": 6,
          "group": "CHƯƠNG 6: ĐẤT VÀ SINH VẬT TRÊN TRÁI ĐẤT",
          "lessonNumber": 25,
          "title": "Sự phân bố các đới thiên nhiên trên Trái Đất",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 175–176. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b26",
          "grade": 6,
          "group": "CHƯƠNG 6: ĐẤT VÀ SINH VẬT TRÊN TRÁI ĐẤT",
          "lessonNumber": 26,
          "title": "Thực hành: Tìm hiểu môi trường tự nhiên địa phương",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 177–178. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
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
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 180–183. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b28",
          "grade": 6,
          "group": "CHƯƠNG 7: CON NGƯỜI VÀ THIÊN NHIÊN",
          "lessonNumber": 28,
          "title": "Mối quan hệ giữa con người và thiên nhiên",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 184–186. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b29",
          "grade": 6,
          "group": "CHƯƠNG 7: CON NGƯỜI VÀ THIÊN NHIÊN",
          "lessonNumber": 29,
          "title": "Bảo vệ tự nhiên và khai thác thông minh các tài nguyên thiên nhiên vì sự phát triển bền vững",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 187–188. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
        },
        {
          "id": "geo6-b30",
          "grade": 6,
          "group": "CHƯƠNG 7: CON NGƯỜI VÀ THIÊN NHIÊN",
          "lessonNumber": 30,
          "title": "Thực hành: Tìm hiểu mối quan hệ giữa con người và thiên nhiên địa phương",
          "source": "SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục của bài trong bản SGK điện tử mã h26, tr. 189–190. Bản tóm lược do GEOEASY biên soạn; đối chiếu bản in của lớp khi duyệt.",
          "sourceUrl": "https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334"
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
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 96–100. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
        },
        {
          "id": "geo7-b02",
          "grade": 7,
          "group": "Chương 1: Châu Âu",
          "lessonNumber": 2,
          "title": "Đặc điểm dân cư xã hội Châu Âu",
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 101–103. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
        },
        {
          "id": "geo7-b03",
          "grade": 7,
          "group": "Chương 1: Châu Âu",
          "lessonNumber": 3,
          "title": "Khai thác sử dụng và bảo vệ thiên nhiên ở Châu Âu",
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 104–106. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
        },
        {
          "id": "geo7-b04",
          "grade": 7,
          "group": "Chương 1: Châu Âu",
          "lessonNumber": 4,
          "title": "Liên Minh Châu Âu",
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 107–108. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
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
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 109–114. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
        },
        {
          "id": "geo7-b06",
          "grade": 7,
          "group": "Chương 2: Châu Á",
          "lessonNumber": 6,
          "title": "Đặc điểm dân cư, xã hội châu Á",
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 115–117. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
        },
        {
          "id": "geo7-b07",
          "grade": 7,
          "group": "Chương 2: Châu Á",
          "lessonNumber": 7,
          "title": "Bản đồ chính trị Châu Á, các khu vực của Châu Á",
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 118–125. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
        },
        {
          "id": "geo7-b08",
          "grade": 7,
          "group": "Chương 2: Châu Á",
          "lessonNumber": 8,
          "title": "Thực hành: Tìm hiểu về các nền kinh tế lớn và kinh tế mới nổi của châu Á",
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 126. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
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
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 127–132. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
        },
        {
          "id": "geo7-b10",
          "grade": 7,
          "group": "Chương 3: Châu Phi",
          "lessonNumber": 10,
          "title": "Đặc điểm dân cư xã hội Châu Phi",
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 133–134. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
        },
        {
          "id": "geo7-b11",
          "grade": 7,
          "group": "Chương 3: Châu Phi",
          "lessonNumber": 11,
          "title": "Phương thức con người khai thác, sử dụng và bảo vệ thiên nhiên ở châu Phi",
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 135–137. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
        },
        {
          "id": "geo7-b12",
          "grade": 7,
          "group": "Chương 3: Châu Phi",
          "lessonNumber": 12,
          "title": "Thực hành: Tìm hiểu khái quát Cộng hòa Nam Phi",
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 138. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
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
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 139–141. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
        },
        {
          "id": "geo7-b14",
          "grade": 7,
          "group": "Chương 4: Châu Mỹ",
          "lessonNumber": 14,
          "title": "Đặc điểm tự nhiên Bắc Mĩ",
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 142–144. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
        },
        {
          "id": "geo7-b15",
          "grade": 7,
          "group": "Chương 4: Châu Mỹ",
          "lessonNumber": 15,
          "title": "Đặc điểm dân cư, xã hội, phương thức khai thác tự nhiên bền vững ở Bắc Mĩ",
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 145–148. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
        },
        {
          "id": "geo7-b16",
          "grade": 7,
          "group": "Chương 4: Châu Mỹ",
          "lessonNumber": 16,
          "title": "Đặc điểm tự nhiên Trung và Nam Mĩ",
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 149–151. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
        },
        {
          "id": "geo7-b17",
          "grade": 7,
          "group": "Chương 4: Châu Mỹ",
          "lessonNumber": 17,
          "title": "Đặc điểm dân cư, xã hội Trung và Nam Mĩ, khai thác, sử dụng và bảo vệ rừng A-ma-dôn",
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 152–155. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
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
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 156–161. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
        },
        {
          "id": "geo7-b19",
          "grade": 7,
          "group": "Chương 5: Châu Đại Dương Và Châu Nam Cực",
          "lessonNumber": 19,
          "title": "Châu Nam Cực",
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính và mục nhỏ trong SGK điện tử mã h26, tr. 162–165. Nội dung được viết lại để học sinh tự học; đối chiếu bản in của lớp khi phê duyệt.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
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
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "general_topic",
          "curriculumNote": "Đã đối chiếu trực tiếp ảnh SGK điện tử mã h26 trang 166–169: ba mục lớn và hai hành trình trong mục 2. Đây là chủ đề chung; bản viết tập trung không gian, đường biển và tác động giao lưu, không thay thế đầy đủ phần Lịch sử.",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284"
        },
        {
          "id": "geo7-chude-do-thi",
          "grade": 7,
          "group": "CHỦ ĐỀ CHUNG",
          "lessonNumber": null,
          "title": "Chủ đề 2. Đô thị: Lịch sử và hiện tại",
          "source": "SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26",
          "sourceUrl": "https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284",
          "contentType": "general_topic",
          "catalogRole": "textbook",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "curriculumNote": "Đã xem trực tiếp ảnh SGK điện tử mã h26 trang 170–174: hai mục lớn, mỗi mục có hai nhánh a/b. Mục lục OCR ghi “hiện đại” nhưng ảnh tiêu đề trang 170 ghi “hiện tại”; lấy ảnh sách làm căn cứ. Đây là chủ đề liên môn, bản tóm lược tập trung mối quan hệ địa lí, kinh tế và đô thị."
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
          "source": "SGK Lịch sử và Địa lí 8 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 95–98. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495351297"
        },
        {
          "id": "geo8-b02",
          "grade": 8,
          "group": "CHƯƠNG 1: VỊ TRÍ ĐỊA LÍ VÀ PHẠM VI LÃNH THỔ, ĐỊA HÌNH VÀ KHOÁNG SẢN VIỆT NAM",
          "lessonNumber": 2,
          "title": "Địa hình Việt Nam",
          "source": "SGK Lịch sử và Địa lí 8 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 99–110. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495351297"
        },
        {
          "id": "geo8-b03",
          "grade": 8,
          "group": "CHƯƠNG 1: VỊ TRÍ ĐỊA LÍ VÀ PHẠM VI LÃNH THỔ, ĐỊA HÌNH VÀ KHOÁNG SẢN VIỆT NAM",
          "lessonNumber": 3,
          "title": "Khoáng sản Việt Nam",
          "source": "SGK Lịch sử và Địa lí 8 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 111–114. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495351297"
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
          "source": "SGK Lịch sử và Địa lí 8 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 115–119. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495351297"
        },
        {
          "id": "geo8-b05",
          "grade": 8,
          "group": "CHƯƠNG 2: KHÍ HẬU VÀ THỦY VĂN VIỆT NAM",
          "lessonNumber": 5,
          "title": "Thực hành: Đọc biểu đồ khí hậu",
          "source": "SGK Lịch sử và Địa lí 8 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã xem trực tiếp ảnh SGK trang 120: bài có tên “Thực hành: Đọc biểu đồ khí hậu”, không chia các mục đánh số. Mục lục HTML còn ghi tên khác; cần ưu tiên ảnh trang sách. Hướng dẫn dưới đây được viết lại cho học sinh.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495351297"
        },
        {
          "id": "geo8-b06",
          "grade": 8,
          "group": "CHƯƠNG 2: KHÍ HẬU VÀ THỦY VĂN VIỆT NAM",
          "lessonNumber": 6,
          "title": "Thủy văn Việt Nam",
          "source": "SGK Lịch sử và Địa lí 8 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 121–127. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495351297"
        },
        {
          "id": "geo8-b07",
          "grade": 8,
          "group": "CHƯƠNG 2: KHÍ HẬU VÀ THỦY VĂN VIỆT NAM",
          "lessonNumber": 7,
          "title": "Vai trò của tài nguyên khí hậu và tài nguyên nước đối với sự phát triển kinh tế-xã hội của nước ta",
          "source": "SGK Lịch sử và Địa lí 8 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 128–131. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495351297"
        },
        {
          "id": "geo8-b08",
          "grade": 8,
          "group": "CHƯƠNG 2: KHÍ HẬU VÀ THỦY VĂN VIỆT NAM",
          "lessonNumber": 8,
          "title": "Tác động của biến đổi khí hậu đối với tự nhiên Việt Nam",
          "source": "SGK Lịch sử và Địa lí 8 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã xem trực tiếp ảnh SGK trang 132–135, gồm ba mục và các ý thuỷ văn/thổ nhưỡng/sinh vật. Tên bài trên trang 132 là “Tác động của biến đổi khí hậu đối với tự nhiên Việt Nam”; mục lục HTML còn tên cũ.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495351297"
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
          "source": "SGK Lịch sử và Địa lí 8 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 136–142. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495351297"
        },
        {
          "id": "geo8-b10",
          "grade": 8,
          "group": "CHƯƠNG 3: THỔ NHƯỠNG VÀ SINH VẬT VIỆT NAM",
          "lessonNumber": 10,
          "title": "Sinh vật Việt Nam",
          "source": "SGK Lịch sử và Địa lí 8 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 143–146. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495351297"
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
          "source": "SGK Lịch sử và Địa lí 8 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 147–151. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495351297"
        },
        {
          "id": "geo8-b12",
          "grade": 8,
          "group": "CHƯƠNG 4: BIỂN ĐẢO VIỆT NAM",
          "lessonNumber": 12,
          "title": "Môi trường và tài nguyên biển đảo Việt Nam",
          "source": "SGK Lịch sử và Địa lí 8 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 152–154. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495351297"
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
          "source": "SGK Lịch sử và Địa lí 8 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "general_topic",
          "curriculumNote": "Đã xem ảnh SGK trang 155–161 và đối chiếu đủ ba mục. Đây là chủ đề chung; bản tóm tắt tập trung mối quan hệ địa lí giữa dòng sông, châu thổ và sinh kế, không thay thế phần Lịch sử.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495351297"
        },
        {
          "id": "geo8-chude-65",
          "grade": 8,
          "group": "CHỦ ĐỀ CHUNG",
          "lessonNumber": null,
          "title": "Chủ đề chung 2: Bảo vệ chủ quyền. Các quyền và lợi ích hợp pháp của Việt Nam ở biển đông",
          "source": "SGK Lịch sử và Địa lí 8 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "general_topic",
          "curriculumNote": "Đã xem ảnh SGK trang 162–169, xác định đủ ba mục lớn của chủ đề. Bản tóm tắt chỉ khai triển phần Địa lí và kiến thức nền; diễn biến lịch sử trong mục 3 cần học cùng phần Lịch sử, chưa thay thế đầy đủ nội dung liên môn.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495351297"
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
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 117–119. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b02",
          "grade": 9,
          "group": "CHƯƠNG 1. ĐỊA LÍ DÂN CƯ",
          "lessonNumber": 2,
          "title": "Phân bố dân cư và các loại hình quần cư",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 120–122. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b03",
          "grade": 9,
          "group": "CHƯƠNG 1. ĐỊA LÍ DÂN CƯ",
          "lessonNumber": 3,
          "title": "Lao động và việc làm",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 123–126. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b04",
          "grade": 9,
          "group": "CHƯƠNG 1. ĐỊA LÍ DÂN CƯ",
          "lessonNumber": 4,
          "title": "Thực hành: Tìm hiểu vấn đề việc làm ở địa phương và phân hóa thu nhập theo vùng",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 127–128. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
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
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 129–135. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b06",
          "grade": 9,
          "group": "CHƯƠNG 2. ĐỊA LÍ CÁC NGÀNH KINH TẾ",
          "lessonNumber": 6,
          "title": "Lâm nghiệp và thủy sản",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 136–140. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b07",
          "grade": 9,
          "group": "CHƯƠNG 2. ĐỊA LÍ CÁC NGÀNH KINH TẾ",
          "lessonNumber": 7,
          "title": "Thực hành: viết báo cáo về một mô hình sản xuất nông nghiệp có hiệu quả",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 141. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b08",
          "grade": 9,
          "group": "CHƯƠNG 2. ĐỊA LÍ CÁC NGÀNH KINH TẾ",
          "lessonNumber": 8,
          "title": "Công nghiệp",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 142–150. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b09",
          "grade": 9,
          "group": "CHƯƠNG 2. ĐỊA LÍ CÁC NGÀNH KINH TẾ",
          "lessonNumber": 9,
          "title": "Thực hành: Xác định một số hình thức tổ chức lãnh thổ công nghiệp ở nước ta",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã xem trực tiếp ảnh SGK tr.151: bài yêu cầu xác định khu công nghiệp, khu công nghệ cao và gồm 2 mục. Mục lục HTML ghi tên “trung tâm công nghiệp” chưa cập nhật; ưu tiên ảnh trang sách.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b10",
          "grade": 9,
          "group": "CHƯƠNG 2. ĐỊA LÍ CÁC NGÀNH KINH TẾ",
          "lessonNumber": 10,
          "title": "Dịch vụ",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 152–156. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b11",
          "grade": 9,
          "group": "CHƯƠNG 2. ĐỊA LÍ CÁC NGÀNH KINH TẾ",
          "lessonNumber": 11,
          "title": "Thực hành: Tìm hiểu xu hướng phát triển ngành thương mại, du lịch",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 157. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        }
      ]
    },
    {
      "id": "g9-grp-3",
      "order": 3,
      "title": "CHƯƠNG 3. SỰ PHÂN HOÁ LÃNH THỔ",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo9-b12",
          "grade": 9,
          "group": "CHƯƠNG 3. SỰ PHÂN HOÁ LÃNH THỔ",
          "lessonNumber": 12,
          "title": "Vùng Trung du và miền núi Phía Bắc",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 158–165. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b13",
          "grade": 9,
          "group": "CHƯƠNG 3. SỰ PHÂN HOÁ LÃNH THỔ",
          "lessonNumber": 13,
          "title": "Vùng Đồng bằng sông Hồng",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 166–175. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b14",
          "grade": 9,
          "group": "CHƯƠNG 3. SỰ PHÂN HOÁ LÃNH THỔ",
          "lessonNumber": 14,
          "title": "Vùng Bắc Trung Bộ",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 176–184. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b15",
          "grade": 9,
          "group": "CHƯƠNG 3. SỰ PHÂN HOÁ LÃNH THỔ",
          "lessonNumber": 15,
          "title": "Thực hành: Tìm hiểu vấn đề phòng chống thiên tai và ứng phó với biến đổi khí hậu ở vùng Bắc Trung Bộ",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 185. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b16",
          "grade": 9,
          "group": "CHƯƠNG 3. SỰ PHÂN HOÁ LÃNH THỔ",
          "lessonNumber": 16,
          "title": "Vùng Duyên hải Nam Trung Bộ và Tây Nguyên",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 186–194. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b17",
          "grade": 9,
          "group": "CHƯƠNG 3. SỰ PHÂN HOÁ LÃNH THỔ",
          "lessonNumber": 17,
          "title": "Vùng Đông Nam Bộ",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 195–203. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b18",
          "grade": 9,
          "group": "CHƯƠNG 3. SỰ PHÂN HOÁ LÃNH THỔ",
          "lessonNumber": 18,
          "title": "Thực hành: Phân tích ý nghĩa của việc tăng cường kết nối liên vùng đối với sự phát triển của vùng Đông Nam Bộ",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 204. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b19",
          "grade": 9,
          "group": "CHƯƠNG 3. SỰ PHÂN HOÁ LÃNH THỔ",
          "lessonNumber": 19,
          "title": "Vùng Đồng bằng sông Cửu Long",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 205–212. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b20",
          "grade": 9,
          "group": "CHƯƠNG 3. SỰ PHÂN HOÁ LÃNH THỔ",
          "lessonNumber": 20,
          "title": "Thực hành: Tìm hiểu về tác động của biến đổi khí hậu đối với vùng Đồng bằng sông Cửu Long",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 213. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
        },
        {
          "id": "geo9-b21",
          "grade": 9,
          "group": "CHƯƠNG 3. SỰ PHÂN HOÁ LÃNH THỔ",
          "lessonNumber": 21,
          "title": "Phát triển tổng hợp kinh tế và bảo vệ tài nguyên, môi trường biển đảo",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự các mục trong SGK điện tử, trang 214–220. Nội dung bên dưới là bản tóm tắt tự viết, còn chờ duyệt chuyên môn.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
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
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "general_topic",
          "catalogRole": "textbook",
          "curriculumNote": "Đã đối chiếu 3 mục và hai nhánh của mục 2 trong chủ đề chung SGK tr.221–224. Trình bày mối quan hệ Địa lí giữa đô thị, kinh tế và đời sống; không thay thế nội dung Lịch sử."
        },
        {
          "id": "geo9-chude-87",
          "grade": 9,
          "group": "CHỦ ĐỀ CHUNG",
          "lessonNumber": null,
          "title": "Chủ đề 2. Văn minh châu thổ sông Hồng và sông Cửu Long(2)",
          "source": "SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "general_topic",
          "curriculumNote": "Đã đối chiếu đủ 2 mục lớn và các nhánh của chủ đề chung SGK tr.225–228, khôi phục nội dung văn hoá bị thiếu trong bản soạn cũ. Bản tóm tắt tập trung địa lí văn hoá, sinh kế và môi trường.",
          "sourceUrl": "https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589"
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
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "general_topic",
          "curriculumNote": "Học liệu bổ trợ theo kế hoạch giáo viên, không coi là Chủ đề chung 3 của SGK9 đã đối chiếu. Nguồn pháp lí chỉ phục vụ kiến thức nền, không thay thế việc đọc văn bản chính thức trong trường hợp cụ thể.",
          "catalogRole": "supplement"
        }
      ]
    }
  ],
  "10": [
    {
      "id": "g10-sgk-grp-1",
      "order": 1,
      "title": "MỘT SỐ VẤN ĐỀ CHUNG",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo10-b01",
          "grade": 10,
          "group": "MỘT SỐ VẤN ĐỀ CHUNG",
          "lessonNumber": 1,
          "title": "Môn Địa lí với định hướng nghề nghiệp",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        }
      ]
    },
    {
      "id": "g10-sgk-grp-2",
      "order": 2,
      "title": "CHƯƠNG 1. SỬ DỤNG BẢN ĐỒ",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo10-b02",
          "grade": 10,
          "group": "CHƯƠNG 1. SỬ DỤNG BẢN ĐỒ",
          "lessonNumber": 2,
          "title": "Phương pháp biểu hiện các đối tượng địa lí trên bản đồ",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b03",
          "grade": 10,
          "group": "CHƯƠNG 1. SỬ DỤNG BẢN ĐỒ",
          "lessonNumber": 3,
          "title": "Sử dụng bản đồ trong học tập và đời sống, một số ứng dụng của GPS và bản đồ số trong đời sống",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        }
      ]
    },
    {
      "id": "g10-sgk-grp-3",
      "order": 3,
      "title": "CHƯƠNG 2. TRÁI ĐẤT",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo10-b04",
          "grade": 10,
          "group": "CHƯƠNG 2. TRÁI ĐẤT",
          "lessonNumber": 4,
          "title": "Sự hình thành Trái Đất, vỏ Trái Đất và vật liệu cấu tạo vỏ Trái đất",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b05",
          "grade": 10,
          "group": "CHƯƠNG 2. TRÁI ĐẤT",
          "lessonNumber": 5,
          "title": "Hệ quả địa lí các chuyển động của Trái Đất",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        }
      ]
    },
    {
      "id": "g10-sgk-grp-4",
      "order": 4,
      "title": "CHƯƠNG 3. THẠCH QUYỂN",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo10-b06",
          "grade": 10,
          "group": "CHƯƠNG 3. THẠCH QUYỂN",
          "lessonNumber": 6,
          "title": "Thạch quyển, thuyết kiến tạo mảng",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b07",
          "grade": 10,
          "group": "CHƯƠNG 3. THẠCH QUYỂN",
          "lessonNumber": 7,
          "title": "Nội lực và ngoại lực",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b08",
          "grade": 10,
          "group": "CHƯƠNG 3. THẠCH QUYỂN",
          "lessonNumber": 8,
          "title": "Thực hành: Sự phân bố các vành đai động đất, núi lửa",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đầy đủ yêu cầu thực hành trong SGK điện tử. Các bước dưới đây do GEOEASY sắp xếp để em tự làm, không phải tên các đề mục được in trong sách.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        }
      ]
    },
    {
      "id": "g10-sgk-grp-5",
      "order": 5,
      "title": "CHƯƠNG 4. KHÍ QUYỂN",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo10-b09",
          "grade": 10,
          "group": "CHƯƠNG 4. KHÍ QUYỂN",
          "lessonNumber": 9,
          "title": "Khí quyển, các yếu tố khí hậu",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b10",
          "grade": 10,
          "group": "CHƯƠNG 4. KHÍ QUYỂN",
          "lessonNumber": 10,
          "title": "Thực hành: Đọc bản đồ các đới và các kiểu khí hậu trên Trái Đất, phân tích biểu đồ một số kiểu khí hậu",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        }
      ]
    },
    {
      "id": "g10-sgk-grp-6",
      "order": 6,
      "title": "CHƯƠNG 5. THUỶ QUYỂN",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo10-b11",
          "grade": 10,
          "group": "CHƯƠNG 5. THUỶ QUYỂN",
          "lessonNumber": 11,
          "title": "Thủy quyển, nước trên lục địa",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b12",
          "grade": 10,
          "group": "CHƯƠNG 5. THUỶ QUYỂN",
          "lessonNumber": 12,
          "title": "Nước biển và đại dương",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b13",
          "grade": 10,
          "group": "CHƯƠNG 5. THUỶ QUYỂN",
          "lessonNumber": 13,
          "title": "Thực hành: Phân tích chế độ nước của sông Hồng",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đầy đủ yêu cầu thực hành trong SGK điện tử. Các bước dưới đây do GEOEASY sắp xếp để em tự làm, không phải tên các đề mục được in trong sách.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        }
      ]
    },
    {
      "id": "g10-sgk-grp-7",
      "order": 7,
      "title": "CHƯƠNG 6. SINH QUYỂN",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo10-b14",
          "grade": 10,
          "group": "CHƯƠNG 6. SINH QUYỂN",
          "lessonNumber": 14,
          "title": "Đất trên Trái Đất",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b15",
          "grade": 10,
          "group": "CHƯƠNG 6. SINH QUYỂN",
          "lessonNumber": 15,
          "title": "Sinh quyển",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b16",
          "grade": 10,
          "group": "CHƯƠNG 6. SINH QUYỂN",
          "lessonNumber": 16,
          "title": "Thực hành: Tìm hiểu về sự phân bố đất và sinh vật trên Trái Đất",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        }
      ]
    },
    {
      "id": "g10-sgk-grp-8",
      "order": 8,
      "title": "CHƯƠNG 7. MỘT SỐ QUY LUẬT CỦA VỎ ĐỊA LÍ",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo10-b17",
          "grade": 10,
          "group": "CHƯƠNG 7. MỘT SỐ QUY LUẬT CỦA VỎ ĐỊA LÍ",
          "lessonNumber": 17,
          "title": "Vỏ địa lí, quy luật thống nhất và hoàn chỉnh của vỏ địa lí",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b18",
          "grade": 10,
          "group": "CHƯƠNG 7. MỘT SỐ QUY LUẬT CỦA VỎ ĐỊA LÍ",
          "lessonNumber": 18,
          "title": "Quy luật địa đới và quy luật phi địa đới",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        }
      ]
    },
    {
      "id": "g10-sgk-grp-9",
      "order": 9,
      "title": "CHƯƠNG 8. ĐỊA LÍ DÂN CƯ",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo10-b19",
          "grade": 10,
          "group": "CHƯƠNG 8. ĐỊA LÍ DÂN CƯ",
          "lessonNumber": 19,
          "title": "Quy mô dân số, gia tăng dân số và cơ cấu dân số thế giới",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b20",
          "grade": 10,
          "group": "CHƯƠNG 8. ĐỊA LÍ DÂN CƯ",
          "lessonNumber": 20,
          "title": "Phân bố dân cư và đô thị hóa trên thế giới",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        }
      ]
    },
    {
      "id": "g10-sgk-grp-10",
      "order": 10,
      "title": "CHƯƠNG 9. CÁC NGUỒN LỰC, MỘT SỐ TIÊU CHÍ ĐÁNH GIÁ SỰ PHÁT TRIỂN KINH TẾ",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo10-b21",
          "grade": 10,
          "group": "CHƯƠNG 9. CÁC NGUỒN LỰC, MỘT SỐ TIÊU CHÍ ĐÁNH GIÁ SỰ PHÁT TRIỂN KINH TẾ",
          "lessonNumber": 21,
          "title": "Các nguồn lực phát triển kinh tế",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b22",
          "grade": 10,
          "group": "CHƯƠNG 9. CÁC NGUỒN LỰC, MỘT SỐ TIÊU CHÍ ĐÁNH GIÁ SỰ PHÁT TRIỂN KINH TẾ",
          "lessonNumber": 22,
          "title": "Cơ cấu kinh tế, tổng sản phẩm trong nước và tổng thu nhập quốc gia",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        }
      ]
    },
    {
      "id": "g10-sgk-grp-11",
      "order": 11,
      "title": "CHƯƠNG 10. ĐỊA LÍ NGÀNH NÔNG NGHIỆP, LÂM NGHIỆP, THUỶ SẢN",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo10-b23",
          "grade": 10,
          "group": "CHƯƠNG 10. ĐỊA LÍ NGÀNH NÔNG NGHIỆP, LÂM NGHIỆP, THUỶ SẢN",
          "lessonNumber": 23,
          "title": "Vai trò, đặc điểm, các nhân tố ảnh hưởng đến sự phát triển và phân bố nông nghiệp, lâm nghiệp, thủy sản",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b24",
          "grade": 10,
          "group": "CHƯƠNG 10. ĐỊA LÍ NGÀNH NÔNG NGHIỆP, LÂM NGHIỆP, THUỶ SẢN",
          "lessonNumber": 24,
          "title": "Địa lí ngành nông nghiệp",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b25",
          "grade": 10,
          "group": "CHƯƠNG 10. ĐỊA LÍ NGÀNH NÔNG NGHIỆP, LÂM NGHIỆP, THUỶ SẢN",
          "lessonNumber": 25,
          "title": "Địa lí ngành lâm nghiệp và ngành thủy sản",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b26",
          "grade": 10,
          "group": "CHƯƠNG 10. ĐỊA LÍ NGÀNH NÔNG NGHIỆP, LÂM NGHIỆP, THUỶ SẢN",
          "lessonNumber": 26,
          "title": "Tổ chức lãnh thổ nông nghiệp, một số vấn đề phát triển nông nghiệp hiện đại trên thế giới và định hướng phát triển nông nghiệp trong tương lai",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b27",
          "grade": 10,
          "group": "CHƯƠNG 10. ĐỊA LÍ NGÀNH NÔNG NGHIỆP, LÂM NGHIỆP, THUỶ SẢN",
          "lessonNumber": 27,
          "title": "Thực hành: Vẽ và nhận xét biểu đồ về sản lượng lương thực của thế giới",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đầy đủ yêu cầu thực hành trong SGK điện tử. Các bước dưới đây do GEOEASY sắp xếp để em tự làm, không phải tên các đề mục được in trong sách.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        }
      ]
    },
    {
      "id": "g10-sgk-grp-12",
      "order": 12,
      "title": "CHƯƠNG 11. ĐỊA LÍ NGÀNH CÔNG NGHIỆP",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo10-b28",
          "grade": 10,
          "group": "CHƯƠNG 11. ĐỊA LÍ NGÀNH CÔNG NGHIỆP",
          "lessonNumber": 28,
          "title": "Vai trò, đặc điểm, cơ cấu ngành công nghiệp và các nhân tố ảnh hưởng đến sự phát triển và phân bố công nghiệp",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b29",
          "grade": 10,
          "group": "CHƯƠNG 11. ĐỊA LÍ NGÀNH CÔNG NGHIỆP",
          "lessonNumber": 29,
          "title": "Địa lí một số ngành công nghiệp",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b30",
          "grade": 10,
          "group": "CHƯƠNG 11. ĐỊA LÍ NGÀNH CÔNG NGHIỆP",
          "lessonNumber": 30,
          "title": "Tổ chức lãnh thổ công nghiệp",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b31",
          "grade": 10,
          "group": "CHƯƠNG 11. ĐỊA LÍ NGÀNH CÔNG NGHIỆP",
          "lessonNumber": 31,
          "title": "Tác động của công nghiệp đối với môi trường, phát triển năng lượng tái tạo, định hướng phát triển công nghiệp trong tương lai",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b32",
          "grade": 10,
          "group": "CHƯƠNG 11. ĐỊA LÍ NGÀNH CÔNG NGHIỆP",
          "lessonNumber": 32,
          "title": "Thực hành: Viết báo cáo tìm hiểu một vấn đề về công nghiệp",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        }
      ]
    },
    {
      "id": "g10-sgk-grp-13",
      "order": 13,
      "title": "CHƯƠNG 12. ĐỊA LÍ NGÀNH DỊCH VỤ",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo10-b33",
          "grade": 10,
          "group": "CHƯƠNG 12. ĐỊA LÍ NGÀNH DỊCH VỤ",
          "lessonNumber": 33,
          "title": "Cơ cấu, vai trò, đặc điểm các nhân tố ảnh hưởng đến sự phát triển và phân bố dịch vụ",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b34",
          "grade": 10,
          "group": "CHƯƠNG 12. ĐỊA LÍ NGÀNH DỊCH VỤ",
          "lessonNumber": 34,
          "title": "Địa lí ngành giao thông vận tải",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b35",
          "grade": 10,
          "group": "CHƯƠNG 12. ĐỊA LÍ NGÀNH DỊCH VỤ",
          "lessonNumber": 35,
          "title": "Địa lí ngành bưu chính viễn thông",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b36",
          "grade": 10,
          "group": "CHƯƠNG 12. ĐỊA LÍ NGÀNH DỊCH VỤ",
          "lessonNumber": 36,
          "title": "Địa lí ngành du lịch",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b37",
          "grade": 10,
          "group": "CHƯƠNG 12. ĐỊA LÍ NGÀNH DỊCH VỤ",
          "lessonNumber": 37,
          "title": "Địa lí ngành thương mại và ngành tài chính ngân hàng",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b38",
          "grade": 10,
          "group": "CHƯƠNG 12. ĐỊA LÍ NGÀNH DỊCH VỤ",
          "lessonNumber": 38,
          "title": "Thực hành: Viết báo cáo tìm hiểu về một ngành dịch vụ",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        }
      ]
    },
    {
      "id": "g10-sgk-grp-14",
      "order": 14,
      "title": "CHƯƠNG 13. PHÁT TRIỂN BỀN VỮNG VÀ TĂNG TRƯỞNG XANH",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo10-b39",
          "grade": 10,
          "group": "CHƯƠNG 13. PHÁT TRIỂN BỀN VỮNG VÀ TĂNG TRƯỞNG XANH",
          "lessonNumber": 39,
          "title": "Môi trường và tài nguyên thiên nhiên",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
        },
        {
          "id": "geo10-b40",
          "grade": 10,
          "group": "CHƯƠNG 13. PHÁT TRIỂN BỀN VỮNG VÀ TĂNG TRƯỞNG XANH",
          "lessonNumber": 40,
          "title": "Phát triển bền vững và tăng trưởng xanh",
          "source": "Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu thứ tự, ý chính của các mục với sách học sinh điện tử. Tên mục được rút gọn khi cần; phần diễn giải do GEOEASY biên soạn.",
          "sourceUrl": "https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802"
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
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 5–8, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b02",
          "grade": 11,
          "group": "Phần 1. Một số vấn đề về kinh tế – xã hội thế giới",
          "lessonNumber": 2,
          "title": "Toàn cầu hoá và khu vực hoá kinh tế",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 9–12, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b03",
          "grade": 11,
          "group": "Phần 1. Một số vấn đề về kinh tế – xã hội thế giới",
          "lessonNumber": 3,
          "title": "Thực hành: Tìm hiểu về cơ hội và thách thức của toàn cầu hoá và khu vực hoá kinh tế",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 13, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b04",
          "grade": 11,
          "group": "Phần 1. Một số vấn đề về kinh tế – xã hội thế giới",
          "lessonNumber": 4,
          "title": "Một số tổ chức quốc tế và khu vực, an ninh toàn cầu",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 14–19, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b05",
          "grade": 11,
          "group": "Phần 1. Một số vấn đề về kinh tế – xã hội thế giới",
          "lessonNumber": 5,
          "title": "Thực hành: Viết báo cáo về đặc điểm và biểu hiện của nền kinh tế tri thức",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 20–21, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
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
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 22–29, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b07",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Khu vực Mỹ La-tinh",
          "lessonNumber": 7,
          "title": "Kinh tế khu vực Mỹ La-tinh",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 30–34, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b08",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Khu vực Mỹ La-tinh",
          "lessonNumber": 8,
          "title": "Thực hành: Viết báo cáo về tình hình phát triển kinh tế – xã hội ở Cộng hoà Liên bang Bra-xin",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 35–36, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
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
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 37–43, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b10",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Liên minh châu Âu",
          "lessonNumber": 10,
          "title": "Thực hành: Viết báo cáo về sự phát triển công nghiệp của Cộng hoà Liên bang Đức",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 44–45, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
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
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 46–52, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b12",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Đông Nam Á",
          "lessonNumber": 12,
          "title": "Kinh tế khu vực Đông Nam Á",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 53–60, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b13",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Đông Nam Á",
          "lessonNumber": 13,
          "title": "Hiệp hội các quốc gia Đông Nam Á (ASEAN)",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 61–65, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b14",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Đông Nam Á",
          "lessonNumber": 14,
          "title": "Thực hành: Tìm hiểu hoạt động kinh tế đối ngoại của khu vực Đông Nam Á",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 66, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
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
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 67–73, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b16",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Tây Nam Á",
          "lessonNumber": 16,
          "title": "Kinh tế khu vực Tây Nam Á",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 74–78, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b17",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Tây Nam Á",
          "lessonNumber": 17,
          "title": "Thực hành: Viết báo cáo về vấn đề dầu khí của khu vực Tây Nam Á",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 79–80, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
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
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 81–87, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b19",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Hoa Kỳ",
          "lessonNumber": 19,
          "title": "Kinh tế Hoa Kỳ",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 88–96, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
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
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 97–104, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b21",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Liên bang Nga",
          "lessonNumber": 21,
          "title": "Kinh tế Liên bang Nga",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 105–112, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b22",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Liên bang Nga",
          "lessonNumber": 22,
          "title": "Thực hành: Tìm hiểu về công nghiệp khai thác dầu khí của Liên bang Nga",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 113, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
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
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 114–120, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b24",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Nhật Bản",
          "lessonNumber": 24,
          "title": "Kinh tế Nhật Bản",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 121–128, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b25",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Nhật Bản",
          "lessonNumber": 25,
          "title": "Thực hành: Viết báo cáo về hoạt động kinh tế đối ngoại của Nhật Bản",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 129–130, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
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
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 131–138, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b27",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Trung Quốc",
          "lessonNumber": 27,
          "title": "Kinh tế Trung Quốc",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 139–147, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b28",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Trung Quốc",
          "lessonNumber": 28,
          "title": "Thực hành: Viết báo cáo về sự thay đổi của kinh tế vùng duyên hải Trung Quốc",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 148–149, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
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
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 150–151, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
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
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 152–158, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
        },
        {
          "id": "geo11-b31",
          "grade": 11,
          "group": "Phần 2. Địa lí khu vực và quốc gia / Cộng hoà Nam Phi",
          "lessonNumber": 31,
          "title": "Kinh tế Cộng hoà Nam Phi",
          "source": "Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu đề mục lớn và các nhánh của bài ở SGK điện tử mã G1HHYD001h26, tr. 159–164, bằng văn bản và ảnh trang cùng trình đọc. Nội dung tóm lược được viết lại cho học sinh, vẫn chờ giáo viên duyệt với bản in của lớp.",
          "sourceUrl": "https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998"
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
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b02",
          "grade": 12,
          "group": "Phần 1. Địa lí tự nhiên",
          "lessonNumber": 2,
          "title": "Thiên nhiên nhiệt đới ẩm gió mùa",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b03",
          "grade": 12,
          "group": "Phần 1. Địa lí tự nhiên",
          "lessonNumber": 3,
          "title": "Sự phân hoá đa dạng của thiên nhiên",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b04",
          "grade": 12,
          "group": "Phần 1. Địa lí tự nhiên",
          "lessonNumber": 4,
          "title": "Thực hành: Viết báo cáo về sự phân hoá tự nhiên Việt Nam",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b05",
          "grade": 12,
          "group": "Phần 1. Địa lí tự nhiên",
          "lessonNumber": 5,
          "title": "Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b06",
          "grade": 12,
          "group": "Phần 1. Địa lí tự nhiên",
          "lessonNumber": 6,
          "title": "Thực hành: Tuyên truyền sử dụng hợp lí tài nguyên thiên nhiên hoặc bảo vệ môi trường ở địa phương",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã quan sát ảnh trang 33 của SGK điện tử 2026; ba mục I–III có trên trang dù menu và lớp văn bản chưa lập chỉ mục.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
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
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b08",
          "grade": 12,
          "group": "Phần 2. Địa lí dân cư",
          "lessonNumber": 8,
          "title": "Lao động và việc làm",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b09",
          "grade": 12,
          "group": "Phần 2. Địa lí dân cư",
          "lessonNumber": 9,
          "title": "Đô thị hoá",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b10",
          "grade": 12,
          "group": "Phần 2. Địa lí dân cư",
          "lessonNumber": 10,
          "title": "Thực hành: Viết báo cáo về một chủ đề dân cư ở Việt Nam",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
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
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b12",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 12,
          "title": "Vấn đề phát triển ngành nông nghiệp",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b13",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 13,
          "title": "Vấn đề phát triển ngành lâm nghiệp và thuỷ sản",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b14",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 14,
          "title": "Tổ chức lãnh thổ nông nghiệp",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b15",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 15,
          "title": "Thực hành: Tìm hiểu vai trò, tình hình phát triển và chuyển dịch cơ cấu ngành nông nghiệp, lâm nghiệp và thủy sản",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b16",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 16,
          "title": "Chuyển dịch cơ cấu ngành công nghiệp",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b17",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 17,
          "title": "Một số ngành công nghiệp",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b18",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 18,
          "title": "Một số hình thức tổ chức lãnh thổ công nghiệp",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu cả hai mục I–II và ảnh trang 83. Tên bài in trên trang là “Một số hình thức tổ chức lãnh thổ công nghiệp”, dài hơn tên rút gọn trong danh mục cũ.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b19",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 19,
          "title": "Thực hành: Vẽ biểu đồ, nhận xét và giải thích tình hình phát triển ngành công nghiệp",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b20",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 20,
          "title": "Vai trò, các nhân tố ảnh hưởng đến sự phát triển và phân bố các ngành dịch vụ",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b21",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 21,
          "title": "Giao thông vận tải và bưu chính viễn thông",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b22",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 22,
          "title": "Thương mại và du lịch",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b23",
          "grade": 12,
          "group": "Phần 3. Địa lí các ngành kinh tế",
          "lessonNumber": 23,
          "title": "Thực hành: Tìm hiểu sự phát triển một số ngành dịch vụ",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        }
      ]
    },
    {
      "id": "g12-grp-4",
      "order": 4,
      "title": "Phần 4. Địa lí các vùng kinh tế – xã hội",
      "isNeutralGroup": false,
      "isGeneralTopic": false,
      "lessons": [
        {
          "id": "geo12-b24",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế – xã hội",
          "lessonNumber": 24,
          "title": "Khai thác thế mạnh ở Trung du và miền núi phía Bắc",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b25",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế – xã hội",
          "lessonNumber": 25,
          "title": "Phát triển kinh tế – xã hội ở Đồng bằng sông Hồng",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b26",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế – xã hội",
          "lessonNumber": 26,
          "title": "Thực hành: Tìm hiểu vấn đề phát triển kinh tế biển ở Đồng bằng sông Hồng",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã quan sát ảnh trang 118 của SGK điện tử 2026. Ba mục I–III và ba ý tiềm năng–thực trạng–định hướng được xác nhận dù menu/lớp văn bản thiếu bài này.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b27",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế – xã hội",
          "lessonNumber": 27,
          "title": "Phát triển kinh tế – xã hội ở Bắc Trung Bộ",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b28",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế – xã hội",
          "lessonNumber": 28,
          "title": "Phát triển kinh tế – xã hội ở Duyên hải Nam Trung Bộ và Tây Nguyên (Nam Trung Bộ)",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b29",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế – xã hội",
          "lessonNumber": 29,
          "title": "Thực hành: Phân tích ý nghĩa của phát triển kinh tế – xã hội đối với quốc phòng, an ninh ở Duyên hải Nam Trung Bộ và Tây Nguyên (Nam Trung Bộ)",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b30",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế – xã hội",
          "lessonNumber": 30,
          "title": "Phát triển kinh tế – xã hội ở Đông Nam Bộ",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b31",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế – xã hội",
          "lessonNumber": 31,
          "title": "Sử dụng hợp lí tự nhiên để phát triển kinh tế ở Đồng bằng sông Cửu Long",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b32",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế – xã hội",
          "lessonNumber": 32,
          "title": "Thực hành: Viết báo cáo về biến đổi khí hậu ở Đồng bằng sông Cửu Long",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b33",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế – xã hội",
          "lessonNumber": 33,
          "title": "Phát triển kinh tế và đảm bảo quốc phòng an ninh ở Biển Đông và các đảo, quần đảo",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
        },
        {
          "id": "geo12-b34",
          "grade": 12,
          "group": "Phần 4. Địa lí các vùng kinh tế – xã hội",
          "lessonNumber": 34,
          "title": "Thực hành: Viết báo cáo tuyên truyền về bảo vệ chủ quyền biển, đảo của Việt Nam",
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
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
          "source": "Địa lí 12, bản đọc điện tử cập nhật 2026",
          "reviewStatus": "pending_review",
          "publicationStatus": "in_review",
          "contentStatus": "review",
          "contentType": "standard",
          "curriculumNote": "Đã đối chiếu các mục chính trong bài của SGK điện tử cập nhật 2026; phần giải thích được viết lại để học sinh tự học.",
          "sourceUrl": "https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859"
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
