import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_7_COMMON_TOPICS_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    lessonId: 'geo7-chude-51', grade: 7, kind: 'evidence', updatedAt: '2026-11-15',
    title: 'Theo hành trình, phân biệt người và đoàn',
    lead: 'Đọc bốn mốc cùng các đại dương để xác định ai bắt đầu, ai tiếp tục và kết quả của cả chuyến đi.',
    sectionIds: ['geo7-chude-51-sgk-2'],
    syntheticLabel: 'Bảng chọn lọc mốc lịch sử đã đối chiếu SGK, hồ sơ UNESCO ICDH và bài lịch sử Origins; các năm không phải dữ liệu giả định. Lược bớt nhiều chặng và thay đổi nhân sự, không phải nhật kí đầy đủ hay bản đồ theo tỉ lệ. Mũi tên chỉ thứ tự khái quát; không dùng để đo quãng đường, thời gian từng chặng hoặc suy mọi người đi hết cùng một tuyến.',
    exercise: {
      evidence: ['Chuỗi đại dương khái quát: Đại Tây Dương → Thái Bình Dương → Ấn Độ Dương → Đại Tây Dương.', 'Điểm trở về năm 1522 là Tây Ban Nha; người khởi đầu chuyến đi có thể không phải người hoàn tất.'],
      table: {
        title: 'Các mốc chọn lọc của đoàn thám hiểm 1519–1522',
        columns: ['Năm', 'Chặng hoặc sự kiện', 'Người/đoàn cần phân biệt'],
        rows: [
          ['1519', 'Rời Tây Ban Nha, vượt Đại Tây Dương', 'Đoàn do Ma-gien-lăng chỉ huy'],
          ['1520', 'Qua eo Ma-gien-lăng vào Thái Bình Dương', 'Đoàn tiếp tục về phía tây'],
          ['1521', 'Ma-gien-lăng thiệt mạng tại Phi-líp-pin', 'Hành trình của ông dừng lại'],
          ['1522', 'Victoria trở về Tây Ban Nha', 'Ê-ca-nô cùng những người tiếp tục hoàn thành vòng quanh thế giới'],
        ],
      },
      question: 'Kết luận nào phù hợp cả thứ tự mốc và người tham gia?',
      options: [
        'Đoàn khởi đầu dưới Ma-gien-lăng; Victoria và Ê-ca-nô hoàn tất năm 1522 sau khi ông đã mất.',
        'Ma-gien-lăng tự đi hết vòng quanh thế giới vì tên ông được dùng cho cả chuyến đi.',
        'Đoàn chỉ vượt Đại Tây Dương, không đi qua Thái Bình Dương hoặc Ấn Độ Dương.',
        'Chuyến 1519–1522 chính là chuyến Cô-lôm-bô tới Ca-ri-bê năm 1492.',
      ],
      answer: 0,
      explanation: 'Mốc 1521 ghi Ma-gien-lăng mất, trước khi Victoria do Ê-ca-nô chỉ huy trở về năm 1522. Thành tựu thuộc hành trình của đoàn và những người tiếp tục, không có nghĩa cá nhân Ma-gien-lăng sống để đi hết vòng. Chuỗi đại dương gồm cả Thái Bình Dương và Ấn Độ Dương. Chuyến Cô-lôm-bô năm 1492 là hành trình khác; châu Mỹ đã có cư dân từ trước. Bảng chỉ ghi năm và một số mốc, chưa cho ngày hoặc độ dài từng chặng để tính thời gian, tốc độ hay quãng đường chính xác.',
    },
  },
  {
    lessonId: 'geo7-chude-do-thi', grade: 7, kind: 'evidence', updatedAt: '2026-11-15',
    title: 'Từ vị trí đến hoạt động của đô thị',
    lead: 'So sánh điều kiện và hoạt động trong ba mô hình, rồi lập chuỗi giải thích có bằng chứng cho một đô thị đã học.',
    sectionIds: ['geo7-chude-do-thi-sgk-1', 'geo7-chude-do-thi-sgk-2'],
    syntheticLabel: 'A/B/C là mô hình giả định giản lược từ các kiểu điều kiện trong bài, không phải địa điểm, số liệu khảo cổ hoặc một bảng so sánh cùng năm. A/B gợi bối cảnh cổ đại, C gợi bối cảnh châu Âu trung đại; không suy chúng cùng xuất hiện, cùng quy mô hay có một nguyên nhân duy nhất. Muốn kết luận về một đô thị thật cần tư liệu của đúng nơi và thời kì.',
    exercise: {
      table: {
        title: 'Ba mô hình giả định · đọc vị trí cùng hoạt động',
        columns: ['Mô hình và bối cảnh', 'Điều kiện địa lí', 'Hoạt động đã cho'],
        rows: [
          ['A · đô thị cổ ven sông', 'Đồng bằng phù sa, có nước cho canh tác', 'Nông nghiệp, sản phẩm dư, thủ công và quản lí kho'],
          ['B · đô thị cổ gắn cảng', 'Vũng vịnh thuận cảng, đường biển nối nhiều vùng', 'Thủ công, trao đổi và vận chuyển hàng bằng tàu'],
          ['C · đô thị châu Âu trung đại', 'Bến sông gần giao điểm đường đi', 'Thợ thủ công, thương nhân và hội chợ tập trung'],
        ],
      },
      question: 'Cách giải thích nào đọc đủ vị trí, hoạt động và giới hạn của bảng?',
      options: [
        'Chỉ cần có sông hay vũng vịnh thì chắc chắn thành đô thị, không cần sản xuất hoặc tổ chức xã hội.',
        'A, B, C nhất thiết cùng niên đại vì chúng xuất hiện trong cùng một bảng.',
        'A thuận nông nghiệp, B thuận hàng hải, C thuận kết nối trao đổi; còn cần sản xuất, con người và tổ chức.',
        'Bảng đã xác định dân số, mức giàu và nguyên nhân suy tàn của ba thành phố thật.',
      ],
      answer: 2,
      explanation: 'A kết hợp đất/nước với nông nghiệp, sản phẩm dư và quản lí; B nối cảng/đường biển với thủ công, vận chuyển và trao đổi; C gắn bến/giao điểm đường với người làm nghề, thương nhân và hội chợ. Vị trí tạo thuận lợi, hoạt động sản xuất, phân công và tổ chức xã hội giúp biến thuận lợi thành chức năng đô thị. Các mô hình không phải ba thành phố thật hoặc cùng năm; bảng không cho dân số, mức giàu, chế độ chính trị hay nguyên nhân suy tàn. Với ví dụ thật, cần thêm bằng chứng đúng địa điểm và thời kì.',
      notebook: {
        title: 'Phiếu so sánh đô thị và bằng chứng',
        fields: [
          { label: 'Đô thị và thời kì', hint: 'Chọn một ví dụ trong bài, ghi tên và giai đoạn. Tách đô thị cổ/trung đại với thành phố ngày nay.' },
          { label: 'Dữ kiện và nguồn', hint: 'Ghi vị trí cùng một hoạt động hoặc dấu tích có nguồn; thêm tên tư liệu, đơn vị công bố và thời điểm nếu có.' },
          { label: 'Chuỗi giải thích', hint: 'Điều kiện địa lí → sản xuất/trao đổi và tổ chức → vai trò của đô thị đối với văn minh hoặc mạng thương mại.' },
          { label: 'Điều cần đối chiếu thêm', hint: 'Nêu giới hạn của nguồn hoặc một nhân tố khác. Khi liên hệ hiện nay, tìm bằng chứng hiện nay riêng.' },
        ],
      },
    },
  },
];
