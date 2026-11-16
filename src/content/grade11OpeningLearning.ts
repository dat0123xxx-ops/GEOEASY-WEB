import type { VisualExercise, VisualLessonSpec } from '../types/visualLearning';

export const GRADE_11_CHAIN_EXERCISE: VisualExercise = {
  "table": {
    "title": "Một kỳ cung ứng giả định",
    "columns": [
      "Nguồn",
      "Số linh kiện dự kiến",
      "Số giao trong kỳ khi N gián đoạn"
    ],
    "rows": [
      [
        "M",
        "60",
        "60"
      ],
      [
        "N",
        "40",
        "0"
      ],
      [
        "Nhu cầu kỳ này",
        "100",
        "Cần đối chiếu"
      ]
    ]
  },
  "question": "Cách nhận xét nào đúng về kỳ cung ứng trong bảng?",
  "options": [
    "Doanh nghiệp nhận 60/100, còn thiếu 40 linh kiện; đa dạng nguồn cần xét chất lượng, năng lực và chi phí, chưa bảo đảm lợi nhuận.",
    "Doanh nghiệp chắc chắn nhận đủ 100 vì bảng kế hoạch ghi 100.",
    "Thiếu 40 linh kiện chứng minh mọi công đoạn ở mọi nước sẽ dừng hoàn toàn.",
    "Chỉ cần ghi tên một nhà cung ứng mới là chắc chắn tổng chi phí giảm."
  ],
  "answer": 0,
  "explanation": "Thực giao 60+0=60, đạt 60% nhu cầu 100, còn thiếu 40. Kế hoạch khác thực giao; tác động tới lắp ráp còn phụ thuộc tồn kho, thời gian và khả năng thay thế. Tìm nguồn bổ sung có thể giảm phụ thuộc nhưng cần kiểm năng lực, chất lượng và chi phí; bảng chưa cho phép tính lợi nhuận."
};

export const GRADE_11_CHAIN_LIMIT = "Bảng cung ứng dưới đây là bài toán giả định độc lập với lược đồ các công đoạn đang xem; đổi công đoạn hoặc thử gián đoạn trên lược đồ không thay số trong bảng. Kế hoạch cần 100 linh kiện cùng loại, nguồn M giao 60 và nguồn N dự kiến 40; giả sử các linh kiện đã đạt cùng yêu cầu chất lượng. Không có giá hoặc chi phí.";

export const GRADE_11_OPENING_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    "lessonId": "geo11-b01",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Tổng thu nhập lớn hơn, bình quân có cao hơn?",
    "lead": "Đọc đúng đơn vị và mẫu số trước khi so hai nền kinh tế giả định.",
    "sectionIds": [
      "geo11-b01-sgk2-t1",
      "geo11-b01-sgk2-t2"
    ],
    "syntheticLabel": "Hai nền kinh tế R/S giả định trong cùng năm N, GNI cùng phương pháp và đơn vị tỷ USD; dân số triệu người. HDI được cho riêng để đọc, không tính từ ba cột này và không phải dữ liệu quốc gia thật.",
    "exercise": {
      "table": {
        "title": "Quy mô, dân số và HDI · giả định",
        "columns": [
          "Nền kinh tế",
          "GNI (tỷ USD)",
          "Dân số (triệu người)",
          "HDI đã cho"
        ],
        "rows": [
          [
            "R",
            "600",
            "30",
            "0,81"
          ],
          [
            "S",
            "900",
            "90",
            "0,73"
          ]
        ]
      },
      "question": "Kết luận nào tính đúng và giữ phạm vi dữ kiện?",
      "options": [
        "S có tổng GNI lớn hơn nên bình quân chắc chắn cao hơn R.",
        "R và S có GNI/người bằng nhau vì đều là số bình quân.",
        "R khoảng 20 000 USD/người, S khoảng 10 000; HDI đã cho khác nhau, chưa biết phân phối thu nhập trong từng nền kinh tế.",
        "HDI có thể lấy trực tiếp GNI chia dân số rồi cộng thành 100%."
      ],
      "answer": 2,
      "explanation": "R:600 tỷ/30 triệu=20 000 USD/người; S:900 tỷ/90 triệu=10 000 USD/người. Tổng S lớn hơn nhưng bình quân thấp hơn. HDI là chỉ số tổng hợp đã được cho, không tự tính từ riêng GNI và dân số. Các số bình quân và HDI chưa cho đầy đủ bất bình đẳng hoặc thu nhập của từng người."
    }
  },
  {
    "lessonId": "geo11-b03",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Cơ hội giảm thuế và bằng chứng còn thiếu",
    "lead": "Tính một khoản thay đổi có điều kiện trước khi viết kết luận báo cáo.",
    "sectionIds": [
      "geo11-b03-sgk2-t1",
      "geo11-b03-sgk2-t2",
      "geo11-b03-sgk2-t3"
    ],
    "syntheticLabel": "Tình huống giả định: cùng lô hàng có trị giá tính thuế 1 tỷ đồng, giữ mọi điều kiện tính thuế như nhau; thuế nhập khẩu từ 4% xuống 2% theo giả thiết. Chưa cho giá bán, doanh số, chi phí đạt tiêu chuẩn hoặc lợi nhuận. Không là thuế suất thực của một hiệp định hay mặt hàng.",
    "exercise": {
      "table": {
        "title": "Hai mức thuế cho cùng trị giá giả định",
        "columns": [
          "Trường hợp",
          "Trị giá tính thuế (tỷ đồng)",
          "Thuế suất"
        ],
        "rows": [
          [
            "Trước thay đổi",
            "1",
            "4%"
          ],
          [
            "Sau thay đổi",
            "1",
            "2%"
          ]
        ]
      },
      "question": "Luận điểm nào phù hợp để đưa vào báo cáo?",
      "options": [
        "Mọi doanh nghiệp chắc chắn tăng lợi nhuận 20 triệu đồng vì giảm một khoản thuế.",
        "Khoản thuế mô hình giảm từ 40 xuống 20 triệu đồng, là cơ hội; cần thêm năng lực, tiêu chuẩn, thị trường và chi phí để đánh giá kết quả.",
        "Thuế giảm 2 điểm phần trăm nghĩa là giảm đúng 2 đồng cho mọi lô hàng.",
        "Có hiệp định thì mọi yêu cầu chất lượng và thủ tục đều biến mất."
      ],
      "answer": 1,
      "explanation": "1 tỷ đồng×4%=40 triệu;×2%=20 triệu; khoản thuế giả định giảm 20 triệu đồng. Đây là một điều kiện thuận lợi, chưa biết lợi nhuận hoặc xuất khẩu có tăng vì còn thiếu giá, cầu, năng lực và chi phí khác. Báo cáo cần tách dữ kiện tính được, cơ chế có thể tác động và kết quả chưa đủ bằng chứng."
    }
  },
  {
    "lessonId": "geo11-b04",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Nối năng lượng, nước và lương thực",
    "lead": "Theo một tình huống gián đoạn để chọn cách khảo sát và phối hợp.",
    "sectionIds": [
      "geo11-b04-sgk2-t1",
      "geo11-b04-sgk2-t2"
    ],
    "syntheticLabel": "Tình huống giả định ở lưu vực chung của hai lãnh thổ; chỉ mô tả một số quan hệ, chưa có lưu lượng, trữ lượng, nhu cầu, chi phí hay dữ liệu thiên tai thực. Không là dự báo hoặc khuyến cáo vận hành một công trình.",
    "exercise": {
      "table": {
        "title": "Chuỗi tác động giả định",
        "columns": [
          "Khâu",
          "Thông tin được cho"
        ],
        "rows": [
          [
            "Năng lượng",
            "Cấp điện cho trạm bơm bị gián đoạn"
          ],
          [
            "Nguồn nước",
            "Nước cấp sinh hoạt và tưới có thể giảm trong thời gian bơm ngừng"
          ],
          [
            "Lương thực",
            "Một số vùng trồng cần nước đúng thời kỳ sinh trưởng"
          ],
          [
            "Hợp tác",
            "Hai lãnh thổ cùng sử dụng nguồn nước lưu vực"
          ]
        ]
      },
      "question": "Hướng giải thích và kiểm tra nào phù hợp?",
      "options": [
        "Cứ xây thêm bơm là giải quyết mọi vấn đề nguồn nước, không cần xét điện hoặc chất lượng.",
        "Chỉ cần quan tâm số lượng thực phẩm, không cần khả năng người dân tiếp cận.",
        "Bảng đã xác định chính xác mức thiếu nước và thiệt hại mùa vụ.",
        "An ninh năng lượng–nước–lương thực liên hệ; cần dữ liệu nguồn/nhu cầu/chất lượng, phương án cấp điện và phối hợp lưu vực trước khi chọn giải pháp."
      ],
      "answer": 3,
      "explanation": "Bơm phụ thuộc điện, nguồn nước lại liên quan sinh hoạt và sản xuất nên rủi ro có thể lan giữa các lĩnh vực. Khảo sát cần lượng/chất lượng, khả năng tiếp cận, thời gian gián đoạn và điều kiện vùng sử dụng. Vì hai lãnh thổ dùng nguồn chung, chia sẻ thông tin và phối hợp cần đi cùng giải pháp trong từng nơi; bảng không cho dự báo mức thiệt hại."
    }
  },
  {
    "lessonId": "geo11-b05",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Từ dữ liệu tưới đến chỉ tiêu kiểm chứng",
    "lead": "Tách lượng nước tổng với nước trên một tấn sản phẩm, rồi nêu giới hạn của ví dụ.",
    "sectionIds": [
      "geo11-b05-sgk2-t1",
      "geo11-b05-sgk2-t2",
      "geo11-b05-sgk2-t3",
      "geo11-b05-sgk2-t4"
    ],
    "syntheticLabel": "Hai phương án A/B giả định trên cùng diện tích, giống và kỳ sản xuất; trong mô hình giữ điều kiện khác giống nhau, B dùng phân tích dữ liệu độ ẩm để điều chỉnh tưới. Nước và sản lượng đều là số đặt; chưa có chi phí thiết bị, công lao động, chất lượng hoặc giá bán. Không phải khuyến cáo tưới cho nông trại thật.",
    "exercise": {
      "table": {
        "title": "Hai phương án trong mô hình giả định",
        "columns": [
          "Phương án",
          "Nước tưới (m³)",
          "Sản lượng (tấn)"
        ],
        "rows": [
          [
            "A: quy trình trước",
            "5000",
            "10"
          ],
          [
            "B: điều chỉnh theo dữ liệu",
            "4400",
            "11"
          ]
        ]
      },
      "question": "Nhận xét nào dùng đúng chỉ tiêu và giữ giới hạn?",
      "options": [
        "Nước trên tấn giảm từ 500 xuống 400 m³/tấn, tức 20%; tổng nước giảm 12%. Ví dụ minh hoạ áp dụng tri thức, chưa đủ tính lợi nhuận.",
        "Tổng nước giảm 20% vì mọi chỉ tiêu phải giảm bằng cùng một tỉ lệ.",
        "B có thiết bị nên mọi nơi dùng cảm biến đều đạt cùng sản lượng và lợi nhuận.",
        "Chỉ cần đếm số máy, không cần kiểm tra dữ liệu hoặc quyết định tưới."
      ],
      "answer": 0,
      "explanation": "A:5000/10=500 m³/tấn; B:4400/11=400 m³/tấn. Mức giảm trên tấn=(500−400)/500×100=20%; tổng nước giảm(5000−4400)/5000×100=12%. Trong ví dụ, dữ liệu được xử lí để thay quyết định, kỹ năng và kiểm chứng kết quả mới thể hiện vai trò tri thức. Chưa có chi phí/giá/chất lượng nên không tính lợi nhuận hoặc suy mức tiết kiệm cho mọi nơi.",
      "notebook": {
        "title": "Phiếu chuẩn bị báo cáo kinh tế tri thức",
        "fields": [
          {
            "label": "Câu hỏi và khái niệm",
            "hint": "Chọn một hoạt động; nêu tri thức được tạo, chia sẻ và áp dụng ở khâu nào, khác việc chỉ có thiết bị."
          },
          {
            "label": "Đặc điểm và biểu hiện",
            "hint": "Liên hệ năm ý SGK: tri thức tạo giá trị, khoa học–công nghệ, lao động trí tuệ/học tập, sở hữu trí tuệ, mạng toàn cầu; chọn biểu hiện có bằng chứng."
          },
          {
            "label": "Nguồn và phép kiểm tra",
            "hint": "Ghi tác giả/cơ quan, tên, năm/URL, phạm vi; phân biệt dữ liệu thật với giả định, tính chỉ tiêu đúng đơn vị/mẫu số."
          },
          {
            "label": "Cấu trúc báo cáo và giới hạn",
            "hint": "Viết khái niệm → đặc điểm → biểu hiện vào vở; nối dẫn chứng với cơ chế, nêu điều chưa đủ để kết luận hiệu quả/lợi nhuận."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo11-b06",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Hai nhóm tuổi, hai chiều thay đổi",
    "lead": "Đọc hai mốc lịch sử để phân biệt tỉ trọng nhóm tuổi với số người.",
    "sectionIds": [
      "geo11-b06-sgk2-t3"
    ],
    "syntheticLabel": "Dữ liệu chọn từ bảng 6.1 SGK tr.28 về Mỹ La tinh, năm 2000/2020, đơn vị%. Các nhóm là độ tuổi thống kê, khác số người có việc làm; không phải cơ cấu hiện tại.",
    "exercise": {
      "table": {
        "title": "Cơ cấu tuổi Mỹ La tinh · bảng 6.1 SGK, %",
        "columns": [
          "Nhóm tuổi",
          "2000 (%)",
          "2020 (%)"
        ],
        "rows": [
          [
            "Dưới 15",
            "32,2",
            "23,9"
          ],
          [
            "15–64",
            "62,1",
            "67,2"
          ],
          [
            "65 tuổi trở lên",
            "5,7",
            "8,9"
          ]
        ]
      },
      "question": "Kết luận nào đúng với hai mốc trong bảng?",
      "options": [
        "Nhóm 65+ tăng 3,2 điểm phần trăm; nhóm 15–64 tăng 5,1 điểm, nhưng chưa biết bao nhiêu người có việc làm.",
        "Nhóm 65+ tăng đúng 3,2 triệu người vì 8,9−5,7=3,2.",
        "67,2% người 15–64 nghĩa là toàn bộ nhóm này đều có việc làm.",
        "Dưới 15 giảm tỉ trọng nên số người của nhóm ấy nhất thiết giảm cùng tỉ lệ."
      ],
      "answer": 0,
      "explanation": "65+:8,9−5,7=3,2 điểm phần trăm;15–64:67,2−62,1=5,1 điểm. Mỗi năm ba nhóm cộng 100%, nhưng bảng chưa cho tổng dân số để tính thay đổi số người. Tuổi làm việc về thống kê khác tình trạng có việc làm và tuổi lao động pháp lí."
    }
  },
  {
    "lessonId": "geo11-b07",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Cơ cấu có cả hàng thuế sản phẩm",
    "lead": "Giữ đủ các bộ phận trước khi so tỉ trọng dịch vụ.",
    "sectionIds": [
      "geo11-b07-sgk2-t1",
      "geo11-b07-sgk2-t2"
    ],
    "syntheticLabel": "Trích hình 7.1 SGK tr.31, cơ cấu GDP Mỹ La tinh 1990/2020, đơn vị%. Hình có hàng thuế sản phẩm trừ trợ cấp sản phẩm; đây là dữ liệu lịch sử, không phải cơ cấu hiện tại hoặc lượng sản phẩm.",
    "exercise": {
      "table": {
        "title": "Bốn bộ phận cơ cấu GDP · hình 7.1 SGK, %",
        "columns": [
          "Bộ phận",
          "1990 (%)",
          "2020 (%)"
        ],
        "rows": [
          [
            "Nông–lâm–thuỷ sản",
            "8,2",
            "6,5"
          ],
          [
            "Công nghiệp–xây dựng",
            "32,4",
            "28,3"
          ],
          [
            "Dịch vụ",
            "54,8",
            "60,3"
          ],
          [
            "Thuế sản phẩm trừ trợ cấp",
            "4,6",
            "4,9"
          ]
        ]
      },
      "question": "Cách nhận xét nào đúng mẫu số và phép tính?",
      "options": [
        "Dịch vụ tăng 5,5 triệu USD và mọi ngành còn lại đều giảm sản lượng.",
        "Dịch vụ tăng 5,5 điểm phần trăm; giữ cả hàng thuế-trợ cấp để tổng cơ cấu mỗi năm bằng 100%.",
        "Ba ngành năm 2020 cộng 100% nên có thể bỏ hàng thuế-trợ cấp mà không đổi phạm vi.",
        "Dịch vụ 60,3% nghĩa là 60,3% người dân có cùng thu nhập."
      ],
      "answer": 1,
      "explanation": "60,3−54,8=5,5 điểm phần trăm. Năm 2020 ba ngành chỉ 6,5+28,3+60,3=95,1%; cộng 4,9% thuế-trợ cấp mới 100%. Đây là cơ cấu GDP, không phải số người, giá trị tiền hoặc bằng chứng ngành giảm giá trị tuyệt đối."
    }
  },
  {
    "lessonId": "geo11-b08",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Ba ngành cộng được bao nhiêu phần trăm?",
    "lead": "Kiểm tra phạm vi bảng cơ cấu trước khi đưa vào báo cáo Bra-xin.",
    "sectionIds": [
      "geo11-b08-sgk2-t3",
      "geo11-b08-sgk2-t4"
    ],
    "syntheticLabel": "Dữ kiện bảng 8.2 SGK tr.36, Bra-xin năm 2020, %. Giữ đủ hàng thuế sản phẩm trừ trợ cấp; các hàng GDP khác thu nhập hoặc doanh thu của từng người.",
    "exercise": {
      "table": {
        "title": "Cơ cấu GDP Bra-xin 2020 · bảng 8.2 SGK, %",
        "columns": [
          "Bộ phận",
          "Tỉ trọng (%)"
        ],
        "rows": [
          [
            "Nông–lâm–thuỷ sản",
            "5,9"
          ],
          [
            "Công nghiệp–xây dựng",
            "17,7"
          ],
          [
            "Dịch vụ",
            "62,8"
          ],
          [
            "Thuế sản phẩm trừ trợ cấp",
            "13,6"
          ]
        ]
      },
      "question": "Cách dùng bảng nào đúng trong báo cáo?",
      "options": [
        "Ba ngành cộng 86,4% nên phải tự sửa dịch vụ thành 76,4%.",
        "Bảng chứng minh mỗi người Bra-xin nhận 62,8% GDP.",
        "Ba ngành cộng 86,4%; cộng 13,6% thuế-trợ cấp thành 100%, giữ chú thích và không tự đổi số.",
        "Bảng GDP đủ chứng minh không còn vấn đề nhà ở hoặc chênh lệch thu nhập."
      ],
      "answer": 2,
      "explanation": "5,9+17,7+62,8=86,4%;86,4+13,6=100%. Không tự phân bổ lại hàng thuế-trợ cấp hoặc ghi tổng ba ngành là 100% khi vẫn dùng mẫu số GDP gốc. Cơ cấu mô tả các bộ phận của GDP năm 2020, không đo phân phối thu nhập hay mọi điều kiện xã hội.",
      "notebook": {
        "title": "Phiếu chuẩn bị báo cáo Bra-xin",
        "fields": [
          {
            "label": "Câu hỏi và thời kỳ",
            "hint": "Chọn vấn đề kinh tế cùng một vấn đề xã hội; ghi phạm vi Bra-xin, thời kỳ và điều cần tìm hiểu."
          },
          {
            "label": "Tư liệu và phép xử lí",
            "hint": "Ghi cơ quan/tên/URL/ngày đọc, năm, đơn vị, cơ sở giá; giữ đủ hàng cơ cấu và tính đúng số so sánh."
          },
          {
            "label": "Đề cương và minh chứng",
            "hint": "Khái quát→kinh tế/ngành/phân bố→vấn đề xã hội→kết luận; chọn bảng hoặc biểu đồ tự vẽ vào vở."
          },
          {
            "label": "Kết luận và giới hạn",
            "hint": "Nêu một kết quả, một vấn đề và bằng chứng; ghi điều số liệu chưa cho biết, không dùng dữ liệu cũ như hiện tại."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo11-b09",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Một năm, nhiều phạm vi liên kết",
    "lead": "Đọc cùng mốc 2021 nhưng không dùng một danh sách thay tất cả cơ chế.",
    "sectionIds": [
      "geo11-b09-sgk2-t1",
      "geo11-b09-sgk2-t3"
    ],
    "syntheticLabel": "Hai số lấy từ SGK tr.37/42, năm 2021: EU 27 thành viên và khu vực đồng euro 19 nước. Đây là mốc lịch sử; bảng không cung cấp danh sách Schengen hoặc số thành viên hiện tại.",
    "exercise": {
      "table": {
        "title": "Hai cơ chế theo SGK năm 2021",
        "columns": [
          "Cơ chế",
          "Số nước trong SGK 2021"
        ],
        "rows": [
          [
            "EU",
            "27"
          ],
          [
            "Khu vực sử dụng đồng euro",
            "19"
          ]
        ]
      },
      "question": "Nhận xét nào giữ đúng phạm vi và điều kiện?",
      "options": [
        "EU, euro và Schengen luôn là ba tên cho cùng một danh sách.",
        "Chỉ 19 nước EU mới có bất kì quyền trao đổi hàng hoá nào.",
        "Số 27 và 19 trong SGK được dùng nguyên cho mọi năm về sau.",
        "EU và euro có phạm vi khác nhau năm 2021; thị trường chung có bốn quyền lưu chuyển theo quy tắc, chưa xác định danh sách Schengen từ bảng."
      ],
      "answer": 3,
      "explanation": "27 khác 19 phản ánh hai phạm vi tham gia khác nhau ở mốc 2021. Thị trường chung dựa trên hàng hoá, dịch vụ, vốn, con người; quyền lưu chuyển theo quy tắc không đồng nghĩa mọi thủ tục đều bỏ. Schengen là cơ chế riêng, cần nguồn/danh sách theo năm; không suy từ hai con số hoặc dùng chúng làm số hiện tại."
    }
  },
  {
    "lessonId": "geo11-b10",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Giá trị tăng, tỉ trọng có thể giảm",
    "lead": "So riêng quy mô sản xuất công nghiệp và phần đóng góp của Đức trong EU.",
    "sectionIds": [
      "geo11-b10-sgk2-t3",
      "geo11-b10-sgk2-t4"
    ],
    "syntheticLabel": "Trích bảng 10 SGK tr.44 cho Đức, năm 2000/2021. Một hàng là tỉ USD, một hàng là% trong công nghiệp EU; không phải chỉ số sản xuất đã điều chỉnh giá hoặc doanh thu của cùng doanh nghiệp.",
    "exercise": {
      "table": {
        "title": "Hai chỉ tiêu công nghiệp Đức · bảng 10 SGK",
        "columns": [
          "Chỉ tiêu",
          "2000",
          "2021"
        ],
        "rows": [
          [
            "Giá trị sản xuất (tỉ USD)",
            "539,8",
            "1123,8"
          ],
          [
            "Đóng góp trong công nghiệp EU (%)",
            "29,3",
            "28,6"
          ]
        ]
      },
      "question": "Kết quả nào phân biệt đúng quy mô và tỉ trọng?",
      "options": [
        "Giá trị tăng 584 tỉ USD, tỉ trọng giảm 0,7 điểm phần trăm; chưa từ hai mốc kết luận tăng đều hoặc tăng sản lượng thực cùng mức.",
        "Tỉ trọng giảm 0,7 điểm nên giá trị sản xuất nhất thiết giảm 584 tỉ USD.",
        "Giá trị 1123,8 nghĩa là công nghiệp Đức chiếm 1123,8% EU.",
        "Hai năm cho biết mọi doanh nghiệp ở mọi vùng đều có kết quả giống nhau."
      ],
      "answer": 0,
      "explanation": "1123,8−539,8=584,0 tỉ USD;28,6−29,3=−0,7 điểm phần trăm. Tổng EU có thể thay đổi nhanh hơn nên hai kết quả không mâu thuẫn. Số USD chịu cơ sở giá/quy đổi; hai mốc không mô tả từng năm, trung tâm hoặc doanh nghiệp, không thay chỉ số sản xuất thực."
    }
  },
  {
    "lessonId": "geo11-b11",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Đúng nhóm tuổi, đúng mức thay đổi",
    "lead": "So sánh số năm đi học trung bình và kiểm phạm vi trước khi kết luận.",
    "sectionIds": [
      "geo11-b11-sgk2-t3"
    ],
    "syntheticLabel": "Dữ kiện lịch sử trích bảng 11.2 SGK tr 52, nhóm từ 25 tuổi trở lên, đơn vị năm; chọn ba quốc gia và hai mốc 2000/2020. Không là số liệu toàn bộ dân số hoặc của năm hiện tại.",
    "exercise": {
      "table": {
        "title": "Số năm đi học trung bình của người 25+ · SGK, năm",
        "columns": [
          "Quốc gia",
          "2000 (năm)",
          "2020 (năm)"
        ],
        "rows": [
          [
            "Lào",
            "3,9",
            "5,4"
          ],
          [
            "Xin-ga-po",
            "9,2",
            "11,9"
          ],
          [
            "Việt Nam",
            "5,6",
            "8,4"
          ]
        ]
      },
      "question": "Nhận xét nào đúng về cả mức thay đổi và phạm vi của bảng?",
      "options": [
        "Việt Nam tăng 2,8 năm, Xin-ga-po 2,7 năm, Lào 1,5 năm; đó là mức chênh trung bình của nhóm 25+, chưa đại diện mọi cá nhân.",
        "Việt Nam tăng 2,8% vì 8,4−5,6=2,8.",
        "Mọi người ở ba nước đều học đúng 11,9 năm vào 2020.",
        "Bảng đo tỉ lệ gia tăng dân số và dự báo số dân hiện tại."
      ],
      "answer": 0,
      "explanation": "Lấy 2020−2000: Việt Nam 8,4−5,6=2,8 năm; Xin-ga-po 11,9−9,2=2,7 năm; Lào 5,4−3,9=1,5 năm. Đơn vị là năm học, không phải % hoặc điểm phần trăm. Mức chênh của trung bình nhóm 25+ không cho số năm của từng người, cũng không thay một chỉ số dân số hoặc thu nhập."
    }
  },
  {
    "lessonId": "geo11-b12",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Giảm hao hụt, chưa chốt lợi nhuận",
    "lead": "Tính sản phẩm còn lại trong hai phương án bảo quản giả định.",
    "sectionIds": [
      "geo11-b12-sgk2-t2"
    ],
    "syntheticLabel": "Hai phương án giả định cho cùng 100 tấn quả thu hoạch, cùng loại và kỳ. Bảng chỉ xét khối lượng hao hụt; không có giá bán, chi phí kho lạnh/vận tải hoặc năng lượng. Không phải thống kê của một quốc gia thực.",
    "exercise": {
      "table": {
        "title": "Hai phương án sau thu hoạch · giả định, tấn",
        "columns": [
          "Phương án",
          "Thu hoạch (tấn)",
          "Hao hụt (tấn)"
        ],
        "rows": [
          [
            "A",
            "100",
            "15"
          ],
          [
            "B",
            "100",
            "6"
          ]
        ]
      },
      "question": "Kết quả nào đúng và giữ giới hạn dữ kiện?",
      "options": [
        "A còn 115 tấn vì cộng phần hư hỏng.",
        "B còn 94 tấn, nhiều hơn A 9 tấn; hao hụt giảm 60%, chưa đủ kết luận lợi nhuận cao hơn.",
        "B hao hụt 6 tấn nên mọi tác động môi trường giảm đúng 6%.",
        "Có kho lạnh nghĩa là không còn cần thị trường hoặc vận tải."
      ],
      "answer": 1,
      "explanation": "A còn 100−15=85 tấn; B còn 100−6=94 tấn, hơn 9 tấn. Hao hụt giảm(15−6)/15 × 100=60%. Bảng minh hoạ vai trò bảo quản/logistics nhưng không cho doanh thu, chi phí và tác động khác, nên chưa xếp hạng lợi nhuận hoặc bền vững. Sản phẩm còn lại cũng chưa chắc đã bán hết."
    }
  },
  {
    "lessonId": "geo11-b13",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Đặt số thành viên vào đúng mốc",
    "lead": "Đọc các giai đoạn để chú thích một bộ dữ liệu lịch sử.",
    "sectionIds": [
      "geo11-b13-sgk2-t1",
      "geo11-b13-sgk2-t2"
    ],
    "syntheticLabel": "Bảng đối chiếu mốc SGK 2021/2022 với sự kiện kết nạp 26/10/2025 được xác nhận bởi Chính phủ Timor-Leste. Đây là các giai đoạn lịch sử khác nhau; không dùng số thành viên để tự cộng thêm GDP hoặc dân số từ dữ liệu khác kỳ.",
    "exercise": {
      "table": {
        "title": "Ba mốc của quá trình mở rộng ASEAN",
        "columns": [
          "Mốc",
          "Thông tin đối chiếu"
        ],
        "rows": [
          [
            "2021 trong SGK",
            "10 trong 11 quốc gia Đông Nam Á là thành viên"
          ],
          [
            "11/11/2022 trong SGK",
            "Đồng ý về nguyên tắc kết nạp Đông Ti-mo"
          ],
          [
            "26/10/2025",
            "Timor-Leste gia nhập đầy đủ, thành viên thứ 11"
          ]
        ]
      },
      "question": "Khi dùng bảng kinh tế theo phạm vi ASEAN năm 2021, cách chú thích nào phù hợp?",
      "options": [
        "Thay chữ 10 bằng 11 và cộng số dân bất kỳ của Đông Ti-mo từ một năm khác.",
        "Bỏ mọi mốc vì số thành viên không liên quan phạm vi thống kê.",
        "Giữ phạm vi/thời điểm 10 thành viên của bảng cũ và ghi riêng sự kiện 2025; muốn cập nhật phải có dữ liệu cùng kỳ, cùng định nghĩa.",
        "ASEAN nay là một quốc gia duy nhất nên mọi dữ liệu thống kê đã đồng nhất."
      ],
      "answer": 2,
      "explanation": "Số thành viên được gắn với thời gian. Năm 2021 là phạm vi 10 thành viên trong SGK;2022 là bước đồng ý về nguyên tắc, khác kết nạp đầy đủ 26/10/2025. Chỉ sửa nhãn hoặc ghép số khác kỳ không tạo ra một tổng thống kê hợp lệ. Cơ chế hợp tác cũng không tự xoá quy tắc hay điều kiện thực hiện của từng lĩnh vực."
    }
  },
  {
    "lessonId": "geo11-b14",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Tổng và cán cân: hai phép tính khác nhau",
    "lead": "Dùng bảng lịch sử của SGK để chuẩn bị biểu đồ và nhận xét.",
    "sectionIds": [
      "geo11-b14-sgk2-t1",
      "geo11-b14-sgk2-t2",
      "geo11-b14-sgk2-t3",
      "geo11-b14-sgk2-t4"
    ],
    "syntheticLabel": "Dữ kiện bảng 12.3 SGK tr 59: xuất, nhập khẩu HÀNG HOÁ VÀ DỊCH VỤ của Đông Nam Á, tỉ USD, các năm 2010/2015/2020; nguồn bảng ghi Ngân hàng Thế giới 2022. Không phải riêng hàng hoá, lợi nhuận hoặc dữ liệu hiện tại.",
    "exercise": {
      "table": {
        "title": "Xuất, nhập khẩu hàng hoá và dịch vụ · SGK, tỉ USD",
        "columns": [
          "Năm",
          "Xuất khẩu",
          "Nhập khẩu"
        ],
        "rows": [
          [
            "2010",
            "1244,9",
            "1119,4"
          ],
          [
            "2015",
            "1506,0",
            "1381,5"
          ],
          [
            "2020",
            "1676,3",
            "1526,6"
          ]
        ]
      },
      "question": "Tính cho năm 2020, nhận xét nào đúng với phạm vi bảng?",
      "options": [
        "Cán cân bằng 3202,9 tỉ USD vì phải cộng hai chiều trao đổi.",
        "Bảng chứng minh GDP hoặc lợi nhuận khu vực đúng 149,7 tỉ USD.",
        "Năm 2020 nhập siêu 149,7 tỉ USD vì lấy nhập trừ xuất.",
        "Tổng kim ngạch 3202,9 tỉ USD và cán cân+149,7 tỉ USD; đó là hàng hoá cùng dịch vụ của bảng, chưa suy GDP hoặc lợi nhuận."
      ],
      "answer": 3,
      "explanation": "Tổng=1676,3+1526,6=3202,9 tỉ USD; cán cân=1676,3−1526,6=+149,7 tỉ USD, xuất siêu trong phạm vi bảng. Đừng đảo dấu hoặc lấy tổng làm cán cân. Giá trị hai chiều thương mại không phải GDP và chưa có chi phí để tính lợi nhuận. Bài yêu cầu vẽ hai chuỗi vào vở và nhận xét từ các mốc; không khẳng định tăng đều mọi năm.",
      "notebook": {
        "title": "Phiếu báo cáo kinh tế đối ngoại",
        "fields": [
          {
            "label": "Nguồn, năm và phạm vi",
            "hint": "Ghi bảng 12.3 tr 59, hàng hoá+dịch vụ, tỉ USD và các năm; du lịch bảng 14 tr 66 dùng triệu lượt/tỉ USD 2005–2019."
          },
          {
            "label": "Phần giới thiệu du lịch",
            "hint": "Nêu tiềm năng, số lượt khách/doanh thu và nhận xét có dẫn chứng; không coi lượt là số người duy nhất hoặc doanh thu là lợi nhuận."
          },
          {
            "label": "Biểu đồ và phép tính thương mại",
            "hint": "Vẽ vào vở: hai chuỗi đủ trục/năm/đơn vị/chú giải/nguồn; kiểm tổng X+M và cán cân X−M, không ghép sai phạm vi."
          },
          {
            "label": "Giải thích và giới hạn",
            "hint": "Nối nhận xét với hạ tầng, thị trường hoặc sản xuất có bằng chứng; ghi dữ liệu còn thiếu trước khi suy GDP, lợi nhuận hay nguyên nhân duy nhất."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo11-b15",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Có vốn tưới, còn phải cân đối nước",
    "lead": "Cộng những nhu cầu không trùng và so với lượng được phép phân bổ trong mô hình.",
    "sectionIds": [
      "geo11-b15-sgk2-t2",
      "geo11-b15-sgk2-t3"
    ],
    "syntheticLabel": "Lãnh thổR giả định trong cùng nămN; lượng nước có thể phân bổ đã được giả định là 10 triệu m³. Ba nhu cầu dưới không trùng nhau; không là sốliệu địa phương thật hoặc tự suy lượng cấp từ tổng nước trong tầng chứa.",
    "exercise": {
      "table": {
        "title": "Cân đối nước một năm · giả định, triệu m³",
        "columns": [
          "Chỉ tiêu",
          "Triệu m³/năm"
        ],
        "rows": [
          [
            "Có thể phân bổ theo giả thiết",
            "10"
          ],
          [
            "Nhu cầu sinh hoạt",
            "3"
          ],
          [
            "Nhu cầu tưới đề xuất",
            "6"
          ],
          [
            "Nhu cầu môi trường giữ riêng",
            "2"
          ]
        ]
      },
      "question": "Cách đánh giá nào đúng phép tính và điều kiện?",
      "options": [
        "Tổng nhu cầu 11 triệu m³, vượt lượng phân bổ 1 triệu; cần điều chỉnh và kiểm nguồn cấp/bổ cập, không chỉ mở rộng vì có vốn.",
        "Có 10 triệu m³ nghĩa là có thể dùng 10 cho từng ngành riêng biệt.",
        "Tổng chỉ 9 triệu m³ vì nhu cầu môi trường luôn được bỏ qua.",
        "Tưới 6 triệu m³ chắc chắn tạo lợi nhuận cao dù chưa có giá và chi phí."
      ],
      "answer": 0,
      "explanation": "Ba nhu cầu không trùng:3+6+2=11 triệu m³, nhiều hơn 10 là 1 triệu. Đây là cân đối theo lượng phân bổ giả định, không tự tính từ trữ lượng nước ngầm. Trước quyết định cần kiểm độ tin cậy nguồn cấp, bổ cập, mùa, hiệu quả tưới và nhu cầu liên quan; vốn không thay thế nguồn nước."
    }
  },
  {
    "lessonId": "geo11-b16",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Tỉ trọng dầu giảm, giá trị dầu có giảm?",
    "lead": "Tính riêng từng năm trước khi nhận xét đa dạng hoá.",
    "sectionIds": [
      "geo11-b16-sgk2-t1",
      "geo11-b16-sgk2-t2"
    ],
    "syntheticLabel": "Nền kinh tếX giả định, cùng cơ sở giá/phạm vi; hai phần dầu khí và ngoài dầu khí không trùng, cùng đơn vị giá trị. Không phải thống kê một nước Tây Nam Á, chưa có thu nhập hộ hoặc chỉ tiêu môi trường.",
    "exercise": {
      "table": {
        "title": "Hai phần trong tổng giá trị giả định",
        "columns": [
          "Nhóm hoạt động",
          "NămA",
          "NămB"
        ],
        "rows": [
          [
            "Dầu khí",
            "80",
            "90"
          ],
          [
            "Ngoài dầu khí",
            "20",
            "60"
          ],
          [
            "Tổng",
            "100",
            "150"
          ]
        ]
      },
      "question": "Nhận xét nào phân biệt đúng quy mô và cơ cấu?",
      "options": [
        "Dầu khí giảm giá trị tuyệt đối vì tỉ trọng giảm.",
        "Dầu khí tăng 80→90 nhưng tỉ trọng giảm 80%→60%; ngoài dầu khí tăng phần trong tổng, chưa đủ kết luận mọi mặt bền vững.",
        "Ngoài dầu khí có 60 nên chiếm 60% tổng 150.",
        "Có ngành mới thì mọi rủi ro về nước, giá và việc làm đều biến mất."
      ],
      "answer": 1,
      "explanation": "Dầu khí:80/100=80% ởA,90/150=60% ởB, giảm 20 điểm phần trăm nhưng giá trị tăng 10 đơn vị. Ngoài dầu khí tăng từ 20% lên 40%. Đây là bằng chứng thay đổi cơ cấu trong mô hình; chưa đánh giá phân phối thu nhập, tài nguyên hay tác động môi trường."
    }
  },
  {
    "lessonId": "geo11-b17",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "So đúng luồng xuất khẩu với khai thác",
    "lead": "Giữ riêng dầu và khí theo đơn vị của bảngSGK năm 2020.",
    "sectionIds": [
      "geo11-b17-sgk2-t1",
      "geo11-b17-sgk2-t3",
      "geo11-b17-sgk2-t4"
    ],
    "syntheticLabel": "Dữ kiện lịch sử bảng 17 SGK tr.79, năm 2020, nguồn ghiBP 2022. Dầu tínhtriệu tấn cho hai luồng; khí tínhtỉ m³. Trữ lượng là kho tại thời điểm, khác các luồng trong năm; không cộng dầu và khí khác đơn vị.",
    "exercise": {
      "table": {
        "title": "Khai thác và xuất khẩu 2020 · bảng 17 SGK",
        "columns": [
          "Tài nguyên/đơn vị",
          "Khai thác",
          "Xuất khẩu"
        ],
        "rows": [
          [
            "Dầu mỏ (triệu tấn)",
            "1297,3",
            "874,9"
          ],
          [
            "Khí tự nhiên (tỉ m³)",
            "686,6",
            "134,6"
          ]
        ]
      },
      "question": "Phần xuất trong khai thác của cùng tài nguyên, cùng năm xấp xỉ bao nhiêu?",
      "options": [
        "Dầu 67,4%, khí 19,6%; các tỉ số không có nghĩa toàn bộ trữ lượng đã xuất khẩu.",
        "Dầu 19,6%, khí 67,4% vì có thể hoán đổi đơn vị.",
        "Cộng 874,9 với 134,6 cho tổng xuất khẩu 1010,5 triệu tấn dầu khí.",
        "Trữ lượng lớn đủ để biết chính xác ngày cạn và giá bán mọi năm."
      ],
      "answer": 0,
      "explanation": "Dầu:874,9/1297,3 × 100≈67,4%; khí:134,6/686,6 × 100≈19,6%. Mỗi phép chia dùng cùng đại lượng, năm và đơn vị. Đây là phần luồng xuất trong luồng khai thác của bảng, khác tỉ trọng trong trữ lượng hoặc trong tổng thế giới; không cộng trực tiếp tấn với m³.",
      "notebook": {
        "title": "Phiếu báo cáo dầu khí có bằng chứng",
        "fields": [
          {
            "label": "Câu hỏi, phạm vi và năm",
            "hint": "Ghi Tây Nam Á theo nguồn, năm nghiên cứu; tách năm dữ liệu 2020 với năm xuất bảnBP 2022."
          },
          {
            "label": "Tài nguyên: trữ lượng và phân bố",
            "hint": "Ghi dầu/khí, đơn vịtỉ tấn hoặc nghìn tỉ m³, nơi tập trung và nguồn; không thay bằng sản lượng năm."
          },
          {
            "label": "Khai thác, xuất khẩu và phép tính",
            "hint": "Ghi hai luồng, đơn vị đúng; tính phần xuất/khai cùng tài nguyên/năm, không cộng tấn với m³."
          },
          {
            "label": "Nhận xét, rủi ro và tài liệu",
            "hint": "Nối hạ tầng/thị trường/tuyến biển với bằng chứng; ghi URL/ngày đọc, tách sự kiện lịch sử với hiện trạng."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo11-b18",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Tổng tăng, từng địa bàn có cùng tăng?",
    "lead": "Đọc hai địa bàn có cùng kỳ và ranh giới trong một mô hình giả định.",
    "sectionIds": [
      "geo11-b18-sgk2-t3"
    ],
    "syntheticLabel": "A/B là hai địa bàn giả định hợp thành vùngR, đơn vịnghìn người, cùng hai thời điểm và địa giới không đổi. Không phải sốcensusHoa Kỳ thật hoặc số dân của một thành phố/vùng đô thị có tên.",
    "exercise": {
      "table": {
        "title": "Hai địa bàn trong một vùng giả định · nghìn người",
        "columns": [
          "Địa bàn",
          "Đầu kỳ",
          "Cuối kỳ"
        ],
        "rows": [
          [
            "A",
            "100",
            "110"
          ],
          [
            "B",
            "50",
            "45"
          ],
          [
            "TổngR",
            "150",
            "155"
          ]
        ]
      },
      "question": "Kết luận nào đúng với các cấp tổng hợp?",
      "options": [
        "TổngR tăng nên A và B nhất thiết đều tăng.",
        "B tăng 5 nghìn người vì tổngR tăng 5.",
        "R tăng 5 nghìn người, nhưng B giảm 5 nghìn; muốn nhận xét một địa bàn phải dùng số riêng cùng phạm vi.",
        "Tổng tăng chứng minh mọi người đều có thu nhập tăng."
      ],
      "answer": 2,
      "explanation": "A tăng 110−100=10 nghìn, B giảm 45−50=−5 nghìn, tổng tăng 155−150=5 nghìn. Mức gộp không áp cho mọi phần. Khi dùng dữ liệu thực phải kiểm cùng kỳ/địa giới và phân biệt thành phố với vùng đô thị; dân số không tự cho biết thu nhập."
    }
  },
  {
    "lessonId": "geo11-b19",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Giữ đủ hàng thuế khi đọc cơ cấu GDP",
    "lead": "Tính chênh tỉ trọng từ bảng lịch sử, không đổi thành biến động giá trị tuyệt đối.",
    "sectionIds": [
      "geo11-b19-sgk2-t1",
      "geo11-b19-sgk2-t2"
    ],
    "syntheticLabel": "Dữ kiện bảng 19.2 SGK tr.89, cơ cấu GDP Hoa Kỳ năm 2000/2020,%. Bảng gồm bốn hàng kể cả thuế sản phẩm trừ trợ cấp sản phẩm; không phải cơ cấu GDP hiện tại hoặc tỉ lệ lao động.",
    "exercise": {
      "table": {
        "title": "Cơ cấuGDP Hoa Kỳ theo SGK · %",
        "columns": [
          "Bộ phận",
          "2000 (%)",
          "2020 (%)"
        ],
        "rows": [
          [
            "Nông–lâm–thuỷ sản",
            "1,2",
            "1,1"
          ],
          [
            "Công nghiệp–xây dựng",
            "22,5",
            "18,4"
          ],
          [
            "Dịch vụ",
            "72,8",
            "80,1"
          ],
          [
            "Thuế sản phẩm trừ trợ cấp",
            "3,5",
            "0,4"
          ]
        ]
      },
      "question": "Nhận xét nào đúng và giữ phạm vi bảng?",
      "options": [
        "Bỏ thuế vẫn có tổng 100% và mô tả nguyên bảng.",
        "Dịch vụ tăng 7,3% vì chỉ cần lấy 80,1−72,8.",
        "Dịch vụ tăng 7,3 điểm phần trăm; tổng bốn hàng mỗi năm 100%, chưa suy giá trị ngành khác giảm từ tỉ trọng.",
        "Tỉ trọng công nghiệp 18,4% nghĩa là 18,4% mọi người đều làm công nghiệp."
      ],
      "answer": 2,
      "explanation": "2000:1,2+22,5+72,8+3,5=100%;2020:1,1+18,4+80,1+0,4=100%. Dịch vụ tăng 80,1−72,8=7,3 điểm phần trăm; đây khác tốc độ tăng tương đối hoặc sốUSD. Muốn kết luận giá trị tuyệt đối cần tổngGDP phù hợp; cơ cấu GDP cũng khác cơ cấu lao động."
    }
  }
];
