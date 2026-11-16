import type { VisualExercise, VisualLessonSpec } from '../types/visualLearning';

export const GRADE_10_MAP_METHODS_EXERCISE: VisualExercise = {
  "table": {
    "title": "Năm cách biểu hiện và một phép tính theo chú giải",
    "columns": [
      "Thông tin mô phỏng",
      "Cách biểu hiện phù hợp",
      "Điều đọc được"
    ],
    "rows": [
      [
        "Vị trí sân bay",
        "Kí hiệu",
        "Vị trí, loại theo hình và màu"
      ],
      [
        "Hướng chuyển hàng",
        "Đường chuyển động",
        "Hướng theo đầu mũi tên"
      ],
      [
        "Tổng học sinh từng vùng",
        "Bản đồ – biểu đồ",
        "Giá trị tổng theo lãnh thổ"
      ],
      [
        "21 chấm; mỗi chấm 500 người",
        "Chấm điểm",
        "Số lượng theo quy ước 21 × 500"
      ],
      [
        "Vùng có rừng",
        "Khoanh vùng",
        "Phạm vi phân bố, chưa cho số cây"
      ]
    ]
  },
  "question": "Kết luận nào đúng theo bảng mô phỏng?",
  "options": [
    "21 chấm nhất thiết là đúng 21 nơi cư trú có tọa độ xác định.",
    "Mũi tên dài nhất luôn là luồng hàng có số lượng lớn nhất.",
    "21 chấm biểu hiện 10 500 người theo quy ước; vùng rừng chưa cho biết chính xác số cây.",
    "Màu vùng rừng tự cho biết tổng sản lượng gỗ."
  ],
  "answer": 2,
  "explanation": "Số người theo chú giải = 21 × 500 = 10 500. Một chấm là số lượng quy ước, không nhất thiết tọa độ một hộ. Khoanh vùng cho biết phạm vi có rừng; cần dữ liệu và chú giải khác để tính số cây hoặc sản lượng. Chiều dài mũi tên chưa có quy ước số lượng nên không dùng để xếp lượng hàng."
};

export const GRADE_10_MAP_METHODS_LIMIT = "Lược đồ và dữ kiện giả định, không gắn lãnh thổ thực. Bảng luyện bên dưới dùng quy ước riêng 1 chấm = 500 người, độc lập với lược đồ đang xem (1 chấm = 100 người) và hình 2.4 SGK năm 2020 (1 chấm = 500 000 người). Đổi phương pháp trên lược đồ không đổi bảng luyện này.";

export const GRADE_10_REVIEWED_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    "lessonId": "geo10-b01",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Từ nhiệm vụ nghề đến kiến thức cần học",
    "lead": "Đọc ba nhiệm vụ mô phỏng và giải thích kiến thức địa lí hỗ trợ công việc nào.",
    "sectionIds": [
      "geo10-b01-sgk-1",
      "geo10-b01-sgk-2"
    ],
    "syntheticLabel": "Các nhiệm vụ dưới đây là ví dụ học tập do GEOEASY đặt, không là thông tin tuyển dụng hoặc cam kết nghề nghiệp.",
    "exercise": {
      "table": {
        "title": "Ba nhiệm vụ giả định",
        "columns": [
          "Nhiệm vụ",
          "Thông tin cần phối hợp"
        ],
        "rows": [
          [
            "Lập tuyến giao hàng",
            "Vị trí kho, nơi nhận, mạng lưới đường"
          ],
          [
            "Thuyết minh tuyến tham quan",
            "Cảnh quan, lịch sử địa phương, điều kiện thời tiết"
          ],
          [
            "Chọn cây phù hợp vùng đất",
            "Đất, nhiệt, nước và yêu cầu của cây"
          ]
        ]
      },
      "question": "Nhận xét nào đúng về kiến thức địa lí trong ba nhiệm vụ?",
      "options": [
        "Chỉ nhiệm vụ có bản đồ mới sử dụng kiến thức địa lí.",
        "Địa lí hỗ trợ cả ba nhiệm vụ bằng phân tích lãnh thổ và mối liên hệ, nhưng mỗi nghề vẫn cần chuyên môn khác.",
        "Chỉ học tên địa danh là đủ làm cả ba công việc.",
        "Nhiệm vụ trồng cây chỉ cần giá bán, không cần đất hoặc nước."
      ],
      "answer": 1,
      "explanation": "Cả ba nhiệm vụ đều phối hợp điều kiện tự nhiên hoặc hoạt động con người theo không gian. Lập tuyến dùng vị trí và đường; tham quan dùng cảnh quan cùng lịch sử, thời tiết; chọn cây dùng đất, nhiệt và nước. Địa lí là nền tảng hỗ trợ, không thay toàn bộ đào tạo nghề."
    }
  },
  {
    "lessonId": "geo10-b03",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Đường ngắn hơn có chắc đi nhanh hơn?",
    "lead": "Tính cự li và thời gian từ dữ kiện mô phỏng, rồi phân biệt phép tính với đánh giá điều kiện thực tế.",
    "sectionIds": [
      "geo10-b03-sgk-1",
      "geo10-b03-sgk-2"
    ],
    "syntheticLabel": "Dữ liệu giả định: bản đồ 1:50 000, độ dài đã đo dọc tuyến trên bản gốc. Cả hai tuyến cho phương tiện đi qua, tốc độ không đổi và không dừng; không đo cm trực tiếp trên màn hình. Không có dữ kiện đánh giá đầy đủ an toàn.",
    "exercise": {
      "table": {
        "title": "Hai tuyến mô phỏng cùng điểm đầu và cuối",
        "columns": [
          "Tuyến",
          "Độ dài trên bản đồ gốc (cm)",
          "Tốc độ giả định (km/h)"
        ],
        "rows": [
          [
            "A",
            "12",
            "20"
          ],
          [
            "B",
            "16",
            "40"
          ]
        ]
      },
      "question": "Kết luận nào đúng với giả thiết?",
      "options": [
        "A dài 6 km và mất 18 phút; B dài 8 km và mất 12 phút. B nhanh hơn trong mô hình, chưa đủ kết luận an toàn hơn.",
        "A dài 12 km nên chắc chắn đi nhanh hơn.",
        "B dài hơn nên nhất thiết mất nhiều thời gian hơn A.",
        "B mất 12 phút nên bảng chứng minh B an toàn trong mọi thời tiết."
      ],
      "answer": 0,
      "explanation": "1 cm bản gốc ứng 50 000 cm = 0,5 km. A: 12 × 0,5 = 6 km; 6/20 giờ = 18 phút. B: 16 × 0,5 = 8 km; 8/40 giờ = 12 phút. Phép tính chỉ đúng dưới giả thiết đã cho; thiếu dữ liệu an toàn. GPS cung cấp vị trí, không tự chứng minh đường được phép đi hoặc dự đoán đủ mọi điều kiện.",
      "notebook": {
        "title": "Phiếu đọc bản đồ và kiểm chứng tuyến",
        "fields": [
          {
            "label": "Câu hỏi và bản đồ",
            "hint": "Nêu mục đích, tên/nguồn/năm bản đồ, tỉ lệ, phương hướng và chú giải cần đọc."
          },
          {
            "label": "Cự li và thời gian",
            "hint": "Tính từ độ dài đã cho, đổi cùng đơn vị; ghi rõ tốc độ, thời gian dừng và quyền đi qua giả định."
          },
          {
            "label": "GPS và dữ liệu bản đồ",
            "hint": "Tách thông tin vị trí nhận từ thiết bị với đường/địa điểm từ bản đồ; ghi sai số hoặc dữ liệu còn thiếu."
          },
          {
            "label": "Kết luận có giới hạn",
            "hint": "So tuyến theo tiêu chí đã đủ dữ kiện; chỉ ra điều kiện cần kiểm tra thêm trước khi áp dụng thực tế."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo10-b04",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Nhìn quá trình để phân biệt nhóm đá",
    "lead": "Ba mẫu giả định có thông tin nguồn gốc; chọn căn cứ phân loại thay vì đoán qua màu.",
    "sectionIds": [
      "geo10-b04-sgk-1",
      "geo10-b04-sgk-2",
      "geo10-b04-sgk-3"
    ],
    "syntheticLabel": "Các mẫu A/B/C là tình huống quá trình giản lược do GEOEASY đặt, không phải kết quả xét nghiệm mẫu đá thực. Bảng không mô tả toàn bộ biến đổi địa chất hoặc mô phỏng độ dày các lớp Trái Đất.",
    "exercise": {
      "table": {
        "title": "Thông tin nguồn gốc ba mẫu mô phỏng",
        "columns": [
          "Mẫu",
          "Quá trình được cho"
        ],
        "rows": [
          [
            "A",
            "Vật chất nóng chảy nguội và đông rắn"
          ],
          [
            "B",
            "Hạt cát tích tụ, bị nén và gắn kết"
          ],
          [
            "C",
            "Đá có trước biến đổi do nhiệt và áp suất, không nóng chảy"
          ]
        ]
      },
      "question": "Cách phân loại nào phù hợp với quá trình trong bảng?",
      "options": [
        "A là biến chất; B là macma; C là trầm tích.",
        "C là macma vì mọi tác động nhiệt đều làm đá nóng chảy.",
        "B là khoáng vật riêng biệt vì được tạo từ nhiều hạt cát.",
        "A là macma; B là trầm tích; C là biến chất."
      ],
      "answer": 3,
      "explanation": "A có nóng chảy rồi nguội, ứng với macma. B là tích tụ và gắn kết hạt, ứng với trầm tích. C biến đổi đá có trước ở trạng thái rắn, ứng với biến chất; nếu nóng chảy hoàn toàn rồi đông rắn sẽ là quá trình khác. Đá là tập hợp vật chất khoáng, khác một khoáng vật; ba nhóm không phải ba lớp vỏ, manti và nhân."
    }
  },
  {
    "lessonId": "geo10-b05",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Cùng thời điểm, hai ngày lịch",
    "lead": "Tính theo độ lệch giờ đã cho và kiểm tra cả giờ lẫn ngày.",
    "sectionIds": [
      "geo10-b05-sgk-1"
    ],
    "syntheticLabel": "Tình huống giả định: UTC là 23:30 ngày 30/6, hai nơi dùng cố định UTC+7 và UTC−4 trong bài. Không gán các độ lệch này cho quốc gia cụ thể hoặc quy tắc giờ mùa hè. Bảng không mô tả việc một người di chuyển qua đường chuyển ngày.",
    "exercise": {
      "table": {
        "title": "Một thời điểm chung · giả định",
        "columns": [
          "Mốc/nơi",
          "Độ lệch với UTC",
          "Thông tin giờ"
        ],
        "rows": [
          [
            "Mốc UTC",
            "0 giờ",
            "23:30 ngày 30/6"
          ],
          [
            "Nơi A",
            "+7 giờ",
            "Em tự tính"
          ],
          [
            "Nơi B",
            "−4 giờ",
            "Em tự tính"
          ]
        ]
      },
      "question": "Giờ nào ở A và B cùng ứng với thời điểm đã cho?",
      "options": [
        "A: 06:30 ngày 30/6; B: 19:30 ngày 30/6.",
        "A: 06:30 ngày 1/7; B: 19:30 ngày 30/6.",
        "A: 16:30 ngày 30/6; B: 03:30 ngày 1/7.",
        "A và B đều 23:30 ngày 30/6 vì quan sát cùng thời điểm."
      ],
      "answer": 1,
      "explanation": "A: 23:30 + 7 giờ = 30:30, đổi thành 06:30 ngày 1/7. B: 23:30 − 4 giờ = 19:30 ngày 30/6. Chênh hai đồng hồ là 11 giờ theo độ lệch đã cho nhưng cùng một thời điểm; không yêu cầu hai nơi có cùng ngày lịch. Đây là phép đổi giờ theo độ lệch, khác quy tắc cộng/trừ ngày khi thật sự đi qua đường chuyển ngày."
    }
  },
  {
    "lessonId": "geo10-b06",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Vỏ và thạch quyển có cùng độ dày?",
    "lead": "Đọc ranh giới vật liệu cùng tính chất cơ học trước khi gọi tên lớp.",
    "sectionIds": [
      "geo10-b06-sgk-1",
      "geo10-b06-sgk-2"
    ],
    "syntheticLabel": "Mặt cắt và độ sâu giả định, đơn vị km tính từ bề mặt. Các mốc 10/80/150 km chỉ để luyện phân biệt lớp, không phải độ dày chuẩn của mọi nơi hoặc số đo một vị trí thực. Không đo trên mô hình 3D; độ dày khoảng 100 km trong SGK là khái quát khác bộ số giả định này.",
    "exercise": {
      "table": {
        "title": "Ba đoạn mặt cắt giả định · km",
        "columns": [
          "Đoạn",
          "Độ sâu (km)",
          "Vật liệu và tính chất"
        ],
        "rows": [
          [
            "A",
            "0–10",
            "Vỏ Trái Đất, rắn cứng"
          ],
          [
            "B",
            "10–80",
            "Phần manti trên, rắn cứng"
          ],
          [
            "C",
            "80–150",
            "Manti yếu hơn, biến dạng dẻo trong thời gian dài"
          ]
        ]
      },
      "question": "Cách gọi và đọc độ dày nào phù hợp với mô hình?",
      "options": [
        "Thạch quyển chỉ là A, dày 10 km.",
        "Toàn bộ A+B+C là vỏ Trái Đất.",
        "A+B là thạch quyển dày 80 km; vỏ chỉ là A dày 10 km, C không phải biển magma lỏng hoàn toàn.",
        "B và C là nhân Trái Đất vì nằm dưới vỏ."
      ],
      "answer": 2,
      "explanation": "Thạch quyển được nhận theo tính rắn cứng: A là vỏ, B là phần manti trên cứng, nên A+B kéo từ0 tới80km, dày80km. Vỏ chỉ từ0 tới10km. C là phần manti có khả năng biến dạng dẻo theo thời gian, không vì thế đồng nghĩa hoàn toàn nóng chảy. Không đem độ dày giả định80km áp cho mọi nơi; cần đọc riêng vật liệu và tính chất cơ học."
    }
  },
  {
    "lessonId": "geo10-b07",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Theo dấu vật liệu từ sườn dốc đến bãi bồi",
    "lead": "Dựa vào dấu hiệu tại chỗ, bị lấy đi, đang chuyển động hay đã tích tụ để nhận quá trình.",
    "sectionIds": [
      "geo10-b07-sgk-1",
      "geo10-b07-sgk-2"
    ],
    "syntheticLabel": "Bốn ghi chép giả định trong một lưu vực, giản lược để nhận quá trình nổi bật. Bóc mòn và vận chuyển có thể cùng xảy ra; bảng không xác định tốc độ biến đổi, khối lượng phù sa, lịch sử toàn bộ lưu vực hoặc nguyên nhân duy nhất.",
    "exercise": {
      "table": {
        "title": "Bốn ghi chép giả định",
        "columns": [
          "Ghi chép",
          "Dấu hiệu"
        ],
        "rows": [
          [
            "A",
            "Đá nứt vỡ thành mảnh, vật liệu còn tại chỗ"
          ],
          [
            "B",
            "Nước lấy vật liệu khỏi bề mặt sườn dốc"
          ],
          [
            "C",
            "Vật liệu theo dòng nước xuống hạ lưu"
          ],
          [
            "D",
            "Cát được tích tụ thành bãi khi sức mang của dòng nước giảm"
          ]
        ]
      },
      "question": "Thứ tự quá trình nổi bật A–B–C–D là gì?",
      "options": [
        "Phong hoá – bóc mòn – vận chuyển – bồi tụ.",
        "Bồi tụ – phong hoá – uốn nếp – đứt gãy.",
        "Cả bốn đều là nội lực nâng địa hình.",
        "Mọi quá trình chỉ là phong hoá vì đều liên quan vật liệu đá."
      ],
      "answer": 0,
      "explanation": "A biến đổi tại chỗ là phong hoá; B lấy vật liệu khỏi chỗ cũ là bóc mòn; C đưa đi là vận chuyển; D tích luỹ là bồi tụ. Đây là cách tách dấu hiệu để học, không buộc các quá trình hoàn toàn rời nhau trong tự nhiên. Bãi bồi chủ yếu biểu hiện bồi tụ ngoại lực, còn hình dạng cả lưu vực có thể chịu đồng thời vận động kiến tạo và nhiều tác nhân khác.",
      "notebook": {
        "title": "Phiếu giải thích một dạng địa hình",
        "fields": [
          {
            "label": "Dạng địa hình và nguồn",
            "hint": "Chọn bãi bồi, châu thổ hoặc một dạng em có tư liệu; ghi địa điểm, thời điểm và nguồn."
          },
          {
            "label": "Dấu hiệu của quá trình",
            "hint": "Tách dấu hiệu đá biến đổi tại chỗ, vật liệu bị lấy đi, vận chuyển và tích tụ; nêu quá trình nổi bật."
          },
          {
            "label": "Liên hệ nội lực và ngoại lực",
            "hint": "Giải thích nguồn vật liệu, đường vận chuyển và nơi tích tụ; ghi điều có thể chịu nâng/hạ kiến tạo."
          },
          {
            "label": "Kết luận và dữ liệu cần thêm",
            "hint": "Nêu bằng chứng cho kết luận; không suy tốc độ hoặc lịch sử toàn bộ chỉ từ một ảnh. Chép phần muốn lưu vào vở."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo10-b09",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Lên cao bao nhiêu, mô hình giảm nhiệt bao nhiêu?",
    "lead": "Dùng chênh cao và mức giảm đã cho; ghép giải thích nhiệt độ với điều kiện mưa ở sườn đón gió.",
    "sectionIds": [
      "geo10-b09-sgk-2",
      "geo10-b09-sgk-4"
    ],
    "syntheticLabel": "Hai điểm A/B cùng sườn trong mô hình giả định; tầng đối lưu giảm đều 0,6°C/100 m. Nhiệt độ A là dữ kiện đặt, không phải quan trắc/trạm thực. Mức giảm chỉ dùng cho bài tính; không tự dự báo thời tiết hoặc áp cho mọi khối khí.",
    "exercise": {
      "table": {
        "title": "Hai điểm trên sườn núi giả định",
        "columns": [
          "Điểm",
          "Độ cao (m)",
          "Nhiệt độ (°C)"
        ],
        "rows": [
          [
            "A",
            "500",
            "28"
          ],
          [
            "B",
            "1500",
            "Cần tính"
          ]
        ]
      },
      "evidence": [
        "Theo giả thiết bài, chênh cao B−A=1000 m; dùng 0,6°C cho mỗi 100 m.",
        "Nếu sườn đón luồng gió mang ẩm, không khí bị nâng có thể lạnh đi, ngưng tụ và gây mưa; không tự suy mưa từ riêng độ cao."
      ],
      "question": "Kết quả và giải thích nào giữ đúng điều kiện của bài?",
      "options": [
        "B=27,4°C vì luôn chỉ giảm 0,6°C cho mọi chênh cao.",
        "B=22°C theo mô hình; không khí ẩm đi lên có thể ngưng tụ, mưa còn phụ thuộc nguồn ẩm và hoàn lưu.",
        "B=34°C vì lên cao luôn nóng hơn; sườn nào cũng mưa như nhau.",
        "B=22°C chứng minh mọi ngày tại mọi núi ở 1500 m đều 22°C."
      ],
      "answer": 1,
      "explanation": "Chênh cao 1500−500=1000 m=10 đoạn 100 m, mức giảm 10 × 0,6=6°C; nên B=28−6=22°C trong mô hình. Đây là mức giảm đã giả định, không phải số quan trắc. Luồng khí đủ ẩm bị nâng và lạnh đi tạo điều kiện ngưng tụ; mưa thực còn phụ thuộc nguồn ẩm, hoàn lưu, địa hình và phát triển hạt mây."
    }
  },
  {
    "lessonId": "geo10-b10",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Tách nhiệt độ, biên độ và tổng mưa",
    "lead": "Đọc đủ 12 tháng của trạm K giả định, so hai đại lượng khác đơn vị và định nghĩa mùa mưa đã cho.",
    "sectionIds": [
      "geo10-b10-sgk-2"
    ],
    "syntheticLabel": "Trạm K giả định tại 20°B, dữ liệu tự đặt theo 12 tháng để luyện tính; không phải Hà Nội, U-pha, Va-len-ti-a hoặc số liệu SGK hình 10.2. Bài này quy ước mùa mưa gồm các tháng từ 100 mm trở lên; quy ước ấy không tự áp cho mọi nghiên cứu khí hậu.",
    "exercise": {
      "table": {
        "title": "Trạm K giả định:12 tháng,°C vàmm",
        "columns": [
          "Tháng",
          "Nhiệt độ trung bình (°C)",
          "Lượng mưa (mm)"
        ],
        "rows": [
          [
            "1",
            "16",
            "20"
          ],
          [
            "2",
            "17",
            "30"
          ],
          [
            "3",
            "20",
            "50"
          ],
          [
            "4",
            "23",
            "80"
          ],
          [
            "5",
            "26",
            "150"
          ],
          [
            "6",
            "28",
            "220"
          ],
          [
            "7",
            "29",
            "280"
          ],
          [
            "8",
            "28",
            "260"
          ],
          [
            "9",
            "26",
            "180"
          ],
          [
            "10",
            "23",
            "90"
          ],
          [
            "11",
            "20",
            "40"
          ],
          [
            "12",
            "17",
            "20"
          ]
        ]
      },
      "question": "Nhận xét nào đúng với dữ kiện và tiêu chí đã cho?",
      "options": [
        "Biên độ 13°C, tổng mưa 1420 mm, mùa mưa tháng 5–9 theo ngưỡng 100 mm; không gán bảng K cho trạm thật.",
        "Nhiệt độ trung bình năm là 13°C vì bằng 29−16.",
        "Tổng mưa là 1420°C, còn biên độ nhiệt là 13 mm.",
        "K có tháng 7 nóng nhất nên mọi trạm bán cầu Nam cũng nóng nhất tháng 7."
      ],
      "answer": 0,
      "explanation": "Nhiệt độ cao nhất 29°C (tháng 7), thấp nhất 16°C (tháng 1), biên độ 29−16=13°C. Tổng 12 lượng mưa=1420 mm; chỉ tháng 5–9 đạt từ 100 mm trở lên. Đơn vị biên độ là °C, tổng mưa là mm; trạm K ở 20°B được giả định, không đại diện số liệu một trạm thực hoặc pha mùa ở bán cầu Nam.",
      "notebook": {
        "title": "Phiếu phân tích một biểu đồ khí hậu",
        "fields": [
          {
            "label": "Tên trạm, vị trí và nguồn",
            "hint": "Ghi trạm/bán cầu, kỳ thống kê nếu có; với hình 10.2 ghi SGK và việc hình không nêu kỳ thống kê, với K ghi giả định."
          },
          {
            "label": "Phân tích nhiệt độ",
            "hint": "Đọc riêng trục °C, tháng cao/thấp nhất, hiệu biên độ; ghi xấp xỉ nếu đọc từ đường biểu diễn."
          },
          {
            "label": "Phân tích lượng mưa",
            "hint": "Đọc riêng trục mm, tổng 12 tháng, mùa tập trung/ít mưa; ghi rõ tiêu chí nếu dùng ngưỡng."
          },
          {
            "label": "So sánh và giới hạn",
            "hint": "Kết hợp nhiệt–mưa–vị trí; không kết luận từ một tháng hoặc tự gán dữ liệu K cho Hà Nội/U-pha/Va-len-ti-a."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo10-b11",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Nguồn cấp khác nhau, chưa chốt một nguyên nhân",
    "lead": "Đọc một phép so sánh lưu vực có điều kiện và phân biệt dấu hiệu với kết luận.",
    "sectionIds": [
      "geo10-b11-sgk-2"
    ],
    "syntheticLabel": "Hai lưu vực A/B và mọi trị số đều giả định, cùng diện tích, cùng khoảng mưa 6 giờ và cùng cách tính tỷ lệ dòng chảy. Mô tả chỉ chọn vài yếu tố, không phải thực nghiệm khống chế đủ mọi biến hoặc chứng minh rừng ngăn được mọi lũ.",
    "exercise": {
      "table": {
        "title": "Hai lưu vực giả định sau cùng đợt mưa",
        "columns": [
          "Lưu vực",
          "Mưa trong 6 giờ (mm)",
          "Lượng mưa thành dòng chảy nhanh (%)",
          "Điều kiện mô tả"
        ],
        "rows": [
          [
            "A",
            "60",
            "30",
            "Đất thấm khá, lớp phủ còn nhiều"
          ],
          [
            "B",
            "60",
            "60",
            "Đất ít thấm, lớp phủ thưa"
          ]
        ]
      },
      "question": "Cách đọc nào đúng phép tính và giữ giới hạn bằng chứng?",
      "options": [
        "Mưa bằng nhau nên dòng chảy nhanh phải bằng nhau bất kể mặt lưu vực.",
        "B có dòng chảy nhanh 36 mm, A 18 mm; riêng bảng đủ chứng minh một nguyên nhân duy nhất là cây rừng.",
        "A có 18 mm, B 36 mm dòng chảy nhanh tương đương; khác biệt phù hợp vai trò bề mặt nhưng cần thêm dữ liệu để tách nguyên nhân.",
        "B có 36 m³/s vì lấy 60 × 60%, không cần diện tích hoặc thời gian."
      ],
      "answer": 2,
      "explanation": "Lớp dòng chảy nhanh tương đương: A=60 × 30%=18 mm; B=60 × 60%=36 mm. B gấp 2 A về lớp nước này. Các trị số mm không tự là lưu lượng m³/s; muốn tính thể tích/lưu lượng cần diện tích/thời gian và phân bố dòng chảy. Bảng đồng thời khác độ thấm/lớp phủ, không tách riêng nguyên nhân hay chứng minh chống mọi lũ; nguồn cấp, địa hình, hồ/mạng sông, vận hành cũng cần xem."
    }
  },
  {
    "lessonId": "geo10-b12",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "35‰ khác 35%; biên độ triều khác mực nước lớn",
    "lead": "Đọc hai loại phép đo độc lập để phân biệt nồng độ muối và độ chênh mực nước.",
    "sectionIds": [
      "geo10-b12-sgk-1",
      "geo10-b12-sgk-2"
    ],
    "syntheticLabel": "Một mẫu nước và hai lần quan sát triều A/B là dữ kiện giả định độc lập, không phải một trạm/ngày thực. Muối tính theo khối lượng, mực nước so cùng mốc 0 trong mô hình; không dùng để chọn giờ tàu hoặc cảnh báo ngập.",
    "exercise": {
      "table": {
        "title": "Các dữ kiện giả định khác đại lượng",
        "columns": [
          "Đối tượng",
          "Dữ kiện"
        ],
        "rows": [
          [
            "Mẫu nước M",
            "1 kg nước biển,35 g muối hoà tan"
          ],
          [
            "Triều A",
            "Mực cao 2,4 m; mực thấp 0,4 m, cùng mốc"
          ],
          [
            "Triều B",
            "Mực cao 1,8 m; mực thấp 0,8 m, cùng mốc"
          ]
        ]
      },
      "question": "Kết quả nào phân biệt đúng các đại lượng?",
      "options": [
        "M có 35% muối; biên độ triều A là 2,4 m.",
        "M có 35‰ muối; biên độ triều A=2,0 m, B=1,0 m; dữ kiện riêng chưa xác định pha Mặt Trăng hay giờ triều thực.",
        "M có 3,5‰ muối; triều B lớn gấp 2 A.",
        "Chỉ so mực cao 2,4/1,8 là đủ xác định biên độ và chứng minh A đang trăng tròn."
      ],
      "answer": 1,
      "explanation": "1 kg=1000 g nên 35/1000=0,035=3,5%=35‰ theo khối lượng. Biên độ triều là mức cao−thấp: A=2,4−0,4=2,0 m; B=1,8−0,8=1,0 m. Cần cùng mốc và phạm vi quan sát để so sánh. Sơ đồ triều cường–kém gợi quan hệ với vị trí thiên thể, nhưng hai hiệu giả định không tự chứng minh pha Mặt Trăng, ngày/giờ triều hoặc độ an toàn tàu."
    }
  },
  {
    "lessonId": "geo10-b14",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Cùng độ dốc, khác che phủ: đọc đúng phạm vi",
    "lead": "So sánh hai ô giả định và nêu điều có thể kết luận về bảo vệ đất.",
    "sectionIds": [
      "geo10-b14-sgk-1",
      "geo10-b14-sgk-2"
    ],
    "syntheticLabel": "Hai ô A/B giả định có cùng diện tích, độ dốc, loại đất và cùng trận mưa; chỉ khác che phủ. Mất đất đo bằng kg/ô sau trận mưa. Không phải quan trắc địa phương hoặc thước đo đầy đủ độ phì.",
    "exercise": {
      "table": {
        "title": "Hai ô trong một trận mưa giả định",
        "columns": [
          "Ô mô hình",
          "Che phủ thực vật (%)",
          "Đất mất (kg/ô)"
        ],
        "rows": [
          [
            "A",
            "75",
            "4"
          ],
          [
            "B",
            "25",
            "12"
          ]
        ]
      },
      "question": "Nhận xét nào đúng và không mở rộng quá dữ liệu?",
      "options": [
        "B mất gấp 3 lần đất A trong trận mưa mô hình; che phủ phù hợp góp phần hạn chế xói mòn, chưa đủ để kết luận toàn bộ độ phì.",
        "A có che phủ 75% nên không thể mất đất hoặc thiếu dinh dưỡng.",
        "B mất 12 kg nên có độ phì chính xác là 12%.",
        "Hai ô đủ chứng minh một loại cây sẽ ngăn mọi thiên tai ở mọi sườn dốc."
      ],
      "answer": 0,
      "explanation": "12 ÷ 4 = 3 lần. Điều kiện so sánh được giữ giống nhau giúp đọc ảnh hưởng của che phủ trong mô hình. Tán/lớp phủ có thể giảm tác động mưa, rễ và mặt đất có thực vật góp phần hạn chế vật liệu bị cuốn. Tuy nhiên A vẫn mất 4 kg; độ phì còn liên quan nước, dinh dưỡng và nhiều điều kiện khác. Không suy một trận mưa thành hiệu quả mọi nơi."
    }
  },
  {
    "lessonId": "geo10-b15",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Giới hạn sống khác nhau, kết luận khác nhau",
    "lead": "Đọc yêu cầu sinh thái giả định để phân biệt thiếu nước với điều kiện nhiệt phù hợp.",
    "sectionIds": [
      "geo10-b15-sgk-2",
      "geo10-b15-sgk-3"
    ],
    "syntheticLabel": "Mẫu thí nghiệm giả định, cùng giống cây X, cùng ánh sáng/đất/thời gian; chỉ so hai mức nước. Nhiệt độ được giữ 25°C, nằm trong khoảng phù hợp 20–30°C giả định của giống X; không phải chuẩn cho mọi cây hoặc khuyến cáo tưới thực tế.",
    "exercise": {
      "table": {
        "title": "Cây X trong hai nghiệm thức giả định",
        "columns": [
          "Nghiệm thức",
          "Nhiệt độ (°C)",
          "Nước cung cấp",
          "Kết quả quan sát"
        ],
        "rows": [
          [
            "A",
            "25",
            "Đủ theo thiết kế thí nghiệm",
            "Sinh trưởng bình thường"
          ],
          [
            "B",
            "25",
            "Thiếu theo thiết kế thí nghiệm",
            "Sinh trưởng chậm, có lá héo"
          ]
        ]
      },
      "question": "Cách giải thích nào phù hợp với điều kiện thí nghiệm?",
      "options": [
        "Cùng nhiệt độ nghĩa là cây ở A/B bắt buộc sinh trưởng như nhau.",
        "Nhiệt độ phù hợp là đủ, nước không có vai trò đối với cây.",
        "Nhiệt phù hợp nhưng thiếu nước vẫn có thể hạn chế cây X; không dùng kết quả này để quy cùng yêu cầu cho mọi loài.",
        "Cây B héo chứng minh toàn bộ sinh quyển không còn sự sống."
      ],
      "answer": 2,
      "explanation": "A và B giữ cùng nhiệt độ, giống và các điều kiện đã nêu; khác biệt nước là điều kiện được đặt để giải thích kết quả. Nhiệt phù hợp không thay được vai trò của nước trong các quá trình sống. Mô hình minh hoạ nhiều nhân tố cùng chi phối; muốn áp dụng cho loài/nơi khác cần xét yêu cầu sinh thái, đất, khí hậu và thiết kế quan sát tương ứng."
    }
  },
  {
    "lessonId": "geo10-b16",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Đọc đúng một đai ở sườn tây Cáp-ca",
    "lead": "Dùng độ cao và cặp đất–thực vật trong sơ đồ SGK, sau đó kiểm giới hạn áp dụng.",
    "sectionIds": [
      "geo10-b16-sgk-1",
      "geo10-b16-sgk-2",
      "geo10-b16-sgk-3"
    ],
    "syntheticLabel": "Bảng diễn giải hình 16.3, SGK tr.50: các đai khái quát ở sườn tây Cáp-ca, đơn vị m. Không là lát cắt đo đạc hoặc ngưỡng toàn cầu. Mốc ranh giới chỉ gần đúng theo sơ đồ; không có thang ngang để tính độ dốc.",
    "exercise": {
      "table": {
        "title": "Đất và thực vật theo độ cao · sơ đồ sườn tây Cáp-ca",
        "columns": [
          "Độ cao khái quát (m)",
          "Thực vật/lớp phủ",
          "Đất được thể hiện"
        ],
        "rows": [
          [
            "Chân núi–khoảng 500",
            "Rừng lá cứng",
            "Đất đỏ nâu"
          ],
          [
            "Khoảng 500–1 200",
            "Rừng hỗn hợp",
            "Đất nâu"
          ],
          [
            "Khoảng 1 200–1 600",
            "Rừng lá kim",
            "Đất pốt dôn"
          ],
          [
            "Khoảng 1 600–2 000",
            "Đồng cỏ núi",
            "Đất đồng cỏ"
          ],
          [
            "Khoảng 2 000–2 800",
            "Địa y và cây bụi",
            "Đất sơ đẳng xen lẫn đá"
          ],
          [
            "Trên khoảng 2 800",
            "Băng tuyết",
            "Không ghi một đai đất phát triển"
          ]
        ]
      },
      "question": "Một điểm được cho ở độ cao 1 500 m trên sườn trong sơ đồ thuộc cặp nào, với giới hạn nào?",
      "options": [
        "Rừng nhiệt đới–đất đỏ vàng; áp giống hệt cho mọi núi.",
        "Rừng lá kim–đất pốt dôn theo sơ đồ Cáp-ca; cần dữ liệu riêng trước khi áp sang núi khác.",
        "Băng tuyết–đất phù sa vì mọi nơi trên 1 000 m đều có tuyết.",
        "Đồng cỏ núi–đất đồng cỏ; có thể tính dốc % từ nét vẽ không cần thang ngang."
      ],
      "answer": 1,
      "explanation": "1 500 nằm giữa 1 200 và 1 600 m, nên đọc cặp rừng lá kim–đất pốt dôn theo bảng diễn giải hình. Đây là liên hệ độ cao với đất/thực vật trong một sơ đồ cụ thể. Vĩ độ, hướng sườn và độ ẩm làm các dãy núi có đai khác nhau; không lấy mốc này thay số liệu Việt Nam hoặc suy độ dốc khi thiếu chiều dài ngang.",
      "evidence": [
        "Để hoàn thành hai yêu cầu bản đồ, mở nguồn SGK hình 16.1/16.2, đọc chú giải riêng rồi xác định phạm vi năm nhóm đất và ba thảm thực vật được nêu trong phần kiến thức."
      ],
      "notebook": {
        "title": "Phiếu đối chiếu bản đồ và đai cao",
        "fields": [
          {
            "label": "Bản đồ đất",
            "hint": "Ghi năm nhóm đất SGK yêu cầu, màu theo chú giải và vùng phân bố khái quát trên hình16.1."
          },
          {
            "label": "Bản đồ thảm thực vật",
            "hint": "Ghi kiểu từ cực về Xích đạo; xác định rừng lá kim, thảo nguyên ôn đới, rừng nhiệt đới theo hình16.2."
          },
          {
            "label": "Cặp đất–thực vật theo độ cao",
            "hint": "Chọn một đai sườn tây Cáp-ca, ghi độ cao bằng m và cặp đất/thực vật; dẫn hình16.3 tr.50."
          },
          {
            "label": "Quan hệ và giới hạn",
            "hint": "Nêu liên hệ nhiệt–ẩm; không coi màu giống nhau là cùng đối tượng, không coi mốc đai cao là chuẩn cho mọi núi."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo10-b17",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Nối chuỗi tác động bằng bằng chứng",
    "lead": "Chọn cách giải thích thể hiện mối liên hệ sinh vật–nước–đất mà không biến mô hình thành quy luật số học cho mọi nơi.",
    "sectionIds": [
      "geo10-b17-sgk-1",
      "geo10-b17-sgk-2"
    ],
    "syntheticLabel": "Ba khâu giả định của một lưu vực, không có số liệu dự báo thực tế. Chỉ mô tả cơ chế có thể xảy ra khi giảm che phủ trên đất dốc; mức độ còn phụ thuộc mưa, đất, độ dốc và cách quản lí.",
    "exercise": {
      "table": {
        "title": "Chuỗi giả định trong một lưu vực",
        "columns": [
          "Khâu",
          "Thành phần liên quan",
          "Dấu hiệu cần theo dõi"
        ],
        "rows": [
          [
            "1",
            "Sinh vật: che phủ giảm",
            "Diện tích/tình trạng lớp phủ"
          ],
          [
            "2",
            "Nước và đất: dòng chảy mặt, vật liệu bị cuốn",
            "Mưa, lượng dòng chảy, đất mất"
          ],
          [
            "3",
            "Nước hạ lưu: nhận vật liệu",
            "Lượng vật liệu và chất lượng nước"
          ]
        ]
      },
      "question": "Kết luận nào thể hiện đúng quy luật thống nhất và hoàn chỉnh?",
      "options": [
        "Sinh vật, đất và nước độc lập nên không cần khảo sát cùng nhau.",
        "Hễ tăng cây là chắc chắn mọi dòng chảy, thiên tai và ô nhiễm biến mất.",
        "Các khâu nối nhau nên đã biết chính xác lượng đất mất dù không có số đo.",
        "Biến đổi lớp phủ có thể tác động qua dòng chảy và đất tới hạ lưu; cần cơ chế, dữ liệu và điều kiện để dự tính mức ảnh hưởng."
      ],
      "answer": 3,
      "explanation": "Chuỗi nối các thành phần và cả phần thượng lưu với hạ lưu bằng sự vận chuyển nước, vật liệu. Nó minh hoạ quan hệ hệ thống của vỏ địa lí, không chỉ là quan hệ một chiều hoặc công thức dự báo. Muốn xác định tác động thực tế cần quan trắc và xét các nguyên nhân khác; một biện pháp bảo vệ lớp phủ không tự loại bỏ mọi rủi ro."
    }
  },
  {
    "lessonId": "geo10-b18",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Ba tuyến, ba kiểu phân hoá",
    "lead": "Giữ rõ yếu tố được thay đổi trên mỗi tuyến để nhận địa đới, địa ô và đai cao.",
    "sectionIds": [
      "geo10-b18-sgk-1",
      "geo10-b18-sgk-2"
    ],
    "syntheticLabel": "Ba tuyến A/B/C giả định phục vụ phân biệt khái niệm; không phải tuyến đo thực hoặc bản đồ lãnh thổ. Các điều kiện giữ gần giống chỉ giúp nhận cơ chế chính, không xoá các nhân tố tự nhiên khác.",
    "exercise": {
      "table": {
        "title": "Các tuyến so sánh giả định",
        "columns": [
          "Tuyến",
          "Điều kiện so sánh",
          "Dấu hiệu cần giải thích"
        ],
        "rows": [
          [
            "A",
            "Từ vĩ độ thấp lên cao; cùng mức cao địa hình gần biển",
            "Khung nhiệt và cảnh quan thay đổi theo vĩ độ"
          ],
          [
            "B",
            "Gần cùng vĩ độ và độ cao; từ ven biển vào sâu nội lục",
            "Ảnh hưởng biển và tính lục địa khác nhau"
          ],
          [
            "C",
            "Cùng một sườn núi; từ chân lên cao",
            "Nhiệt, ẩm và các đai đất/thực vật thay đổi"
          ]
        ]
      },
      "question": "Cách ghép nào phù hợp với dấu hiệu chính được cho?",
      "options": [
        "A: địa đới; B: địa ô; C: đai cao. Các quy luật có thể cùng tác động trong thực tế.",
        "A: đai cao; B: đổi múi giờ; C: gia tăng dân số.",
        "A/B/C đều chỉ do ngày đêm luân phiên.",
        "B/C thuộc phi địa đới nên hoàn toàn không nhận năng lượng Mặt Trời."
      ],
      "answer": 0,
      "explanation": "A thay đổi vĩ độ nên làm rõ khung địa đới; B nhấn mức ảnh hưởng biển theo tuyến ven biển–nội lục, thể hiện địa ô; C thay đổi độ cao trên một sườn, thể hiện đai cao. Phi địa đới không có nghĩa tách khỏi năng lượng Mặt Trời: đó là phần phân hoá không giải thích bằng riêng khung bức xạ theo vĩ độ. Ngoài mô hình, biển, địa hình, khí hậu và sinh vật còn tương tác."
    }
  },
  {
    "lessonId": "geo10-b19",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Đổi đúng đơn vị, giữ đúng mẫu số",
    "lead": "Tính hai thành phần gia tăng rồi kết hợp, phân biệt tỉ suất với số người.",
    "sectionIds": [
      "geo10-b19-sgk-2",
      "geo10-b19-sgk-3"
    ],
    "syntheticLabel": "Dữ kiện giả định cho lãnh thổ A, năm N. Cả ba tỉ suất đều tính trên cùng dân số trung bình năm là 100 000 người; cùng địa giới, không có sai số hoặc thay đổi phạm vi. Bảng là bài tập, không phải số liệu địa phương thực.",
    "exercise": {
      "table": {
        "title": "Ba tỉ suất cùng kỳ và mẫu số · giả định",
        "columns": [
          "Chỉ tiêu",
          "Giá trị"
        ],
        "rows": [
          [
            "Sinh thô",
            "18‰"
          ],
          [
            "Tử thô",
            "7‰"
          ],
          [
            "Gia tăng cơ học",
            "−2‰"
          ],
          [
            "Dân số trung bình dùng làm mẫu số",
            "100000 người"
          ]
        ]
      },
      "question": "Kết quả nào giữ đúng đơn vị và phạm vi giả định?",
      "options": [
        "Tăng tự nhiên 11‰ = 1,1%; tăng thực tế 9‰ = 0,9%, tương ứng tăng ròng 900 người theo cùng mẫu số.",
        "Tăng thực tế 9% = 90‰ nên tăng 9000 người.",
        "Tăng tự nhiên 25‰ vì phải cộng sinh với tử.",
        "Di cư làm tổng dân số toàn thế giới tăng 200 người dù không có sinh hoặc tử."
      ],
      "answer": 0,
      "explanation": "Tự nhiên = 18−7 = 11‰ = 1,1%; thực tế = 11 + (−2) = 9‰ = 0,9%. Với dân số trung bình 100 000, tăng ròng = 100 000×9/1000 = 900 người. Dấu âm của cơ học phải giữ khi cộng. Đây không cho dân số đầu hoặc cuối năm riêng biệt; di cư giữa các lãnh thổ phân bố lại dân số, không tự tạo thêm dân số toàn thế giới.",
      "evidence": [
        "Khi tính tỉ suất năm, hãy kiểm tra dân số trung bình, cùng kỳ và cùng địa giới.",
        "Trong cơ cấu giới, tỉ số nam/100 nữ khác tỉ lệ nam/tổng dân số; đừng dùng hai mẫu số thay nhau."
      ]
    }
  },
  {
    "lessonId": "geo10-b20",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Tỉ lệ thành thị tăng bao nhiêu?",
    "lead": "Đọc đúng năm, tính chênh lệch rồi giữ giới hạn của dữ liệu.",
    "sectionIds": [
      "geo10-b20-sgk-1",
      "geo10-b20-sgk-2"
    ],
    "syntheticLabel": "Dữ kiện lịch sử từ bảng 20.2 SGK tr. 62, tỉ lệ dân thành thị và nông thôn thế giới (%). Chỉ chọn hai mốc 1950/2020 để tính chênh, không phải dữ liệu năm hiện tại hoặc số dân tuyệt đối.",
    "exercise": {
      "table": {
        "title": "Cơ cấu dân số thế giới · bảng 20.2 SGK, %",
        "columns": [
          "Nhóm dân cư",
          "1950 (%)",
          "2020 (%)"
        ],
        "rows": [
          [
            "Thành thị",
            "29,6",
            "56,2"
          ],
          [
            "Nông thôn",
            "70,4",
            "43,8"
          ]
        ]
      },
      "question": "Nhận xét nào đúng từ hai mốc đã cho?",
      "options": [
        "Dân thành thị tăng đúng 26,6 triệu người.",
        "Tỉ lệ thành thị tăng 26,6 điểm phần trăm; chưa tính được mức tăng số người nếu thiếu tổng dân số từng năm.",
        "Tỉ lệ thành thị tăng 26,6% vì 56,2−29,6 = 26,6.",
        "Tất cả quốc gia đều có tỉ lệ thành thị 56,2% vào năm 2020."
      ],
      "answer": 1,
      "explanation": "56,2−29,6 = 26,6 điểm phần trăm. Nếu tính mức tăng tương đối của tỉ lệ thì 26,6/29,6×100≈89,9%, khác 26,6%. Bảng không cho tổng dân số hai năm để suy mức tăng số người. Đây là bình quân thế giới; không đại diện mọi quốc gia hoặc chất lượng sống ở mọi đô thị.",
      "evidence": [
        "Khi vẽ trục thời gian cho bốn mốc SGK 1950/1970/2000/2020, giữ đúng khoảng năm hoặc ghi rõ các cột mốc.",
        "So sánh đô thị giữa các nguồn cần cùng định nghĩa, địa giới và thời kỳ."
      ],
      "notebook": {
        "title": "Phiếu liên hệ phân bố dân cư và đô thị hoá",
        "fields": [
          {
            "label": "Nguồn và phạm vi",
            "hint": "Ghi tên địa bàn, năm, địa giới, định nghĩa đô thị, nguồn và chỉ tiêu; phân biệt bản đồ 2020 với hiện trạng."
          },
          {
            "label": "Nhận xét có số liệu",
            "hint": "Tính mật độ hoặc tỉ lệ đúng mẫu số; phân biệt người/km², số người, % và điểm phần trăm."
          },
          {
            "label": "Nhân tố cần đối chiếu",
            "hint": "Xét tự nhiên, việc làm/hạ tầng, lịch sử/di cư, chính sách; ghi bằng chứng hoặc điều chưa biết."
          },
          {
            "label": "Ảnh hưởng và cách quản lý",
            "hint": "Nêu một cơ hội và một áp lực về kinh tế, xã hội, môi trường; đề xuất điều cần kiểm tra trước khi chọn giải pháp."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo10-b21",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Một nguồn lực, hai tiêu chí phân loại",
    "lead": "Đọc rõ lãnh thổ đang xét trước khi gọi nội lực hoặc ngoại lực.",
    "sectionIds": [
      "geo10-b21-sgk-1",
      "geo10-b21-sgk-2",
      "geo10-b21-sgk-3"
    ],
    "syntheticLabel": "Tình huống giả định: địa phương A thuộc nước X muốn phát triển chế biến nông sản. Phạm vi nội lực/ngoại lực trong câu hỏi là toàn nước X, không riêng địa phương A. Chưa có dữ liệu để xếp hạng lợi nhuận hoặc bền vững.",
    "exercise": {
      "table": {
        "title": "Nguồn lực của dự án chế biến · giả định",
        "columns": [
          "Nguồn lực",
          "Xuất xứ/đặc điểm"
        ],
        "rows": [
          [
            "Lao động có kỹ năng",
            "Đào tạo và làm việc trong nước X"
          ],
          [
            "Đất và nguồn nước",
            "Có trong lãnh thổ X"
          ],
          [
            "Vốn đầu tư trực tiếp",
            "Từ doanh nghiệp ở ngoài nước X"
          ],
          [
            "Thị trường xuất khẩu",
            "Khách hàng ngoài nước X"
          ]
        ]
      },
      "question": "Cách phân loại nào dùng đúng cả hai tiêu chí?",
      "options": [
        "Vốn từ nước ngoài là tài nguyên tự nhiên vì dùng cho nhà máy.",
        "Cứ là lao động thì luôn thuộc ngoại lực dù đào tạo trong nước.",
        "Vốn đầu tư ngoài nước thuộc kinh tế–xã hội theo nguồn gốc, và ngoại lực đối với nước X.",
        "Có nguồn nước thì đủ bảo đảm mọi dự án đều có lợi nhuận và bền vững."
      ],
      "answer": 2,
      "explanation": "Theo nguồn gốc, vốn là nguồn lực kinh tế–xã hội; theo phạm vi nước X, vốn từ ngoài nước là ngoại lực. Lao động đào tạo trong nước và tài nguyên trong lãnh thổ là nội lực theo tình huống. Hai cách phân loại cùng áp dụng cho một nguồn; nguồn lực cần kết hợp với hạ tầng, công nghệ, thị trường và quản lý, chưa thể khẳng định lợi nhuận từ bảng."
    }
  },
  {
    "lessonId": "geo10-b22",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Từ GDP đến GNI",
    "lead": "Tách thu nhập sơ cấp nhận và trả, cùng kỳ, cùng đơn vị.",
    "sectionIds": [
      "geo10-b22-sgk-1",
      "geo10-b22-sgk-2"
    ],
    "syntheticLabel": "Số liệu giả định của nền kinh tế X trong cùng năm N, cùng đơn vị tỷ đồng, giá và phạm vi tính thống nhất. Hai dòng nhận/trả chỉ gồm thu nhập sơ cấp theo tài khoản quốc gia, chưa có dân số hoặc chỉ tiêu phân phối thu nhập.",
    "exercise": {
      "table": {
        "title": "GDP và thu nhập sơ cấp với bên ngoài · giả định",
        "columns": [
          "Chỉ tiêu",
          "Tỷ đồng"
        ],
        "rows": [
          [
            "GDP",
            "500"
          ],
          [
            "Thu nhập sơ cấp nhận từ nước ngoài",
            "40"
          ],
          [
            "Thu nhập sơ cấp trả ra nước ngoài",
            "25"
          ]
        ]
      },
      "question": "Kết quả và cách hiểu nào phù hợp?",
      "options": [
        "GNI = 565 vì cộng cả khoản nhận và trả.",
        "GNI = 485 vì đảo dấu khoản nhận và trả.",
        "GNI = 515 và mỗi người dân đều thực nhận 515 tỷ đồng.",
        "GNI = 515, lớn hơn GDP 15 tỷ đồng vì thu nhập sơ cấp ròng +15; chưa có dân số để tính bình quân."
      ],
      "answer": 3,
      "explanation": "Thu nhập sơ cấp ròng = 40 − 25 = +15 tỷ đồng, GNI = 500 + 15 = 515 tỷ đồng. Khoản điều chỉnh theo các đơn vị thường trú, không chỉ quốc tịch hoặc mọi khoản chuyển tiền. Ví dụ này có ròng dương, khác câu luyện tập GDP 200 và ròng −5. Muốn tính GNI/người cần dân số phù hợp; số bình quân cũng không cho biết mỗi người thực nhận bao nhiêu hay chênh lệch giàu nghèo.",
      "evidence": [
        "Cơ cấu ngành khác cơ cấu thành phần hoặc lãnh thổ.",
        "Bảng 22.2 SGK năm 2019 có chú thích không tính thuế sản phẩm trừ trợ cấp sản phẩm; giữ chú thích khi dùng bảng đó."
      ]
    }
  },
  {
    "lessonId": "geo10-b23",
    "grade": 10,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Sản xuất được, chưa chắc tiêu thụ tốt",
    "lead": "Đối chiếu cả sinh thái, chu kỳ sống và các khâu đưa sản phẩm đến người mua.",
    "sectionIds": [
      "geo10-b23-sgk-1",
      "geo10-b23-sgk-2",
      "geo10-b23-sgk-3"
    ],
    "syntheticLabel": "Tình huống A/B giả định về cùng một loại rau. Bảng không có số giá, chi phí hoặc lượng nước để xếp hạng lợi nhuận và môi trường; nhà kính vẫn cần nước, dinh dưỡng và điều kiện sống phù hợp.",
    "exercise": {
      "table": {
        "title": "Hai phương án sản xuất rau · giả định",
        "columns": [
          "Phương án",
          "Điều kiện và khó khăn"
        ],
        "rows": [
          [
            "A",
            "Đất và nước phù hợp, thu hoạch rộ nhưng thiếu kho mát và vận chuyển"
          ],
          [
            "B",
            "Có nhà kính điều chỉnh thời vụ, nhưng thiếu lao động vận hành và hợp đồng tiêu thụ"
          ]
        ]
      },
      "question": "Hướng kiểm tra nào phù hợp với cả hai phương án?",
      "options": [
        "A cần nối bảo quản/vận chuyển với thị trường; B cần lao động và đầu ra, công nghệ vẫn phải đáp ứng quy luật sinh trưởng.",
        "A có đất tốt nên mọi sản phẩm chắc chắn bán hết.",
        "Nhà kính làmB không còn cần nước, dinh dưỡng hoặc chăm sóc.",
        "Chỉ cần tăng diện tích ngay vì bảng đã chứng minh cả hai luôn có lợi nhuận cao."
      ],
      "answer": 0,
      "explanation": "Tự nhiên thuận lợi tạo khả năng sản xuất, chưa bảo đảm tiêu thụ. A có điểm nghẽn sau thu hoạch; B có điểm nghẽn kỹ năng và thị trường. Công nghệ có thể điều chỉnh thời vụ, giảm rủi ro nhưng đối tượng vẫn là sinh vật sống. Trước khi mở rộng cần thêm giá, chi phí, nước, năng lượng và tác động môi trường để lựa chọn quy mô phù hợp."
    }
  }
];
