import type { VisualLessonSpec, VisualExercise } from '../types/visualLearning';

export const GRADE_12_U56_U58_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    "lessonId": "geo12-b01",
    "grade": 12,
    "kind": "evidence",
    "title": "Cùng là biển, quyền có giống nhau?",
    "lead": "Đọc hai vị trí trong tình huống giả định rồi phân biệt chế độ pháp lí.",
    "sectionIds": [
      "geo12-b01-sgk2-t1"
    ],
    "syntheticLabel": "Tình huống giả định, đã cho sẵn vùng hợp pháp của P/Q; không phải bản đồ, phép phân định hoặc dữ liệu toạ độ thực.",
    "updatedAt": "2026-11-17",
    "exercise": {
      "table": {
        "title": "Hai điểm giả định, không có chồng lấn trong tình huống",
        "columns": [
          "Điểm",
          "Vị trí được đề cho"
        ],
        "rows": [
          [
            "P",
            "Trong lãnh hải, cách đường cơ sở 10 hải lí"
          ],
          [
            "Q",
            "Trong vùng đặc quyền kinh tế, cách đường cơ sở 50 hải lí"
          ]
        ]
      },
      "question": "Kết luận nào phù hợp với hai vùng đã cho?",
      "options": [
        "Cả P và Q đều có chế độ chủ quyền như đất liền.",
        "P thuộc vùng có chủ quyền; Q có quyền chủ quyền/quyền tài phán theo quy định, không phải chủ quyền toàn bộ vùng trời phía trên.",
        "Q thuộc nội thuỷ vì ở trong 200 hải lí.",
        "Ranh giới ngoài EEZ luôn là 212 hải lí từ đường cơ sở."
      ],
      "answer": 1,
      "explanation": "P nằm trong lãnh hải theo giả định nên thuộc chủ quyền phù hợp quy định; Q trong EEZ có chế độ riêng, có quyền hợp pháp của quốc gia khác. Giới hạn 200 hải lí tính từ đường cơ sở, không cộng thêm 12. Vị trí và vùng đã được cho sẵn, không dùng bài này để phân định vùng biển thực."
    }
  },
  {
    "lessonId": "geo12-b02",
    "grade": 12,
    "kind": "evidence",
    "title": "Cùng hướng đông bắc, có cùng loại gió?",
    "lead": "Đọc nguồn gốc và đường đi, không đoán loại gió chỉ từ một mũi tên.",
    "sectionIds": [
      "geo12-b02-sgk2-t1"
    ],
    "syntheticLabel": "Bảng khái quát cơ chế theo SGK, không là dự báo thời tiết hoặc lịch cố định cho từng ngày.",
    "updatedAt": "2026-11-17",
    "exercise": {
      "table": {
        "title": "Hai mô tả khái quát cần phân biệt",
        "columns": [
          "Mô tả",
          "Nguồn/đường đi"
        ],
        "rows": [
          [
            "A",
            "Đợt khí lạnh từ Xi-bia xuống miền Bắc, có hướng đông bắc"
          ],
          [
            "B",
            "Tín phong bán cầu Bắc hướng đông bắc, chiếm ưu thế phía nam Bạch Mã vào mùa đông"
          ]
        ]
      },
      "question": "Nhận xét nào tránh nhầm lẫn giữa A và B?",
      "options": [
        "Cùng hướng nên luôn cùng nguồn gốc và tính chất.",
        "B là gió mùa Đông Bắc rất lạnh ở toàn Nam Bộ.",
        "Phân biệt gió mùa Đông Bắc với Tín phong; đường đi qua biển hoặc núi còn làm đổi tác động.",
        "Tín phong chỉ tồn tại những ngày có đợt khí lạnh."
      ],
      "answer": 2,
      "explanation": "Nguồn gốc và hoàn lưu khác nhau dù có thể cùng hướng. Gió mùa Đông Bắc tác động theo đợt ở miền Bắc; Tín phong hoạt động quanh năm. Đường đi, biển và hướng sườn làm khác ẩm/mưa; không dùng hướng gió riêng lẻ để kết luận thời tiết chính xác."
    }
  },
  {
    "lessonId": "geo12-b03",
    "grade": 12,
    "kind": "evidence",
    "title": "Đọc ngưỡng đai cao đúng phạm vi",
    "lead": "So sánh các khoảng trung bình trong SGK thay vì chọn một độ cao cứng cho cả nước.",
    "sectionIds": [
      "geo12-b03-sgk2-t1"
    ],
    "syntheticLabel": "Khái quát SGK tr.20; ngưỡng đai cao là trung bình, thay đổi theo nơi và hướng sườn, không phải quan trắc của hai trạm.",
    "updatedAt": "2026-11-17",
    "exercise": {
      "table": {
        "title": "Giới hạn trên trung bình của đai nhiệt đới gió mùa theo SGK (m)",
        "columns": [
          "Khu vực",
          "Khoảng độ cao"
        ],
        "rows": [
          [
            "Miền Bắc",
            "600–700"
          ],
          [
            "Miền Nam",
            "900–1000"
          ]
        ]
      },
      "question": "Cách đọc nào đúng với bảng?",
      "options": [
        "Mọi nơi đúng 700 m đều đổi đai giống nhau.",
        "Miền Nam có ngưỡng đai nhiệt đới thấp hơn miền Bắc.",
        "Giới hạn trên trung bình ở miền Nam cao hơn; chưa thể chỉ từ bảng tính khí hậu chính xác của một sườn núi.",
        "Mọi núi Việt Nam đều có đủ ba đai cao."
      ],
      "answer": 2,
      "explanation": "Miền Nam có nền nhiệt cao hơn nên giới hạn trên trung bình của đai nhiệt đới cao hơn. Các khoảng không cho nhiệt độ từng trạm hoặc đường ranh chi tiết; độ cao, vĩ độ và hướng sườn cần được xét cùng nhau. Chỉ núi đủ cao mới có đai từ 2600 m."
    }
  },
  {
    "lessonId": "geo12-b04",
    "grade": 12,
    "kind": "evidence",
    "title": "Chọn bằng chứng cho báo cáo khí hậu",
    "lead": "Kiểm tra tính tương thích của tư liệu trước khi viết nhận xét.",
    "sectionIds": [
      "geo12-b04-sgk2-t1",
      "geo12-b04-sgk2-t2",
      "geo12-b04-sgk2-t3"
    ],
    "syntheticLabel": "Ba bộ tư liệu giả định để luyện chọn phương pháp; không gán số liệu đo cho các trạm Việt Nam.",
    "updatedAt": "2026-11-17",
    "exercise": {
      "table": {
        "title": "Ba lựa chọn tư liệu giả định",
        "columns": [
          "Bộ",
          "Nội dung"
        ],
        "rows": [
          [
            "A",
            "Một ngày nắng ở trạm Bắc và một ngày mưa ở trạm Nam"
          ],
          [
            "B",
            "Nhiệt độ/mưa cùng thời kì 30 năm, cùng chỉ tiêu và đơn vị, có vị trí/độ cao hai trạm"
          ],
          [
            "C",
            "Trung bình năm ở một trạm và dự báo một tuần ở trạm kia"
          ]
        ]
      },
      "question": "Bộ nào thích hợp hơn để so sánh khí hậu bắc–nam?",
      "options": [
        "Bộ A vì một ngày đại diện được khí hậu.",
        "Bộ B; vẫn cần xét độ cao, vị trí và hoàn lưu khi giải thích.",
        "Bộ C vì dữ liệu gần hôm nay nhất luôn so sánh được.",
        "Cả ba bộ đều chứng minh vĩ độ là nguyên nhân duy nhất."
      ],
      "answer": 1,
      "explanation": "B tương thích về thời kì, chỉ tiêu và đơn vị; thông tin địa điểm giúp kiểm tra ảnh hưởng khác. So sánh mô tả chưa tự loại trừ mọi nguyên nhân. Một ngày thời tiết hoặc dự báo một tuần không thay khí hậu nhiều năm.",
      "notebook": {
        "title": "Phiếu bốn ô cho báo cáo — ghi nháp hoặc viết trong vở",
        "fields": [
          {
            "label": "Đề tài và phạm vi",
            "hint": "Chọn thành phần tự nhiên, hướng bắc–nam hoặc độ cao, địa điểm so sánh."
          },
          {
            "label": "Nguồn và bằng chứng",
            "hint": "Tên tư liệu, nơi công bố, trang/URL, thời kì, chỉ tiêu, đơn vị."
          },
          {
            "label": "Biểu hiện và nguyên nhân",
            "hint": "Nêu khác biệt có bằng chứng; giải thích và chỉ rõ yếu tố còn thiếu."
          },
          {
            "label": "Ý nghĩa và giới hạn",
            "hint": "Một ứng dụng, điều chưa kết luận được và nguồn tham khảo cuối báo cáo."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo12-b05",
    "grade": 12,
    "kind": "evidence",
    "title": "Rừng tăng diện tích, điều gì chưa thể kết luận?",
    "lead": "Tách rừng tự nhiên và rừng trồng trước khi nhận xét tổng.",
    "sectionIds": [
      "geo12-b05-sgk2-t1"
    ],
    "syntheticLabel": "Số liệu lịch sử từ Bảng 5 SGK, nguồn Niên giám các năm; không phải thống kê 2026 hoặc thước đo trực tiếp chất lượng/đa dạng rừng.",
    "updatedAt": "2026-11-17",
    "exercise": {
      "table": {
        "title": "Diện tích rừng theo Bảng 5 SGK (triệu ha)",
        "columns": [
          "Loại",
          "2010",
          "2024"
        ],
        "rows": [
          [
            "Tổng diện tích",
            "13,4",
            "14,9"
          ],
          [
            "Rừng tự nhiên",
            "10,3",
            "10,1"
          ],
          [
            "Rừng trồng",
            "3,1",
            "4,8"
          ]
        ]
      },
      "question": "Nhận xét nào đúng từ hai mốc trong bảng?",
      "options": [
        "Tổng tăng 1,5 triệu ha nên mọi loại rừng đều tăng.",
        "Rừng tự nhiên tăng 1,7 triệu ha.",
        "Tổng tăng 1,5; rừng tự nhiên giảm 0,2; bảng chưa chứng minh đa dạng sinh học tăng.",
        "Tổng tăng 1,5 nên trữ lượng gỗ tăng chính xác 1,5 triệu m³."
      ],
      "answer": 2,
      "explanation": "14,9−13,4=1,5;10,1−10,3=−0,2;4,8−3,1=1,7 triệu ha. Phần rừng trồng tăng bù phần tự nhiên giảm. Đơn vị ha đo diện tích, không đo m³ gỗ, thành phần loài hoặc chất lượng; cần bảo vệ cả diện tích lẫn hệ sinh thái."
    }
  },
  {
    "lessonId": "geo12-b06",
    "grade": 12,
    "kind": "evidence",
    "title": "Chọn lời kêu gọi có căn cứ",
    "lead": "Dùng hiện trạng đã kiểm tra để đề xuất một việc cộng đồng có thể làm.",
    "sectionIds": [
      "geo12-b06-sgk2-t1",
      "geo12-b06-sgk2-t3"
    ],
    "syntheticLabel": "Tình huống giả định tại một trường, không phải kết quả khảo sát trường thật hoặc mức tiết kiệm đã đo.",
    "updatedAt": "2026-11-17",
    "prompt": "Tách quan sát, nguyên nhân được xác nhận và hành động đề xuất.",
    "hint": "Thông tin đủ để kêu gọi báo sửa vòi; chưa đủ để kết luận ô nhiễm hay lượng nước chắc chắn tiết kiệm.",
    "exercise": {
      "evidence": [
        "Nhóm học sinh quan sát từ khu vực được phép và ghi nhận 2 vòi rửa tay đang nhỏ giọt sau khi đã khoá.",
        "Người phụ trách xác nhận có thể tiếp nhận báo hỏng và kiểm tra sửa chữa.",
        "Chưa đo lượng nước rò, chưa có số liệu chất lượng nước hoặc tổng nước dùng trước–sau."
      ],
      "question": "Thông điệp nào bám bằng chứng và đề nghị hành động rõ nhất?",
      "options": [
        "Trường chắc chắn mất một nửa nước mỗi ngày nên mọi người ngừng dùng nước.",
        "Nước đã ô nhiễm vì có 2 vòi nhỏ giọt.",
        "Hãy báo vị trí vòi rò cho người phụ trách, khoá vòi sau dùng và theo dõi việc sửa.",
        "Chỉ cần tăng lượt xem áp phích là chứng minh trường đã tiết kiệm nước."
      ],
      "answer": 2,
      "explanation": "Quan sát xác nhận vòi rò và có người tiếp nhận báo hỏng nên lời kêu gọi báo vị trí, dùng nước vừa đủ và theo dõi sửa là cụ thể, khả thi. Chưa có phép đo để kết luận tỉ lệ nước mất hay ô nhiễm; lượt xem chỉ đo tiếp cận. Khi viết đoạn tuyên truyền, nối hiện trạng với hành động và người thực hiện.",
      "notebook": {
        "title": "Đề cương thông điệp của em",
        "fields": [
          {
            "label": "Vấn đề và người đọc",
            "hint": "Chọn một tài nguyên hoặc vấn đề môi trường ở địa phương, nêu ai cần đọc."
          },
          {
            "label": "Bằng chứng và nguồn",
            "hint": "Ghi điều đã kiểm tra, nơi, thời điểm, nguồn; phân biệt quan sát với kết luận."
          },
          {
            "label": "Nguyên nhân và hành động",
            "hint": "Nêu nguyên nhân có căn cứ hoặc điều còn thiếu; đề xuất ai làm gì, ở đâu."
          },
          {
            "label": "Đoạn văn và cách theo dõi",
            "hint": "Viết thông điệp ngắn, rõ lời kêu gọi; chọn dấu hiệu hành động có thể kiểm tra."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo12-b07",
    "grade": 12,
    "kind": "evidence",
    "title": "Dân số vàng có đi cùng già hoá?",
    "lead": "Đọc ba nhóm tuổi trước khi kết luận về nguồn nhân lực và nhu cầu chăm sóc.",
    "sectionIds": [
      "geo12-b07-sgk2-t1",
      "geo12-b07-sgk2-t2"
    ],
    "syntheticLabel": "Dữ liệu bảng 7 SGK tr 35, Việt Nam năm 1999 và 2024, đơn vị% tổng dân số từng năm; dùng đúng nhóm tuổi, không suy ra số người hoặc lực lượng lao động.",
    "updatedAt": "2026-11-17",
    "prompt": "Cộng các nhóm để kiểm 100%; chênh lệch tỉ trọng dùng điểm phần trăm.",
    "hint": "Già hoá xét sự tăng tỉ trọng tuổi cao; nhóm 15–64 vẫn có thể chiếm phần lớn.",
    "exercise": {
      "table": {
        "title": "Cơ cấu dân số theo nhóm tuổi theo SGK",
        "columns": [
          "Nhóm tuổi",
          "1999 (%)",
          "2024 (%)"
        ],
        "rows": [
          [
            "Dưới 15 tuổi",
            "33,1",
            "23,3"
          ],
          [
            "15–64 tuổi",
            "61,1",
            "67,4"
          ],
          [
            "Từ 65 tuổi trở lên",
            "5,8",
            "9,3"
          ]
        ]
      },
      "evidence": [
        "Tổng ba nhóm ở mỗi năm bằng 100%.",
        "Chỉ tiêu là nhóm tuổi của dân số; chưa cung cấp tình trạng việc làm, năng suất hoặc tổng dân cùng thời điểm."
      ],
      "question": "Kết luận nào được bảng hỗ trợ?",
      "options": [
        "Năm 2024 nhóm 15–64 tuổi còn lớn, trong khi tỉ trọng 65+ tăng 3,5 điểm phần trăm so 1999; cơ hội nhân lực đi cùng yêu cầu thích ứng già hoá.",
        "Tỉ trọng 65+ tăng 3,5% nên mọi người cao tuổi đều đã có việc làm.",
        "67,4% dân số chắc chắn đang có việc làm và năng suất cao.",
        "Số người dưới 15 tuổi chắc chắn giảm 9,8 triệu người."
      ],
      "answer": 0,
      "explanation": "9,3−5,8=3,5 điểm phần trăm; nhóm 15–64 tuổi năm 2024 chiếm 67,4%, vẫn là nhóm lớn. Hai điều cùng đúng nên cơ hội về cơ cấu tuổi và nhu cầu thích ứng già hoá có thể cùng tồn tại. Bảng cơ cấu tuổi không cho lực lượng lao động, năng suất hay số người từng nhóm; muốn tính quy mô phải có tổng dân đúng thời điểm."
    }
  },
  {
    "lessonId": "geo12-b08",
    "grade": 12,
    "kind": "evidence",
    "title": "Chuyển dịch tỉ trọng chưa cho số người",
    "lead": "Tách cơ cấu lao động theo ngành với quy mô lao động và cơ cấu GDP.",
    "sectionIds": [
      "geo12-b08-sgk2-t2"
    ],
    "syntheticLabel": "Dữ liệu bảng 8.2 SGK tr 41, lao động có việc làm của Việt Nam năm 2010 và 2024; đơn vị% lao động có việc làm từng năm. Không dùng tổng lực lượng lao động thay tổng người có việc.",
    "updatedAt": "2026-11-17",
    "prompt": "Đọc đúng mẫu số; so chênh lệch bằng điểm phần trăm.",
    "hint": "Muốn tính số người của một ngành cần tổng lao động có việc làm cùng năm.",
    "exercise": {
      "table": {
        "title": "Cơ cấu lao động có việc làm theo ngành trong SGK",
        "columns": [
          "Nhóm ngành",
          "2010 (%)",
          "2024 (%)"
        ],
        "rows": [
          [
            "Nông nghiệp, lâm nghiệp và thuỷ sản",
            "49,5",
            "26,4"
          ],
          [
            "Công nghiệp và xây dựng",
            "20,9",
            "33,4"
          ],
          [
            "Dịch vụ",
            "29,6",
            "40,2"
          ]
        ]
      },
      "evidence": [
        "Bảng không có tổng lao động có việc làm và không có giá trịGDP.",
        "Mỗi cột tổng bằng 100%; tỉ trọng mô tả phần trong tổng của chính năm ấy."
      ],
      "question": "Nhận xét nào đúng và không vượt dữ kiện?",
      "options": [
        "Tỉ trọng nông–lâm–thuỷ sản giảm nên số người giảm đúng 23,1 triệu.",
        "Dịch vụ có tỉ trọng lao động 40,2% nên đóng gópGDP cũng 40,2%.",
        "Lấy 52,9 triệu lực lượng lao động nhân 26,4% sẽ luôn cho chính xác số người đang làm nông–lâm–thuỷ sản.",
        "Tỉ trọng nông–lâm–thuỷ sản giảm 23,1 điểm phần trăm; muốn kết luận số người cần tổng lao động có việc làm cùng năm."
      ],
      "answer": 3,
      "explanation": "49,5−26,4=23,1 điểm phần trăm. Tỉ trọng giảm chưa xác định số người khi chưa có mẫu số từng năm. Lực lượng lao động gồm cả người thất nghiệp nên không thay trực tiếp tổng lao động có việc làm; cơ cấu lao động cũng không cho cơ cấuGDP hay năng suất."
    }
  },
  {
    "lessonId": "geo12-b09",
    "grade": 12,
    "kind": "evidence",
    "title": "Đọc hai thước đo đô thị hoá",
    "lead": "Số dân thành thị và tỉ lệ dân thành thị trả lời hai câu hỏi khác nhau.",
    "sectionIds": [
      "geo12-b09-sgk2-t1",
      "geo12-b09-sgk2-t2"
    ],
    "syntheticLabel": "Dữ liệu bảng 9 SGK tr 43: dân thành thị Việt Nam năm 2010 và 2024, triệu người và% tổng dân số. Chênh lệch tính từ số làm tròn của bảng; không xác định riêng phần tăng do di cư.",
    "updatedAt": "2026-11-17",
    "prompt": "Tính riêng chênh số người và chênh tỉ lệ, giữ đơn vị.",
    "hint": "Phần trăm trong tổng khác điểm phần trăm thay đổi; chưa có các thành phần tăng dân.",
    "exercise": {
      "table": {
        "title": "Dân thành thị theo SGK",
        "columns": [
          "Chỉ tiêu",
          "2010",
          "2024"
        ],
        "rows": [
          [
            "Số dân thành thị (triệu người)",
            "26,5",
            "39,0"
          ],
          [
            "Tỉ lệ trong tổng dân số (%)",
            "30,4",
            "38,5"
          ]
        ]
      },
      "evidence": [
        "Chưa có số liệu sinh, chết, di cư hoặc thay đổi phân loại đô thị.",
        "Dân cư tập trung hơn làm tăng nhu cầu nhà ở, giao thông, cấp thoát nước và dịch vụ."
      ],
      "question": "Nhận xét nào phù hợp?",
      "options": [
        "Tỉ lệ tăng 8,1% nên dân thành thị tăng đúng 8,1 triệu người.",
        "Dân thành thị tăng 12,5 triệu người và tỉ lệ tăng 8,1 điểm phần trăm; cần thêm dữ liệu để tách vai trò di cư.",
        "Toàn bộ 12,5 triệu người tăng thêm chắc chắn là người nhập cư.",
        "Bảng chứng minh mọi hạ tầng đô thị đã đáp ứng đủ nhu cầu."
      ],
      "answer": 1,
      "explanation": "39,0−26,5=12,5 triệu người;38,5−30,4=8,1 điểm phần trăm. Hai chỉ tiêu dùng đơn vị khác nhau. Không thể chia phần tăng cho di cư, tăng tự nhiên hay thay đổi phân loại khi thiếu dữ liệu; bảng cũng chưa đánh giá chất lượng dịch vụ. Có thể giải thích vì sao phải chuẩn bị hạ tầng khi dân cư tập trung."
    }
  },
  {
    "lessonId": "geo12-b10",
    "grade": 12,
    "kind": "evidence",
    "title": "Kiểm tra tư liệu trước khi viết báo cáo",
    "lead": "Chọn nguồn cho đúng chỉ tiêu, thời điểm và phạm vi; kết luận theo điều dữ kiện thực sự cho biết.",
    "sectionIds": [
      "geo12-b10-sgk2-t2",
      "geo12-b10-sgk2-t3"
    ],
    "syntheticLabel": "Bộ thẻ tư liệu giả định để luyện quy trình. Các số thực trên thẻA/B dẫn đúng NSO 2024, thẻC mô tả một tình huống hình ảnh tự đặt; không phải kết quả nghiên cứu một đô thị cụ thể.",
    "updatedAt": "2026-11-17",
    "prompt": "Xác định mỗi tư liệu đo điều gì trước khi đặt chung vào một phép tính hoặc nhận xét.",
    "hint": "Dân số trung bình năm và dân số tại ngày điều tra là hai loại số liệu; một ảnh chỉ minh hoạ nơi, thời điểm của ảnh.",
    "exercise": {
      "table": {
        "title": "Ba thẻ tư liệu được đề nghị dùng",
        "columns": [
          "Thẻ",
          "Thông tin",
          "Giới hạn"
        ],
        "rows": [
          [
            "A",
            "NSO:101,3 triệu dân số trung bình năm 2024; thành thị 39,0 triệu và 38,5%",
            "Cùng chuỗi trung bình năm; số làm tròn"
          ],
          [
            "B",
            "NSO:101.112.656 người tại 0 giờ 01/04/2024",
            "Số dân thời điểm điều tra; không phải trung bình năm"
          ],
          [
            "C",
            "Ảnh tự đặt: một công viên trong một khu đô thị",
            "Chưa có thông tin toàn đô thị hay đo chất lượng không khí"
          ]
        ]
      },
      "question": "Cách xử lí nào đúng trước khi viết?",
      "options": [
        "Giữ riêngA vàB theo loại số liệu; dùngC làm minh hoạ có giới hạn, rồi tìm thêm bằng chứng cho câu hỏi báo cáo.",
        "Lấy 39,0 triệu củaA chia tổng dân củaB rồi gọi là tỉ lệ trung bình năm chính xác.",
        "TrừA vớiB để gọi là mức tăng dân số cả năm 2024.",
        "DùngC để kết luận tất cả đô thị Việt Nam đều xanh và không ô nhiễm."
      ],
      "answer": 0,
      "explanation": "A dùng khái niệm trung bình năm, B là một thời điểm, nên không ghép tử/mẫu hoặc trừ hai số rồi gán thành mức tăng cả năm. C chỉ là hình minh hoạ cho nơi, lúc được mô tả; chưa đánh giá toàn đô thị. Lập bảng tư liệu theo câu hỏi, ghi thời điểm và phạm vi, bổ sung chứng cứ rồi mới kết luận.",
      "notebook": {
        "title": "Hồ sơ báo cáo dân cư",
        "fields": [
          {
            "label": "Chủ đề và câu hỏi",
            "hint": "Chọn chiến lược dân số, nghề mới hoặc đô thị xanh/thông minh; viết câu hỏi vừa sức."
          },
          {
            "label": "Đề cương",
            "hint": "Nêu giới thiệu, ba ý chính và kết luận dự kiến gắn câu hỏi."
          },
          {
            "label": "Nguồn và xử lí tư liệu",
            "hint": "Ghi ít nhất hai tài liệu, năm/thời điểm, đơn vị, đối tượng, địa giới; kiểm tra điều kiện so sánh."
          },
          {
            "label": "Kết luận và điều còn thiếu",
            "hint": "Viết nhận xét có dẫn chứng, đề xuất của em và thông tin cần tìm trước khi khẳng định thêm."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo12-b12",
    "grade": 12,
    "kind": "evidence",
    "title": "Năng suất tăng khi diện tích giữ nguyên",
    "lead": "Dùng đúng diện tích thu hoạch, đơn vị và phạm vi trước khi giải thích sản lượng.",
    "sectionIds": [
      "geo12-b12-sgk2-t2",
      "geo12-b12-sgk2-t3"
    ],
    "syntheticLabel": "Toàn bộ số liệu, tên vụ trong hoạt động là giả định, không đại diện Việt Nam hoặc vùng thực. Cùng một cây hằng năm; diện tích thu hoạch, sản lượng đều cùng phạm vi mỗi vụ; không có dữkiện giá/chi phí.",
    "updatedAt": "2026-11-17",
    "prompt": "Năng suất thu hoạch=sản lượng/diện tích thu hoạch.",
    "hint": "Đổi 1 tấn=10 tạ; so thay đổi năng suất với cùng mẫu số gốc.",
    "exercise": {
      "table": {
        "title": "Hai vụ tại một mô hình giả định",
        "columns": [
          "Vụ giả định",
          "Diện tích thu hoạch(ha)",
          "Sản lượng(tấn)"
        ],
        "rows": [
          [
            "A",
            "100",
            "500"
          ],
          [
            "B",
            "100",
            "600"
          ]
        ]
      },
      "evidence": [
        "Diện tích của hai vụ bằng nhau; đây là năng suất thu hoạch, không lấy diện tích đất tự nhiên làm mẫu số.",
        "Bảng chưa có giá bán, chi phí hoặc lượng bán được."
      ],
      "question": "Kết luận nào đủ căn cứ?",
      "options": [
        "Năng suất vụB là 6 tấn/ha, cao hơn vụA 20%; bảng chưa đủ kết luận lợi nhuận tăng.",
        "Sản lượng vụB tăng hoàn toàn do diện tích tăng.",
        "Năng suất vụB là 600 tấn/ha.",
        "VụB có doanh thu và lợi nhuận đều chắc chắn tăng 20%."
      ],
      "answer": 0,
      "explanation": "A:500/100=5 tấn/ha; B:600/100=6 tấn/ha=60 tạ/ha. Mức tăng=(6−5)/5 × 100=20%. Vì diện tích đều 100 ha, sản lượng tăng gắn với sản lượng bình quân/ha tăng trong bảng; bảng không tách nguyên nhân công nghệ, thời tiết hay giống. Không có giá/chi phí nên chưa tính doanh thu hoặc lợi nhuận."
    }
  },
  {
    "lessonId": "geo12-b13",
    "grade": 12,
    "kind": "evidence",
    "title": "Sản lượng thuỷ sản và tỉ trọng nuôi trồng",
    "lead": "Tách biến động tuyệt đối của khai thác khỏi chuyển dịch cơ cấu sản lượng.",
    "sectionIds": [
      "geo12-b13-sgk2-t2"
    ],
    "syntheticLabel": "Dữ liệu lịch sử Bảng 13.2 SGK tr.65, Việt Nam 2010/2024, nghìn tấn; SGK dẫn Niên giám thống kê. Chỉ xét sản lượng, không thay cho cơ cấu giá trị sản xuất hoặc đánh giá nguồn lợi.",
    "updatedAt": "2026-11-17",
    "prompt": "Tỉ trọng nuôi trồng=sản lượng nuôi trồng/tổng cùng năm× 100.",
    "hint": "So tỉ trọng bằng điểm phần trăm; so sản lượng bằng nghìn tấn.",
    "exercise": {
      "table": {
        "title": "Sản lượng thuỷ sản theo Bảng 13.2 SGK(nghìn tấn)",
        "columns": [
          "Chỉ tiêu",
          "2010",
          "2024"
        ],
        "rows": [
          [
            "Tổng số",
            "5 204,5",
            "9 656,3"
          ],
          [
            "Khai thác",
            "2 472,2",
            "3 838,7"
          ],
          [
            "Nuôi trồng",
            "2 732,3",
            "5 817,6"
          ]
        ]
      },
      "evidence": [
        "Hai bộ phận cộng thành tổng trong mỗi năm.",
        "Sản lượng khai thác 2020 theo bảng là 3 896,5 nghìn tấn; dođó 2024 không cao hơn mọi mốc trước."
      ],
      "question": "Nhận xét nào đúng?",
      "options": [
        "Nuôi trồng giảm sản lượng vì khai thác vẫn chiếm một phần của tổng.",
        "Năm 2024 nuôi trồng chiếm khoảng 39,8% tổng sản lượng.",
        "Khai thác tăng tỉ trọng nên nuôi trồng phải giảm tỉ trọng.",
        "Nuôi trồng tăng từ khoảng 52,5% lên 60,2%; khai thác tăng sản lượng so 2010 nhưng giảm tỉ trọng."
      ],
      "answer": 3,
      "explanation": "2010:2732,3/5204,5 × 100≈52,5%;2024:5817,6/9656,3 × 100≈60,2%, tăng khoảng 7,75 điểm phần trăm (tính từ số chưa làm tròn). Khai thác tăng 1366,5 nghìn tấn so 2010 nhưng phần trong tổng giảm. Cả hai bộ phận tăng không có nghĩa tỉ trọng cả hai cùng tăng; bảng chưa chứng minh nguồn lợi hay môi trường đều tốt hơn."
    }
  },
  {
    "lessonId": "geo12-b14",
    "grade": 12,
    "kind": "evidence",
    "title": "Một sản phẩm, ba vai trò trong không gian",
    "lead": "Nhận biết đơn vị sản xuất, khu ứng dụng công nghệ và vùng chuyên canh từ bằng chứng.",
    "sectionIds": [
      "geo12-b14-sgk2-t1",
      "geo12-b14-sgk2-t2",
      "geo12-b14-sgk2-t3"
    ],
    "syntheticLabel": "Ba mô tả dưới đây là tình huống giả định để so hình thức tổ chức; không phải xác nhận pháp lí hay danh sách cơ sở Việt Nam.",
    "updatedAt": "2026-11-17",
    "prompt": "Tìm dấu hiệu tổ chức và phạm vi của mỗi mô tả.",
    "hint": "Một vùng chuyên canh cóthể gồm nhiều trang trại và cơ sở hỗtrợ công nghệ.",
    "exercise": {
      "table": {
        "title": "Ba mô tả giả định",
        "columns": [
          "Mô tả",
          "Bằng chứng"
        ],
        "rows": [
          [
            "A",
            "Một chủ tổ chức nguồn lực tập trung, sản xuất quả hàng hoá và liên kết tiêu thụ."
          ],
          [
            "B",
            "Một khu tập trung ứng dụng thành tựu nghiên cứu, thử nghiệm và chuyển giao công nghệ nông nghiệp."
          ],
          [
            "C",
            "Một vùng gồm nhiều cơ sở, tập trung cây quả có lợi thế sinh thái và thị trường, gắn nhà máy chế biến."
          ]
        ]
      },
      "evidence": [
        "A mô tả cấpđơn vị sản xuất; B nhấn chức năng công nghệ; C nhấn sựtập trung sản phẩm trên vùng."
      ],
      "question": "Cách ghép nào phù hợp các dấu hiệu?",
      "options": [
        "A=vùng chuyên canh; B=trang trại; C=khu công nghệ cao.",
        "A=khu công nghệ cao; B=vùng chuyên canh; C=trang trại.",
        "A=trang trại; B=khu nông nghiệp công nghệ cao; C=vùng chuyên canh.",
        "Cả A, B, C đều là cùng một trang trại vì cùng làm nông nghiệp."
      ],
      "answer": 2,
      "explanation": "A có chủ tổ chức nguồn lực và sản xuất hàng hoá, phù hợp dấu hiệu trang trại; B tập trung ứng dụng, chuyển giao công nghệ; C tập trung sản phẩm lợi thế ở quy mô vùng gắn chế biến. Ba hình thức cóthể liên kết và cùng tồn tại trong một chuỗi; mô tả giả định chưa thay hồ sơ thành lập hoặc công nhận thực tế."
    }
  },
  {
    "lessonId": "geo12-b15",
    "grade": 12,
    "kind": "evidence",
    "title": "Biểu đồ tròn phải giữ cả quy mô và cơ cấu",
    "lead": "Tính bán kính từ tổng, tỉ trọng từ từng bộ phận rồi viết nhận xét có giới hạn.",
    "sectionIds": [
      "geo12-b15-sgk2-t1",
      "geo12-b15-sgk2-t2"
    ],
    "syntheticLabel": "Bảng 15 SGK tr.69, Việt Nam 2010/2024, nghìn tỉ đồng, SGK dẫn Cục Thống kê. Bảng không nêu hệ giá ngay cạnh; gọi là giá trị theo bảng, chưa suy tăng trưởng thực. Bán kính 2 cm là lựa chọn quy ước để vẽ, không phải số liệu thống kê.",
    "updatedAt": "2026-11-17",
    "prompt": "R 2024/R 2010=√(tổng 2024/tổng 2010).",
    "hint": "Diện tích hình tròn, không phải bán kính, tỉ lệ với tổng giá trị.",
    "exercise": {
      "table": {
        "title": "Giátrị sản xuất nông, lâm, thuỷ sản theo Bảng 15(nghìn tỉ đồng)",
        "columns": [
          "Ngành",
          "2010",
          "2024"
        ],
        "rows": [
          [
            "Tổng số",
            "876,0",
            "2 762,8"
          ],
          [
            "Nông nghiệp",
            "675,4",
            "2 056,4"
          ],
          [
            "Lâm nghiệp",
            "22,8",
            "81,7"
          ],
          [
            "Thuỷ sản",
            "177,8",
            "624,7"
          ]
        ]
      },
      "evidence": [
        "Tổng 2024/tổng 2010≈3,154; tỉ số bán kính≈1,776.",
        "Tỉ trọng nông nghiệp≈77,1%→74,4%, dù giá trị ngành trong bảng tăng."
      ],
      "question": "Nếu chọn bán kính 2010=2 cm, cách làm nào đúng?",
      "options": [
        "Bán kính 2024≈6,31 cm, vì bán kính phải tăng đúng 3,154 lần.",
        "Bán kính 2024≈3,55 cm; nông nghiệp giảm tỉ trọng nhưng tăng giá trị theo bảng.",
        "Giữ hai bán kính 2 cm là đã thể hiện đủ quy mô và cơ cấu.",
        "Vẽ năm 2024 nhỏhơn vì tỉ trọng nông nghiệp giảm."
      ],
      "answer": 1,
      "explanation": "r 2024=2 ×√(2762,8/876,0)≈3,55 cm. Tỉ trọng nông nghiệp:675,4/876 × 100≈77,1%;2056,4/2762,8 × 100≈74,4%. Giátrị ngành vẫn tăng, nên giảm tỉ trọng không phải giảm giá trị. Chỉ gọi tổng giá trị trong bảng gấp≈3,15 lần; để gọi tăng trưởng thực cần xác định hệ giá và dữ liệu giá so sánh.",
      "notebook": {
        "title": "Phiếu báo cáo và biểu đồ của em",
        "fields": [
          {
            "label": "Vai trò và dẫn chứng",
            "hint": "Nêu một vai trò với ngành kinh tế khác, một với xã hội, một với nông thôn; dẫn nguồn/năm của ví dụ."
          },
          {
            "label": "Bảng xử lí và mẫu số",
            "hint": "Ghi tỉ trọng từng ngành hai năm; mẫu số là tổng cùng năm, đơn vị%; giữ số chưa làm tròn để tính."
          },
          {
            "label": "Cách vẽ và quy ước",
            "hint": "Ghi bán kính 2010=2 cm, 2024≈3,55 cm, góc=tỉ trọng× 3,6°; tên, chú giải, năm, đơn vị, nguồn."
          },
          {
            "label": "Nhận xét, giải thích và giới hạn",
            "hint": "So tổng rồi cơ cấu; phân biệt điểm phần trăm với lần; bảng chưa đủ suy tăng trưởng thực hoặc tách đóng góp từng nguyên nhân."
          }
        ]
      }
    }
  }
];

export const GRADE_12_GDP_EXERCISE: VisualExercise = {
  "table": {
    "title": "Cơ cấuGDP Việt Nam theo Hình 11 SGK (% GDP từng năm)",
    "columns": [
      "Thành phần",
      "2010 (%)",
      "2024 (%)"
    ],
    "rows": [
      [
        "Nông nghiệp, lâm nghiệp và thuỷ sản",
        "15,4",
        "11,9"
      ],
      [
        "Công nghiệp và xây dựng",
        "33,0",
        "37,6"
      ],
      [
        "Dịch vụ",
        "40,6",
        "42,4"
      ],
      [
        "Thuế sản phẩm trừ trợ cấp sản phẩm",
        "11,0",
        "8,1"
      ]
    ]
  },
  "evidence": [
    "Thuế sản phẩm trừ trợ cấp sản phẩm được giữ riêng; ba nhóm ngành không phải toàn bộ 100% GDP trong bảng.",
    "Tỉ trọng GDP không phải tốc độ tăng trưởng hay tỉ lệ lao động."
  ],
  "question": "Nhận xét nào đúng theo bảng?",
  "options": [
    "Gộp 8,1% thuế vào dịch vụ để dịch vụ thành 50,5% GDP.",
    "Dịchvụ tăng 1,8 điểm phần trăm; năm 2024 ba nhóm ngành cộng 91,9%, thêm 8,1% thuế ròng đủ 100%.",
    "Nông, lâm, thuỷ sản giảm 3,5 điểm phần trăm nên giá trị tuyệt đối bắt buộc giảm 3,5%.",
    "Bỏ hàng thuế nhưng vẫn coi ba nhóm ngành với số gốc là 100% GDP."
  ],
  "answer": 1,
  "explanation": "42,4−40,6=1,8 điểm phần trăm. Năm 2024:11,9+37,6+42,4=91,9%; cộng 8,1% thuế sản phẩm trừ trợ cấp sản phẩm được 100%. Cơ cấu chưa cho quy mô tổng để suy giá trị tuyệt đối từng ngành, và không cho tăng trưởng thực. Không gộp thuế vào dịch vụ hoặc tự chuẩn hoá ba ngành mà vẫn gọi là cơ cấu GDP gốc."
};

export const GRADE_12_GDP_EXERCISE_NOTE = " Mô hình phía trên dùng ba nhóm ngành giả định. Bài tập phía dưới dùng bốn thành phần GDP lịch sử theo Hình 11 SGK, giữ hàng thuế riêng; hai bộ dữ liệu độc lập.";
