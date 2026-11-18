import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_12_CLOSING_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    "lessonId": "geo12-b29",
    "grade": 12,
    "kind": "evidence",
    "title": "Từ dẫn chứng đến quan hệ hai chiều",
    "lead": "Giải thích cơ chế thay vì chỉ nêu quy mô đầu tư.",
    "syntheticLabel": "Tình huống giả định để luyện lập luận, không mô tả một dự án hoặc địa phương thực. Dàn ý theo SGK tr.141.",
    "updatedAt": "2026-11-18",
    "sectionIds": [
      "geo12-b29-sgk2-t1",
      "geo12-b29-sgk2-t2",
      "geo12-b29-sgk2-t3"
    ],
    "exercise": {
      "evidence": [
        "Tại một cụm dân cư biên giới giả định, đường kết nối và điểm y tế giúp đi lại, tiếp cận dịch vụ và tổ chức cứu hộ thuận lợi hơn.",
        "Môi trường an toàn, ổn định tạo điều kiện để người dân duy trì sản xuất và doanh nghiệp tổ chức giao thương.",
        "Chưa có khảo sát thu nhập, chi phí hay tác động đối với toàn vùng; hiệu quả còn cần quản lí, bảo trì và sự tham gia của cộng đồng."
      ],
      "question": "Lập luận nào có cơ chế và giới hạn phù hợp?",
      "options": [
        "Có một con đường mới là đủ chứng minh mọi người trong toàn vùng đã tăng thu nhập như nhau.",
        "Hạ tầng và dịch vụ hỗ trợ cư trú, kết nối, ứng phó; an toàn, ổn định hỗ trợ sản xuất, còn mức hiệu quả cần thêm bằng chứng.",
        "Giữ an ninh chỉ có ý nghĩa sau khi mọi ngành kinh tế đạt cùng một quy mô.",
        "Quy mô đầu tư tự bảo đảm mọi tác động môi trường đều có lợi."
      ],
      "answer": 1,
      "explanation": "Dẫn chứng cho thấy hai chiều: hạ tầng, dịch vụ hỗ trợ cộng đồng và khả năng ứng phó; điều kiện an toàn, ổn định hỗ trợ sản xuất, giao thương. Cần xét quản lí, bảo trì, môi trường và người dân, chưa có căn cứ khẳng định thu nhập hoặc hiệu quả đồng đều toàn vùng.",
      "notebook": {
        "title": "Phiếu phân tích phát triển và bảo vệ",
        "fields": [
          {
            "label": "Mở đầu và phạm vi",
            "hint": "Ghi vùng, vấn đề, thời gian và mục tiêu báo cáo; phân biệt trường hợp thực với giả định."
          },
          {
            "label": "Phát triển hỗ trợ quốc phòng, an ninh",
            "hint": "Chọn dẫn chứng về sinh kế, hạ tầng hoặc dịch vụ; giải thích cơ chế và điều kiện tạo lợi ích."
          },
          {
            "label": "Quốc phòng, an ninh hỗ trợ phát triển",
            "hint": "Nêu tác động của an toàn, ổn định tới đầu tư, cư trú, giao thương; dẫn nguồn phù hợp."
          },
          {
            "label": "Nguồn và giới hạn kết luận",
            "hint": "Ghi cơ quan, tài liệu, ngày, địa bàn và thông tin còn thiếu; kiểm tra cả hai chiều trước khi hoàn thiện báo cáo."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo12-b30",
    "grade": 12,
    "kind": "evidence",
    "title": "Giảm nút thắt của cả chuỗi",
    "lead": "Đọc thời gian giao nhận cùng điều kiện hạ tầng và môi trường.",
    "syntheticLabel": "Hai phương án và mọi số trong bảng là giả định, cùng một lô hàng, cùng quãng đường và điều kiện đo; không đại diện cảng thực tại Đông Nam Bộ.",
    "updatedAt": "2026-11-18",
    "sectionIds": [
      "geo12-b30-sgk2-t2",
      "geo12-b30-sgk2-t3",
      "geo12-b30-sgk2-t4"
    ],
    "exercise": {
      "table": {
        "title": "Thời gian một chuyến kho – cảng trong tình huống giả định (giờ)",
        "columns": [
          "Khâu",
          "Phương án A",
          "Phương án B"
        ],
        "rows": [
          [
            "Di chuyển",
            "2",
            "2"
          ],
          [
            "Chờ giao nhận",
            "3",
            "1"
          ]
        ]
      },
      "evidence": [
        "B phối hợp lịch kho, xe và cảng để giảm chờ; năng lực thiết kế bến và cự li không đổi.",
        "Chưa có dữ liệu doanh thu, chi phí, phát thải hoặc khối lượng hàng thực tế nhiều ngày."
      ],
      "question": "Kết luận nào phù hợp nhất?",
      "options": [
        "B giảm thời gian di chuyển từ 3 giờ xuống 1 giờ nên mọi phương tiện đều chạy nhanh hơn.",
        "Cùng năng lực thiết kế chứng minh sản lượng thực tế của hai phương án luôn bằng nhau.",
        "Tổng thời gian giảm từ 5 xuống 3 giờ nhờ giảm chờ; cần thêm dữ liệu để đánh giá chi phí và tác động môi trường.",
        "Giảm thời gian chờ tự chứng minh doanh thu và lợi nhuận đều tăng đúng 40%."
      ],
      "answer": 2,
      "explanation": "A cần 2+3=5 giờ, B cần 2+1=3 giờ; giảm 2 giờ, tức 40% so với A. Thời gian di chuyển vẫn 2 giờ. Kết nối hạ tầng và tổ chức dòng hàng cùng quan trọng; bảng chưa cho chi phí, doanh thu, phát thải hoặc lượng hàng thực tế để kết luận các chỉ tiêu đó."
    }
  },
  {
    "lessonId": "geo12-b31",
    "grade": 12,
    "kind": "evidence",
    "title": "Diện tích giảm, sản lượng vẫn tăng?",
    "lead": "Tính năng suất với đúng hệ đơn vị và đọc riêng từng mốc.",
    "syntheticLabel": "Dữ liệu Bảng 31.1 SGK tr.157, 2010–2024 theo phạm vi vùng trong bản 2026; diện tích gieo trồng nghìn ha, sản lượng triệu tấn. Đây không phải diện tích đất trồng lúa hoặc số liệu hiện trạng 2026.",
    "updatedAt": "2026-11-18",
    "sectionIds": [
      "geo12-b31-sgk2-t2",
      "geo12-b31-sgk2-t3"
    ],
    "exercise": {
      "table": {
        "title": "Diện tích gieo trồng và sản lượng lúa Đồng bằng sông Cửu Long",
        "columns": [
          "Năm",
          "Diện tích gieo trồng (nghìn ha)",
          "Sản lượng (triệu tấn)"
        ],
        "rows": [
          [
            "2010",
            "3 474,8",
            "19,3"
          ],
          [
            "2015",
            "3 778,6",
            "22,7"
          ],
          [
            "2020",
            "3 461,1",
            "21,0"
          ],
          [
            "2024",
            "3 319,6",
            "21,3"
          ]
        ]
      },
      "question": "So sánh 2024 với 2010, nhận xét nào đúng?",
      "options": [
        "Diện tích gieo trồng giảm nhưng sản lượng tăng; năng suất tính từ bảng tăng khoảng 55,5 lên 64,2 tạ/ha.",
        "Diện tích gieo trồng giảm chứng minh sản lượng bắt buộc giảm cùng tỉ lệ.",
        "Năng suất năm 2024 là 21,3/3 319,6 tạ/ha mà không cần đổi đơn vị.",
        "Cả diện tích và sản lượng đều tăng liên tục ở mọi mốc."
      ],
      "answer": 0,
      "explanation": "Năm 2010: 19,3 triệu tấn / 3 474,8 nghìn ha ≈5,55 tấn/ha, tức 55,5 tạ/ha. Năm 2024: 21,3/3 319,6 × 10 000≈64,2 tạ/ha. Diện tích giảm 155,2 nghìn ha, sản lượng tăng 2,0 triệu tấn giữa hai mốc; cả chuỗi có biến động. Kết quả tính từ số đã làm tròn, chưa tự xác định đóng góp của từng nguyên nhân."
    }
  },
  {
    "lessonId": "geo12-b32",
    "grade": 12,
    "kind": "evidence",
    "title": "Kịch bản và hai nhóm ứng phó",
    "lead": "Tách giả định tương lai khỏi quan trắc, rồi nối giải pháp với mục tiêu.",
    "syntheticLabel": "Tình huống và kịch bản giả định để luyện viết báo cáo; không phải dự báo riêng cho một tỉnh hoặc kết quả đo hiện tại. Khung hai phần theo SGK tr.162.",
    "updatedAt": "2026-11-18",
    "sectionIds": [
      "geo12-b32-sgk2-t1",
      "geo12-b32-sgk2-t2",
      "geo12-b32-sgk2-t3"
    ],
    "exercise": {
      "evidence": [
        "Nhóm dùng một kịch bản có điều kiện cho mùa khô năm 2040 để xem xét nguy cơ thiếu nước; chưa có số quan trắc năm 2040.",
        "Phương án trữ và phân phối nước an toàn nhằm giảm tổn thương do thiếu nước.",
        "Một quy trình tiết kiệm năng lượng, giảm phát thải khí nhà kính nhằm hạn chế nguyên nhân biến đổi khí hậu; kết quả thực hiện cần được đo kiểm."
      ],
      "question": "Cách trình bày nào đúng?",
      "options": [
        "Gọi kịch bản năm 2040 là thiệt hại đã xảy ra và bỏ mọi giả định của mô hình.",
        "Trữ nước là bằng chứng mọi nguyên nhân gây biến đổi khí hậu đã được loại bỏ.",
        "Ghi rõ điều kiện kịch bản; trữ nước hỗ trợ thích ứng, giảm phát thải hỗ trợ giảm nhẹ; cần đánh giá kết quả và điều kiện áp dụng.",
        "Có giải pháp giảm phát thải thì mọi rủi ro thiếu nước hiện tại tự biến mất."
      ],
      "answer": 2,
      "explanation": "Kịch bản tương lai là thông tin có điều kiện, khác quan trắc. Thích ứng giảm tổn thương trước tác động; giảm nhẹ hướng vào phát thải hoặc hấp thụ khí nhà kính. Hai nhóm bổ sung cho nhau, có thể có đồng lợi ích nhưng chưa đủ dữ kiện khẳng định hiệu quả thực tế hoặc áp dụng mọi nơi.",
      "notebook": {
        "title": "Phiếu báo cáo khí hậu ở đồng bằng",
        "fields": [
          {
            "label": "Phạm vi và tư liệu",
            "hint": "Ghi địa bàn, thời gian, cơ quan, nguồn; tách quan trắc, kịch bản và ví dụ giả định."
          },
          {
            "label": "Ảnh hưởng có bằng chứng",
            "hint": "Nêu tác động tới tự nhiên, sản xuất và sinh hoạt; giải thích cơ chế, điều kiện, các tác nhân liên quan."
          },
          {
            "label": "Giảm nhẹ và thích ứng",
            "hint": "Chọn giải pháp cho từng mục tiêu; giải thích cơ chế, yêu cầu đất–nước, vốn, kĩ năng và sinh kế."
          },
          {
            "label": "Kết luận và thông tin cần bổ sung",
            "hint": "Nêu điều đã được bằng chứng hỗ trợ, giả định còn phụ thuộc và dữ liệu cần để đánh giá hiệu quả."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo12-b33",
    "grade": 12,
    "kind": "evidence",
    "title": "Đọc hai đơn vị của dầu và khí",
    "lead": "So sánh đúng năm và đơn vị trước khi rút ra nhận xét về khai thác khoáng sản biển.",
    "sectionIds": [
      "geo12-b33-sgk2-t2",
      "geo12-b33-sgk2-t3"
    ],
    "syntheticLabel": "Dữ liệu thật từ bảng 33.2 SGK học sinh bản điện tử 2026, tr.167; sản lượng khai thác trên vùng biển nước ta, các năm 2010, 2015, 2020, 2024. Dầu thô: triệu tấn; khí tự nhiên: tỉ m³. Không phải dữ liệu năm 2026; bảng không cho trữ lượng hay nguyên nhân biến động.",
    "updatedAt": "2026-11-17",
    "prompt": "Đọc riêng từng hàng; có thể so sánh mức thay đổi tương đối nhưng không cộng các đại lượng khác đơn vị.",
    "hint": "So sánh 2024 với 2010 dùng 2010 làm mốc. Nhìn thêm 2015 để kiểm tra có giảm ở mọi mốc hay không.",
    "exercise": {
      "table": {
        "title": "Sản lượng dầu thô và khí tự nhiên khai thác trên vùng biển nước ta",
        "columns": [
          "Chỉ tiêu và đơn vị",
          "2010",
          "2015",
          "2020",
          "2024"
        ],
        "rows": [
          [
            "Dầu thô (triệu tấn)",
            "14,8",
            "16,9",
            "9,7",
            "8,1"
          ],
          [
            "Khí tự nhiên (tỉ m³)",
            "9,4",
            "10,7",
            "9,2",
            "6,4"
          ]
        ]
      },
      "evidence": [
        "Nguồn bảng: SGK tr.167, dẫn Niên giám thống kê Việt Nam các năm, Cục Thống kê.",
        "Bảng nêu sản lượng khai thác, không đo toàn bộ trữ lượng dầu khí; chưa đủ để xác định nguyên nhân giảm."
      ],
      "question": "Kết luận nào đúng theo dữ liệu và đơn vị của bảng?",
      "options": [
        "Năm 2024 tổng sản lượng dầu và khí là 14,5 triệu tấn vì 8,1 + 6,4 = 14,5.",
        "Sản lượng dầu thô và khí tự nhiên đều giảm ở mọi mốc từ 2010 đến 2024.",
        "So với 2010, năm 2024 dầu thô giảm 6,7 triệu tấn và khí tự nhiên giảm 3,0 tỉ m³; không cộng hai hàng để tính một tổng sản lượng.",
        "Sản lượng năm 2024 thấp hơn chứng minh toàn bộ trữ lượng dầu khí đã hết."
      ],
      "answer": 2,
      "explanation": "Dầu thô: 14,8−8,1=6,7 triệu tấn, giảm khoảng 45,3% so với 2010. Khí: 9,4−6,4=3,0 tỉ m³, giảm khoảng 31,9%. Không cộng triệu tấn với tỉ m³. Cả hai còn tăng từ 2010 đến 2015 nên không giảm ở mọi mốc. Bảng không cho trữ lượng hoặc bằng chứng về nguyên nhân biến động."
    }
  },
  {
    "lessonId": "geo12-b34",
    "grade": 12,
    "kind": "evidence",
    "title": "Chọn thông tin đúng cho báo cáo về Luật Biển",
    "lead": "Dùng điều luật để sửa một điểm dễ nhầm trước khi viết thông điệp tuyên truyền.",
    "sectionIds": [
      "geo12-b34-sgk2-t1",
      "geo12-b34-sgk2-t2",
      "geo12-b34-sgk2-t3"
    ],
    "syntheticLabel": "Bảng tóm lược kiến thức pháp lí, không phải bản đồ phân định. Nguồn: Luật Biển Việt Nam, bản hợp nhất 59/VBHN-VPQH năm 2025, Điều 9–18; UNCLOS 1982, Điều 55–57, 76–78. Giới hạn 200 hải lí là quy tắc chung của EEZ, không tự quyết định ranh giới ở nơi có vùng chồng lấn.",
    "updatedAt": "2026-11-17",
    "prompt": "Chọn một trong hai nội dung SGK; ví dụ hoạt động này phục vụ nội dung về Luật Biển Việt Nam.",
    "hint": "Tách vị trí, cách tính khoảng cách và chế độ quyền. Thềm lục địa gắn đáy biển/lòng đất dưới đáy biển.",
    "exercise": {
      "table": {
        "title": "Ba khái niệm dùng trong báo cáo",
        "columns": [
          "Khái niệm",
          "Thông tin cần giữ đúng"
        ],
        "rows": [
          [
            "Lãnh hải",
            "Rộng 12 hải lí tính từ đường cơ sở; thuộc chủ quyền, có chế độ đi qua không gây hại theo luật."
          ],
          [
            "EEZ",
            "Ngoài lãnh hải; tối đa 200 hải lí từ đường cơ sở theo UNCLOS; quyền chủ quyền, quyền tài phán theo quy định."
          ],
          [
            "Thềm lục địa",
            "Đáy biển và lòng đất dưới đáy biển ngoài lãnh hải; quyền đối với tài nguyên không đồng nhất với quy chế cột nước phía trên."
          ]
        ]
      },
      "evidence": [
        "Đã xem trực tiếp bản hợp nhất Luật Biển 2025 tr.4–6, đọc Điều 9–18.",
        "Đối chiếu bản văn UNCLOS chính thức tại legal.un.org: Điều 55–57 và 76–78. Báo cáo cần ghi điều/khoản, năm của văn bản và nguồn."
      ],
      "question": "Câu nào phù hợp để đưa vào báo cáo tuyên truyền về Luật Biển?",
      "options": [
        "EEZ được tính 200 hải lí từ bờ ngoài lãnh hải nên giới hạn luôn là 212 hải lí từ đường cơ sở.",
        "EEZ có giới hạn tối đa 200 hải lí từ đường cơ sở theo UNCLOS; quyền chủ quyền, quyền tài phán tại đây cần phân biệt với chủ quyền trong lãnh hải.",
        "Thềm lục địa chính là toàn bộ cột nước phía trên, có cùng chế độ pháp lí ở mọi nơi.",
        "Một sơ đồ khoảng cách tự vẽ đủ để quyết định chủ quyền đối với mọi đảo đang tranh chấp."
      ],
      "answer": 1,
      "explanation": "Điều 57 UNCLOS tính giới hạn tối đa 200 hải lí từ đường cơ sở dùng đo lãnh hải, không cộng thêm 12 hải lí. Điều 56 quy định quyền chủ quyền và quyền tài phán trong EEZ; Điều 76–78 phân biệt thềm lục địa với cột nước phía trên. Sơ đồ giản lược chỉ hỗ trợ học khái niệm, không thay quy định phân định hoặc chứng cứ chủ quyền đảo.",
      "notebook": {
        "title": "Phiếu báo cáo tuyên truyền biển, đảo",
        "fields": [
          {
            "label": "Nội dung và thông điệp",
            "hint": "Chọn chủ quyền ở Hoàng Sa, Trường Sa hoặc Luật Biển Việt Nam; nêu người nghe, câu hỏi và thông điệp cần làm rõ."
          },
          {
            "label": "Tư liệu và nguồn",
            "hint": "Ghi ít nhất hai tư liệu phù hợp: cơ quan/tác giả, tên, ngày, đường dẫn/nơi lưu giữ; với luật ghi điều/khoản, với ảnh ghi chú thích và quyền sử dụng."
          },
          {
            "label": "Luận điểm và dẫn chứng",
            "hint": "Nối mỗi luận điểm với bằng chứng; phân biệt chủ quyền, quyền chủ quyền, quyền tài phán; đánh dấu thông tin còn cần kiểm chứng."
          },
          {
            "label": "Báo cáo và trình bày",
            "hint": "Viết mở đầu–nội dung–kết thúc, nêu trách nhiệm phù hợp lứa tuổi; chọn minh hoạ có nguồn, dự kiến câu hỏi và nội dung cần sửa sau trình bày."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo12-b35",
    "grade": 12,
    "kind": "evidence",
    "title": "Tính mật độ trên cùng địa giới",
    "lead": "Kiểm tra địa giới và đơn vị trước khi đưa số liệu vào báo cáo địa phương.",
    "sectionIds": [
      "geo12-b35-sgk2-t1",
      "geo12-b35-sgk2-t2",
      "geo12-b35-sgk2-t3"
    ],
    "syntheticLabel": "Tình huống và toàn bộ số liệu giả định để luyện phương pháp; không phải tỉnh, thành phố thật. Hai phần A và B cùng thời điểm năm 2026, không chồng lấn, hợp thành tỉnh Minh Hải giả định. Dân số và diện tích trong bảng được quy về cùng phạm vi. Tên Minh Hải ở đây chỉ là tên giả định, không nói về đơn vị hành chính lịch sử.",
    "updatedAt": "2026-11-17",
    "prompt": "Mật độ bằng dân số chia diện tích. Khi hợp hai phần, cộng số dân và diện tích trước rồi mới chia.",
    "hint": "Không lấy trung bình cộng hai mật độ khi diện tích hai phần khác nhau; dân số một phần không đại diện toàn tỉnh.",
    "exercise": {
      "table": {
        "title": "Hai phần lãnh thổ của tỉnh Minh Hải giả định, cùng thời điểm 2026",
        "columns": [
          "Phần lãnh thổ giả định",
          "Diện tích (km²)",
          "Dân số (người)"
        ],
        "rows": [
          [
            "A",
            "2 000",
            "400 000"
          ],
          [
            "B",
            "3 000",
            "900 000"
          ]
        ]
      },
      "evidence": [
        "Cùng thời điểm, cùng quy ước thống kê, A và B hợp thành toàn tỉnh giả định; không ghép địa giới cũ và mới.",
        "Công thức mật độ: dân số/diện tích, đơn vị người/km². Bảng chưa có thu nhập, việc làm, môi trường hoặc mức sống."
      ],
      "question": "Nhận xét nào đủ căn cứ cho báo cáo trong tình huống giả định?",
      "options": [
        "Mật độ toàn tỉnh là 250 người/km² vì lấy trung bình cộng 200 và 300.",
        "Dân số phần A là 400 000 người nên có thể ghi đó là dân số toàn tỉnh.",
        "Mật độ cao hơn ở B đủ chứng minh thu nhập và chất lượng sống của mọi cư dân B cao hơn A.",
        "Mật độ toàn tỉnh là 260 người/km²; cần thêm nguồn để đánh giá việc làm và chất lượng sống."
      ],
      "answer": 3,
      "explanation": "Tổng dân số: 400 000+900 000=1 300 000 người. Tổng diện tích: 2 000+3 000=5 000 km². Mật độ: 1 300 000/5 000=260 người/km². Trung bình cộng 200 và 300 không phù hợp vì diện tích hai phần khác nhau. Mật độ không trực tiếp cho biết thu nhập, việc làm hay chất lượng sống; báo cáo cần thêm bằng chứng và ghi rõ dữ liệu đang là giả định.",
      "notebook": {
        "title": "Phiếu báo cáo địa lí địa phương",
        "fields": [
          {
            "label": "Chủ đề, câu hỏi và phạm vi",
            "hint": "Chọn một trong bốn chủ đề SGK; ghi tỉnh/thành phố, mốc địa giới, thời gian và một câu hỏi cụ thể."
          },
          {
            "label": "Tư liệu và cách thu thập",
            "hint": "Ghi cơ quan, tên tài liệu, ngày/kì, đường dẫn, chỉ tiêu, đơn vị, địa giới; nếu quan sát, nêu địa điểm, ngày và cách chọn điểm."
          },
          {
            "label": "Đặc điểm và tác động",
            "hint": "Dùng bảng/bản đồ/biểu đồ có nguồn; trình bày đặc điểm nổi bật → ảnh hưởng tới phát triển; tính toán đúng mẫu số và cùng phạm vi."
          },
          {
            "label": "Vấn đề, hướng phát triển và giới hạn",
            "hint": "Nêu vấn đề có bằng chứng, đề xuất phù hợp, phân biệt mục tiêu với kết quả; ghi điều còn thiếu và phạm vi được phép kết luận."
          }
        ]
      }
    }
  }
];
