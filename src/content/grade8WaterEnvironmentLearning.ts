import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_8_WATER_ENVIRONMENT_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    "lessonId": "geo8-b05",
    "grade": 8,
    "kind": "climate",
    "title": "Đọc biểu đồ và tính đủ 12 tháng",
    "lead": "Đổi mẫu A/B để đọc biểu đồ; sau đó luyện tính với bảng trạm K độc lập.",
    "sectionIds": [
      "geo8-b05-sgk-1"
    ],
    "syntheticLabel": "Mẫu A/B trong biểu đồ và bảng trạm K là các bộ số giả định riêng, không phải trạm SGK hay quan trắc thực. Đổi mẫu biểu đồ không đổi bảng K. Đọc đúng hai trục °C/mm; đủ 12 tháng chỉ tính chỉ tiêu của mẫu, chưa xác định khí hậu lâu dài hoặc xu thế.",
    "updatedAt": "2026-11-16",
    "exercise": {
      "table": {
        "title": "Trạm K · đủ 12 tháng giả định",
        "columns": [
          "Tháng",
          "Nhiệt độ (°C)",
          "Mưa (mm)"
        ],
        "rows": [
          [
            "1",
            "18",
            "20"
          ],
          [
            "2",
            "19",
            "30"
          ],
          [
            "3",
            "22",
            "40"
          ],
          [
            "4",
            "25",
            "80"
          ],
          [
            "5",
            "27",
            "180"
          ],
          [
            "6",
            "28",
            "220"
          ],
          [
            "7",
            "28",
            "250"
          ],
          [
            "8",
            "27",
            "240"
          ],
          [
            "9",
            "26",
            "180"
          ],
          [
            "10",
            "24",
            "100"
          ],
          [
            "11",
            "21",
            "60"
          ],
          [
            "12",
            "19",
            "30"
          ]
        ]
      },
      "question": "Kết quả nào khớp bảng của K?",
      "options": [
        "Biên độ 10°C, tổng mưa 1 430 mm; tháng 7 mưa nhiều nhất 250 mm.",
        "Biên độ 46°C vì cộng 28 và 18.",
        "Tổng mưa 1 470 mm và tháng 6 nhiều nhất.",
        "Một năm giả định đủ chứng minh khí hậu địa phương nóng lên."
      ],
      "answer": 0,
      "explanation": "Nhiệt cao nhất 28°C, thấp nhất 18°C nên biên độ 10°C; cộng đủ 12 tháng được 1 430 mm, tháng 7 cao nhất 250 mm. Đây không phải nhiệt trung bình năm hay chuỗi quan trắc để suy xu thế."
    },
    "prompt": "Từ mẫu biểu đồ đang chọn, tìm tháng nóng nhất, lạnh nhất và biên độ nhiệt năm.",
    "hint": "Đọc đường nhiệt độ theo trục °C rồi lấy tháng cao nhất trừ thấp nhất; bảng K ở dưới là bộ số độc lập."
  },
  {
    "lessonId": "geo8-b06",
    "grade": 8,
    "kind": "evidence",
    "title": "So mùa nước của ba hệ thống",
    "lead": "Đọc khoảng tháng từ SGK để thấy vì sao không có một lịch lũ chung.",
    "sectionIds": [
      "geo8-b06-sgk-1"
    ],
    "syntheticLabel": "Bảng khái quát mùa nước theo SGK, không phải số đo hoặc dự báo lũ từng năm. Điều tiết hồ, mưa thực và điều kiện lưu vực có thể làm chế độ nước biến động; không dùng bảng chọn lịch đi lại an toàn.",
    "updatedAt": "2026-11-16",
    "exercise": {
      "table": {
        "title": "Mùa lũ khái quát trong SGK",
        "columns": [
          "Hệ thống",
          "Tháng mùa lũ",
          "Tháng mùa cạn"
        ],
        "rows": [
          [
            "Hồng",
            "6–10",
            "11–5 năm sau"
          ],
          [
            "Thu Bồn",
            "9–12",
            "1–8"
          ],
          [
            "Mê Công",
            "7–11",
            "12–6 năm sau"
          ]
        ]
      },
      "question": "Nhận xét nào đọc đúng phạm vi của bảng?",
      "options": [
        "Mọi sông đều có lũ bắt đầu tháng 6.",
        "Thu Bồn có mùa lũ khái quát muộn hơn Hồng; bảng không dự báo lũ từng năm.",
        "Tháng mùa lũ cho biết chính xác lượng nước còn lại trong mọi hồ.",
        "Không cần xem dự báo thực vì tháng SGK luôn đúng từng ngày."
      ],
      "answer": 1,
      "explanation": "Hồng bắt đầu mùa lũ khái quát tháng 6, Thu Bồn tháng 9; hai hệ thống khác mùa mưa và điều kiện lưu vực. Tháng chỉ là đặc trưng trong sách, chưa cho thời điểm, mức lũ thực hoặc lượng trữ hồ."
    }
  },
  {
    "lessonId": "geo8-b07",
    "grade": 8,
    "kind": "evidence",
    "title": "Một nguồn, nhiều nhu cầu",
    "lead": "Đọc ngân sách nước giả định trước khi chọn cách phối hợp.",
    "sectionIds": [
      "geo8-b07-sgk-3"
    ],
    "syntheticLabel": "Các lượng nước giả định cùng một mùa; dòng cấp trong bảng là các phần không trùng nhau sau khi đã xét nước dùng nối tiếp. 80 đơn vị là lượng có thể phân bổ của bài toán, không phải trữ thực hoặc thiết kế vận hành hồ.",
    "updatedAt": "2026-11-16",
    "exercise": {
      "table": {
        "title": "Nhu cầu không trùng nhau · giả định",
        "columns": [
          "Mục đích",
          "Nhu cầu (đơn vị)"
        ],
        "rows": [
          [
            "Sinh hoạt",
            "30"
          ],
          [
            "Tưới",
            "40"
          ],
          [
            "Duy trì hệ sinh thái",
            "20"
          ]
        ]
      },
      "question": "Nếu chỉ có 80 đơn vị có thể phân bổ, nhận xét nào có căn cứ?",
      "options": [
        "Tổng nhu cầu 90 đơn vị, thiếu 10; cần phối hợp, tiết kiệm và xét ưu tiên theo điều kiện.",
        "80 lớn hơn 90 nên mọi nhu cầu đã đủ.",
        "Chỉ cần giữ hết nước ở thượng lưu, bỏ nhu cầu hạ lưu.",
        "Cộng thêm nước thải chưa xử lí là tự có đủ nước sạch."
      ],
      "answer": 0,
      "explanation": "30+40+20=90 đơn vị, lớn hơn 80 là 10. Bài toán cho thấy cần phối hợp nhu cầu, chất lượng và ưu tiên, chưa đủ dữ kiện để chốt một kế hoạch vận hành hoặc tự cắt toàn bộ nước của một nhóm."
    }
  },
  {
    "lessonId": "geo8-b08",
    "grade": 8,
    "kind": "evidence",
    "title": "Phân loại theo mục đích trực tiếp",
    "lead": "Đọc mục đích để phân biệt giảm nhẹ, thích ứng và lợi ích kết hợp.",
    "sectionIds": [
      "geo8-b08-sgk-3"
    ],
    "syntheticLabel": "Ba hành động là tình huống giả định minh hoạ cơ chế, không phải dự án đã chứng minh hiệu quả hoặc số liệu phát thải. Một biện pháp có thể hỗ trợ nhiều mục tiêu nhưng cần điều kiện/bằng chứng.",
    "updatedAt": "2026-11-16",
    "exercise": {
      "table": {
        "title": "Hành động và mục đích được cho",
        "columns": [
          "Hành động",
          "Mục đích trực tiếp"
        ],
        "rows": [
          [
            "A · giảm điện lãng phí",
            "Giảm phát thải từ sử dụng năng lượng"
          ],
          [
            "B · điều chỉnh mùa vụ, trữ nước",
            "Giảm thiệt hại khi thiếu nước"
          ],
          [
            "C · bảo vệ rừng",
            "Giữ các-bon, bảo vệ đất và sinh cảnh"
          ]
        ]
      },
      "question": "Cách phân loại nào phù hợp mục đích đã cho?",
      "options": [
        "A là thích ứng duy nhất, B làm giảm khí nhà kính chắc chắn.",
        "A chủ yếu giảm nhẹ; B chủ yếu thích ứng; C có thể hỗ trợ cả hai theo điều kiện.",
        "Mọi biện pháp chỉ có thể thuộc đúng một nhóm và không có lợi ích khác.",
        "Chỉ C đủ bảo đảm hết mọi trận lũ và thiếu nước."
      ],
      "answer": 1,
      "explanation": "A tác động phát thải nên chủ yếu giảm nhẹ; B giảm rủi ro thiếu nước nên chủ yếu thích ứng. C có thể giữ các-bon và hỗ trợ bảo vệ đất/sinh cảnh. Không suy tự động mức hiệu quả, hết thiên tai hoặc mỗi hành động chỉ có một lợi ích."
    }
  },
  {
    "lessonId": "geo8-b09",
    "grade": 8,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Đúng vấn đề, đúng cách giữ đất",
    "lead": "Đọc dấu hiệu của hai khu đất trước khi đề xuất giải pháp.",
    "sectionIds": [
      "geo8-b09-sgk-2",
      "geo8-b09-sgk-3"
    ],
    "syntheticLabel": "A/B và dấu hiệu là giả định, chưa phải kết quả khảo sát đất thực. Cần thêm độ dốc, mưa, đất và nguồn nước để chọn biện pháp cụ thể; màu đất không tự xác định độ phì hoặc loại cây.",
    "exercise": {
      "table": {
        "title": "Hai khu đất giả định",
        "columns": [
          "Khu",
          "Điều kiện được cho"
        ],
        "rows": [
          [
            "A",
            "Sườn dốc, mất lớp phủ, có rãnh xói sau mưa"
          ],
          [
            "B",
            "Vùng thấp, nước tưới bị mặn một số tháng"
          ]
        ]
      },
      "question": "Đề xuất nào dựa đúng vấn đề và nêu giới hạn?",
      "options": [
        "Chỉ nhìn màu đỏ là chọn được mọi cây cho cả A và B.",
        "Tăng lượng nước mặn tưới cho B luôn chữa được mọi loại đất.",
        "A cần giữ lớp phủ và hạn chế dòng cuốn đất; B cần kiểm tra đất, độ mặn và nguồn nước, chưa áp cùng một cách.",
        "Cứ gọi là phù sa thì B không thể suy thoái."
      ],
      "answer": 2,
      "explanation": "A có dấu hiệu xói mòn trên dốc nên giữ lớp phủ, canh tác phù hợp giúp hạn chế mất đất. B liên quan chất lượng nước và mặn nên cần kiểm tra thêm, không lấy giải pháp A thay mọi biện pháp ở B. Tên hoặc màu đất chưa cho đầy đủ tính chất, cây phù hợp hay hiệu quả cải tạo."
    }
  },
  {
    "lessonId": "geo8-b10",
    "grade": 8,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Đếm loài, còn cần biết điều gì?",
    "lead": "Tính chênh lệch ghi nhận rồi phân biệt với nguồn gen và nguyên nhân.",
    "sectionIds": [
      "geo8-b10-sgk-1",
      "geo8-b10-sgk-2"
    ],
    "syntheticLabel": "Hai ô giả định cùng diện tích và công sức khảo sát; số loài ghi nhận có thể chưa gồm mọi loài thực có. Chưa có dữ liệu gen hoặc kiểm soát mọi yếu tố môi trường để xác định nguyên nhân duy nhất.",
    "exercise": {
      "table": {
        "title": "Hai ô khảo sát giả định",
        "columns": [
          "Ô",
          "Số loài ghi nhận",
          "Nơi sống"
        ],
        "rows": [
          [
            "A",
            "18",
            "Kết nối với rừng"
          ],
          [
            "B",
            "11",
            "Bị đường chia cắt"
          ]
        ]
      },
      "question": "Nhận xét nào có bằng chứng và đúng giới hạn?",
      "options": [
        "A ghi nhận hơn B 7 loài; chưa đo đủ đa dạng gen hoặc chứng minh đường gây toàn bộ chênh lệch.",
        "18 loài chính là 18 cá thể duy nhất trong A.",
        "Chỉ bảng này đã đo đầy đủ đa dạng nguồn gen.",
        "Đường chắc chắn là nguyên nhân duy nhất, không cần xét môi trường khác."
      ],
      "answer": 0,
      "explanation": "18 − 11 = 7 loài ghi nhận. Số loài khác số cá thể và biến dị gen trong loài. Chia cắt sinh cảnh là sức ép đáng xem xét, nhưng còn cần khảo sát lặp và dữ liệu môi trường để kiểm chứng nguyên nhân."
    }
  },
  {
    "lessonId": "geo8-b11",
    "grade": 8,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Đọc đúng mốc của vùng biển",
    "lead": "Xét khoảng cách từ đường cơ sở trong một mô hình có giả thiết rõ.",
    "sectionIds": [
      "geo8-b11-sgk-2"
    ],
    "syntheticLabel": "P/Q giả định ở phía biển trên hướng không có chồng lấn phải phân định, tính từ đường cơ sở. Chỉ luyện khái niệm theo SGK và Luật Biển Việt Nam 2012; không là bản đồ, toạ độ hoặc đường phân định thực. 1 hải lí = 1 852 m.",
    "exercise": {
      "table": {
        "title": "Hai điểm khái niệm · giả định",
        "columns": [
          "Điểm",
          "Cách đường cơ sở về phía biển (hải lí)"
        ],
        "rows": [
          [
            "P",
            "8"
          ],
          [
            "Q",
            "40"
          ]
        ]
      },
      "question": "Kết luận nào phù hợp giả thiết?",
      "options": [
        "P và Q cùng thuộc lãnh hải vì đều được gọi gần bờ.",
        "P trong lãnh hải; Q ngoài lãnh hải, không vì thế có cùng chế độ pháp lí với P; bảng chưa phân định biển thật.",
        "Khoảng cách phải tính từ tên thành phố, không cần đường cơ sở.",
        "Một bảng giả định đủ giải quyết mọi tranh chấp ngoài thực tế."
      ],
      "answer": 1,
      "explanation": "Lãnh hải trong khái niệm bài rộng 12 hải lí từ đường cơ sở: 8 < 12, còn 40 > 12. Lãnh hải có chủ quyền; đặc quyền kinh tế có quyền chủ quyền, tài phán và các quyền, nghĩa vụ riêng. Cần căn cứ pháp lí và thoả thuận cho phân định thực, không suy từ bảng giả định."
    }
  },
  {
    "lessonId": "geo8-b12",
    "grade": 8,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Rác thu gom có phải rác phát sinh?",
    "lead": "Tính mức giảm rồi xác định điều còn thiếu để giải thích kết quả.",
    "sectionIds": [
      "geo8-b12-sgk-1",
      "geo8-b12-sgk-2"
    ],
    "syntheticLabel": "Hai đợt giả định cùng chiều dài bờ và thời gian thu gom. Chưa biết lượng khách, rác trôi tới và hiệu quả thu gom; số thu gom không tự đo toàn bộ rác phát sinh hoặc chất lượng môi trường.",
    "exercise": {
      "table": {
        "title": "Khối lượng rác đã thu gom · giả định",
        "columns": [
          "Đợt",
          "Rác thu gom (kg)"
        ],
        "rows": [
          [
            "Trước",
            "100"
          ],
          [
            "Sau",
            "70"
          ]
        ]
      },
      "question": "Phát biểu nào tính đúng mà không suy quá dữ kiện?",
      "options": [
        "Rác phát sinh chắc chắn giảm đúng 30% vì số thu gom giảm.",
        "Sau còn 70 kg nên mức giảm là 70%.",
        "Chỉ tuyên truyền đã gây toàn bộ thay đổi, không cần xét yếu tố khác.",
        "Rác thu gom giảm 30 kg, tức 30%; chưa biết rác phát sinh giảm bao nhiêu."
      ],
      "answer": 3,
      "explanation": "(100 − 70)/100 × 100 = 30% là mức giảm khối lượng thu gom; còn lại 70% so với trước. Rác phát sinh và tác dụng riêng từng biện pháp cần thêm dữ kiện. Giảm thải tại nguồn vẫn cần phối hợp thu gom, xử lí và giữ sinh cảnh."
    }
  },
  {
    "lessonId": "geo8-chude-64",
    "grade": 8,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Cùng châu thổ, ứng xử khác theo nước",
    "lead": "Đọc nguồn nước của từng khu để chọn cách tìm hiểu và thích ứng.",
    "sectionIds": [
      "geo8-chude-64-sgk-1",
      "geo8-chude-64-sgk-2",
      "geo8-chude-64-sgk-3"
    ],
    "syntheticLabel": "C/D là hai khu giả định, không phải bản đồ hoặc thống kê của châu thổ thật. Chưa cho nồng độ mặn, nhu cầu cây, thời gian lũ và công trình; không dùng bảng chốt lịch mùa vụ ngoài thực tế.",
    "exercise": {
      "table": {
        "title": "Điều kiện nước ở hai khu giả định",
        "columns": [
          "Khu",
          "Điều kiện"
        ],
        "rows": [
          [
            "C · phía trong",
            "Nguồn nước ngọt tương đối ổn định"
          ],
          [
            "D · cửa sông",
            "Một số tháng mặn và thiếu nước ngọt"
          ]
        ]
      },
      "question": "Cách ứng xử nào có căn cứ?",
      "options": [
        "Hai khu phải dùng cùng một lịch vì cùng mang tên châu thổ.",
        "Dùng một số đo mặn để bảo đảm nước luôn phù hợp mọi mục đích.",
        "Theo dõi nước theo thời gian, xét yêu cầu sử dụng từng khu; lịch và mô hình có thể khác, vẫn cần giữ hành lang sông.",
        "Châu thổ thì mọi đoạn bờ chỉ bồi và không chịu tác động thượng lưu."
      ],
      "answer": 2,
      "explanation": "C/D khác nguồn nước ngọt và mặn nên cần dữ kiện theo mùa, đúng nơi lấy nước và yêu cầu sử dụng. Hai châu thổ đã có nhiều cách cải tạo/thích ứng trong lịch sử; không sao chép một cách cho mọi nơi. Dòng nước, phù sa và tác động thượng lưu liên hệ hạ lưu; bồi và xói có thể xảy ra ở các đoạn khác nhau."
    }
  },
  {
    "lessonId": "geo8-chude-65",
    "grade": 8,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Tư liệu nào trả lời câu hỏi nào?",
    "lead": "Phân biệt khảo cổ, giao thương và quản lí nhà nước khi đọc lịch sử biển đảo.",
    "sectionIds": [
      "geo8-chude-65-sgk-1",
      "geo8-chude-65-sgk-3"
    ],
    "syntheticLabel": "Bảng chọn lọc các nhóm tư liệu theo SGK, không phải dữ liệu giả định hoặc hồ sơ pháp lí đầy đủ. Các thời kì rộng, không cùng năm; hiện vật, cảng và văn bản có vai trò bằng chứng khác nhau. Không dùng một hàng để tự xác định đường phân định, hiện trạng kiểm soát hoặc kết luận mọi tranh chấp.",
    "exercise": {
      "table": {
        "title": "Nhóm tư liệu trong phần lịch sử SGK",
        "columns": [
          "Bối cảnh",
          "Tư liệu/hoạt động",
          "Điều cần tìm hiểu"
        ],
        "rows": [
          [
            "Cư dân sớm ven biển",
            "Di chỉ, công cụ, vỏ hải sản",
            "Sinh kế và giao lưu trong bối cảnh khảo cổ"
          ],
          [
            "Lý–Trần",
            "Thương cảng Vân Đồn",
            "Giao thông, thương mại và quản lí theo thời kì"
          ],
          [
            "Chúa Nguyễn, Tây Sơn, triều Nguyễn",
            "Đội Hoàng Sa/Bắc Hải và các tư liệu quản lí được SGK nêu",
            "Chủ thể, thời gian, loại văn bản/hoạt động"
          ]
        ]
      },
      "question": "Cách nhận xét nào đọc đúng vai trò của tư liệu?",
      "options": [
        "Di chỉ, cảng và văn bản đều là cùng một loại chứng cứ, cùng một thời điểm.",
        "Ghi nguồn, thời kì và chủ thể; phân biệt dấu tích sinh kế với giao thương/quản lí, không tự suy ranh giới hiện nay từ một tư liệu.",
        "Có vỏ hải sản là xác định được ngay mọi ranh giới biển hiện tại.",
        "Một thương cảng riêng đại diện toàn bộ lịch sử mọi vùng biển."
      ],
      "answer": 1,
      "explanation": "Di chỉ giúp tìm hiểu cư trú, sinh kế; cảng cho thấy trao đổi và tổ chức theo bối cảnh; văn bản, đội và khảo sát cần đọc đúng chủ thể, thời gian. Phải kết hợp nguồn và pháp lí phù hợp, không biến hoạt động khai thác riêng thành kết luận ranh giới hiện tại.",
      "notebook": {
        "title": "Phiếu tư liệu biển đảo của em",
        "fields": [
          {
            "label": "Nguồn và thời kì",
            "hint": "Ghi tài liệu, trang/đường dẫn, thời kì sự kiện; phân biệt năm viết với năm sự kiện."
          },
          {
            "label": "Loại tư liệu và chủ thể",
            "hint": "Khảo cổ, thương mại hay văn bản/quản lí; ghi ai, hoạt động gì."
          },
          {
            "label": "Nhận xét có căn cứ",
            "hint": "Nêu điều tư liệu thực sự hỗ trợ trong bối cảnh của nó."
          },
          {
            "label": "Giới hạn và nguồn cần thêm",
            "hint": "Không tự suy phân định hoặc hiện trạng kiểm soát; ghi điều cần đối chiếu thêm."
          }
        ]
      }
    }
  }
];
