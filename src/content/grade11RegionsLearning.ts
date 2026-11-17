import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_11_REGIONS_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    "lessonId": "geo11-b20",
    "grade": 11,
    "kind": "evidence",
    "title": "Mật độ trung bình và nơi dân cư tập trung",
    "lead": "Đọc ba dữ kiện lịch sử rồi chọn nhận xét đúng về quy mô không gian và mẫu số.",
    "sectionIds": [
      "geo11-b20-sgk2-t3"
    ],
    "syntheticLabel": "Dữ liệu lịch sử SGK, năm 2020; không phải số liệu hiện nay.",
    "updatedAt": "2026-11-17",
    "prompt": "Mỗi tỉ lệ đang nói về nhóm dân cư nào?",
    "hint": "Tỉ lệ thành thị và tỉ lệ ở phía tây U-ran có thể cùng chứa một người dân.",
    "exercise": {
      "table": {
        "title": "Một số đặc điểm dân cư Liên bang Nga năm 2020, theo SGK trang 102",
        "columns": [
          "Chỉ tiêu",
          "Dữ liệu"
        ],
        "rows": [
          [
            "Mật độ dân số trung bình",
            "Khoảng 9 người/km²"
          ],
          [
            "Dân số ở phía tây dãy U-ran",
            "Khoảng 75% dân số cả nước"
          ],
          [
            "Dân số thành thị",
            "74,8% dân số cả nước"
          ]
        ]
      },
      "question": "Nhận xét nào phù hợp với ba dữ kiện?",
      "options": [
        "Mọi vùng của Liên bang Nga đều có đúng 9 người/km².",
        "Dân cư phân bố không đều; mật độ trung bình không thể đại diện mọi vùng.",
        "75% cộng 74,8% là cơ cấu gồm hai nhóm dân cư tách rời.",
        "Phía tây U-ran chắc chắn chiếm 75% diện tích lãnh thổ."
      ],
      "answer": 1,
      "explanation": "Mật độ khoảng 9 người/km² là trung bình cả nước, còn khoảng 75% dân số tập trung phía tây U-ran cho thấy chênh lệch lớn giữa vùng. Hai tỉ lệ 75% và 74,8% phân loại dân cư theo hai tiêu chí chồng lấp, nên không cộng thành cơ cấu. Tỉ lệ dân số cũng không cho tỉ lệ diện tích. Số liệu thuộc năm 2020 theo SGK."
    }
  },
  {
    "lessonId": "geo11-b21",
    "grade": 11,
    "kind": "evidence",
    "title": "Tính cán cân xuất–nhập khẩu ở hai mốc",
    "lead": "Dùng cùng phạm vi hàng hoá và dịch vụ, cùng đơn vị để so sánh cán cân của từng năm.",
    "sectionIds": [
      "geo11-b21-sgk2-t1"
    ],
    "syntheticLabel": "Dữ liệu lịch sử bảng 21.3 SGK; giá trị tỉ USD, năm 2000 và 2020.",
    "updatedAt": "2026-11-17",
    "prompt": "Tính xuất khẩu trừ nhập khẩu ở từng hàng rồi so chênh lệch.",
    "hint": "Xuất siêu thể hiện cán cân thương mại dương trong bảng; chưa phải lợi nhuận.",
    "exercise": {
      "table": {
        "title": "Trị giá xuất, nhập khẩu hàng hoá và dịch vụ Liên bang Nga; đơn vị: tỉ USD",
        "columns": [
          "Năm",
          "Xuất khẩu",
          "Nhập khẩu"
        ],
        "rows": [
          [
            "2000",
            "114,4",
            "62,4"
          ],
          [
            "2020",
            "381,0",
            "304,6"
          ]
        ]
      },
      "question": "Kết quả so sánh nào đúng theo bảng?",
      "options": [
        "Năm 2020 nhập siêu 304,6 tỉ USD vì nhập khẩu tăng.",
        "Cán cân năm 2020 bằng 381,0 tỉ USD, đúng bằng giá trị xuất khẩu.",
        "Cả hai năm xuất siêu; mức xuất siêu năm 2020 lớn hơn năm 2000 là 24,4 tỉ USD.",
        "Mọi doanh nghiệp có lợi nhuận tăng đúng 24,4 tỉ USD."
      ],
      "answer": 2,
      "explanation": "Năm 2000: 114,4 − 62,4 = 52,0 tỉ USD. Năm 2020: 381,0 − 304,6 = 76,4 tỉ USD. Cả hai cán cân đều dương; 76,4 − 52,0 = 24,4 tỉ USD. Bảng không có chi phí hay lợi nhuận doanh nghiệp, nên không dùng chênh lệch cán cân để suy lợi nhuận. Hai mốc cũng chưa mô tả mọi năm ở giữa."
    }
  },
  {
    "lessonId": "geo11-b22",
    "grade": 11,
    "kind": "evidence",
    "title": "Đối chiếu khai thác với xuất khẩu dầu khí",
    "lead": "Tính riêng từng mặt hàng cùng năm và hoàn thiện phiếu chuẩn bị biểu đồ, nhận xét trong vở.",
    "sectionIds": [
      "geo11-b22-sgk2-t1",
      "geo11-b22-sgk2-t2",
      "geo11-b22-sgk2-t3"
    ],
    "syntheticLabel": "Dữ liệu lịch sử năm 2020 từ bảng 22.1 và 22.2 SGK; nguồn in BP 2022.",
    "updatedAt": "2026-11-17",
    "prompt": "Dùng xuất khẩu/khai thác × 100, giữ riêng dầu và khí.",
    "hint": "Dầu dùng triệu tấn, khí dùng tỉ m³; tính tỉ số riêng trước khi so sánh.",
    "exercise": {
      "evidence": [
        "Bảng 22.1 là lượng khai thác; bảng 22.2 là lượng xuất khẩu. Cả hai đều là số liệu năm 2020 trong hoạt động này.",
        "Tỉ số giữa hai dòng không đủ lập cân đối cung–cầu hoặc tính doanh thu, lợi nhuận."
      ],
      "table": {
        "title": "Liên bang Nga năm 2020: khai thác và xuất khẩu theo SGK trang 113",
        "columns": [
          "Mặt hàng và đơn vị",
          "Khai thác",
          "Xuất khẩu"
        ],
        "rows": [
          [
            "Dầu mỏ (triệu tấn)",
            "524,4",
            "238,6"
          ],
          [
            "Khí tự nhiên (tỉ m³)",
            "557,6",
            "239,5"
          ]
        ]
      },
      "question": "Tỉ số xuất khẩu/khai thác năm 2020 được tính đúng là gì?",
      "options": [
        "Dầu khoảng 45,5%; khí khoảng 43,0%; hai tỉ số chưa cho biết doanh thu.",
        "Dầu 238,6%; khí 239,5%, lấy lượng xuất khẩu làm tỉ lệ.",
        "Cộng dầu và khí được 478,1 triệu tấn xuất khẩu.",
        "Lấy khai thác/xuất khẩu rồi kết luận đó là tỉ lệ xuất khẩu trong khai thác."
      ],
      "answer": 0,
      "explanation": "Dầu: 238,6/524,4 × 100 ≈ 45,5%; khí: 239,5/557,6 × 100 ≈ 43,0%. Trong mỗi phép chia, tử và mẫu thuộc cùng mặt hàng, năm và đơn vị. Không cộng trực tiếp dầu tính bằng triệu tấn với khí tính bằng tỉ m³; đảo tử–mẫu cho một tỉ số khác. Giá trị doanh thu còn cần giá và phạm vi sản phẩm; đây cũng chưa là cân đối đầy đủ có nhập khẩu, tồn kho và chuyển đổi.",
      "notebook": {
        "title": "Phiếu thực hành khai thác dầu khí 2000–2020",
        "fields": [
          {
            "label": "Phạm vi, dữ liệu và nguồn",
            "hint": "Ghi Liên bang Nga theo phạm vi SGK, các mốc 2000/2010/2015/2020; bảng 22.1–22.2 trang 113, nguồn in BP 2022. Ghi riêng năm dữ liệu, năm công bố và ngày em truy cập."
          },
          {
            "label": "Nguồn lực và nơi phân bố",
            "hint": "Liên hệ Bài 20–21: dầu khí ở Tây Xi-bia, U-ran và yêu cầu vận chuyển. Nếu ghi trữ lượng 2020, nêu dầu 14,8 tỉ tấn, khí 37,4 nghìn tỉ m³ theo bảng 20.1; phân biệt với dòng khai thác hoặc xuất khẩu trong năm."
          },
          {
            "label": "Biểu đồ và phép tính",
            "hint": "Tự vẽ vào vở từ bảng 22.1, có tên, trục, đơn vị, chú giải và nguồn; giữ riêng dầu triệu tấn, khí tỉ m³. Với biểu đồ đường, khoảng năm 2000–2010 gấp đôi mỗi chặng 5 năm sau. Ghi công thức và mẫu số khi tính tăng trưởng hoặc tỉ số."
          },
          {
            "label": "Nhận xét và giới hạn kết luận",
            "hint": "Nhận xét xu hướng chung và chặng giảm của mỗi chuỗi, dẫn số liệu đúng năm–đơn vị; đối chiếu xuất khẩu cùng mặt hàng, cùng năm. Nêu ít nhất một điều chưa đủ biết: giá, chi phí, nhập khẩu, tồn kho hoặc diễn biến sau 2020."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo11-b23",
    "grade": 11,
    "kind": "evidence",
    "title": "Đọc đúng cơ cấu tuổi và sức ép dân số",
    "lead": "Dùng cơ cấu tuổi năm 2020 để tính một tỉ số, rồi nêu điều tỉ số chưa cho biết.",
    "sectionIds": [
      "geo11-b23-sgk2-t3"
    ],
    "syntheticLabel": "Dữ liệu lịch sử: Bảng 23.1 SGK, năm 2020; nhóm tuổi là phạm vi thống kê, không phải tình trạng việc làm.",
    "updatedAt": "2026-11-17",
    "prompt": "Đọc mẫu số trước khi chia: người 65+ được so với người 15–64 tuổi.",
    "hint": "Tính 29÷59×100; không chia cho toàn bộ dân số khi câu hỏi yêu cầu nhóm 15–64.",
    "exercise": {
      "table": {
        "title": "Cơ cấu dân số Nhật Bản năm 2020 theo SGK (đơn vị: % dân số)",
        "columns": [
          "Nhóm tuổi",
          "Tỉ lệ(%)"
        ],
        "rows": [
          [
            "Dưới 15 tuổi",
            "12,0"
          ],
          [
            "15–64 tuổi",
            "59,0"
          ],
          [
            "Từ 65 tuổi trở lên",
            "29,0"
          ]
        ]
      },
      "evidence": [
        "Ba nhóm tuổi cộng 100%; số liệu SGK dẫn Liên hợp quốc,2022, nhưng năm quan sát là 2020.",
        "Tỉ số đang xét = số người 65+ / số người 15–64 ×100. Đây là tỉ số theo tuổi, không phải số người già thực tế phụ thuộc trên 100 người đang làm việc."
      ],
      "question": "Năm 2020 có khoảng bao nhiêu người 65+ trên 100 người 15–64 tuổi theo bảng, và cách hiểu nào phù hợp?",
      "options": [
        "29 người; mẫu số của tỉ số này là toàn bộ dân số.",
        "49,2 người; tỉ số theo tuổi gợi nhu cầu thích ứng chăm sóc và lao động, chưa cho biết số người thực tế làm việc.",
        "59 người; mọi người 15–64 tuổi đều đang có việc làm.",
        "241,7 người; phải dùng nhóm dưới 15 tuổi làm mẫu số."
      ],
      "answer": 1,
      "explanation": "29÷59×100≈49,2 người 65+ trên 100 người 15–64 tuổi. 29% là tỉ trọng người 65+ trong toàn dân số, có mẫu số khác. 29÷12×100≈241,7 dùng sai mẫu số của câu hỏi. Cơ cấu già làm tăng nhu cầu chăm sóc, thích ứng nguồn lao động; bảng tuổi không cho số người có việc làm, thu nhập hay mức phụ thuộc thực tế."
    }
  },
  {
    "lessonId": "geo11-b24",
    "grade": 11,
    "kind": "evidence",
    "title": "Từ hai chiều thương mại đến cán cân",
    "lead": "So sánh hai mốc lịch sử cùng phạm vi hàng hoá và dịch vụ, rồi kiểm tra giới hạn của kết luận.",
    "sectionIds": [
      "geo11-b24-sgk2-t2"
    ],
    "syntheticLabel": "Dữ liệu lịch sử: Hình 24.3 SGK, hàng hoá và dịch vụ, tỉ USD; nguồn sách dẫn World Bank 2022.",
    "updatedAt": "2026-11-17",
    "prompt": "Tính xuất−nhập cho từng năm; các trị giá đều là tỉ USD và cùng phạm vi.",
    "hint": "Cán cân khác tổng trị giá hai chiều; hai mốc không thể cho biết mọi biến động của những năm ở giữa.",
    "exercise": {
      "table": {
        "title": "Xuất, nhập khẩu hàng hoá và dịch vụ Nhật Bản (tỉ USD)",
        "columns": [
          "Năm",
          "Xuất khẩu",
          "Nhập khẩu"
        ],
        "rows": [
          [
            "2010",
            "859,2",
            "782,1"
          ],
          [
            "2020",
            "785,4",
            "786,2"
          ]
        ]
      },
      "evidence": [
        "Hai năm có cùng phạm vi hàng hoá cộng dịch vụ trong hình SGK.",
        "Cán cân = xuất khẩu−nhập khẩu. Kết quả không phải lợi nhuận của doanh nghiệp; chuỗi hai mốc không mô tả tất cả các năm."
      ],
      "question": "Nhận xét nào được hai mốc trong bảng hỗ trợ?",
      "options": [
        "Năm 2020 xuất siêu 1 571,6 tỉ USD vì cộng hai chiều.",
        "Cán cân giảm đều từng năm từ 2010 đến 2020.",
        "Năm 2010 xuất siêu 77,1 tỉ USD, năm 2020 nhập siêu 0,8 tỉ USD; chưa thể suy lợi nhuận doanh nghiệp.",
        "Năm 2020 toàn bộ ngành chế tạo lỗ 0,8 tỉ USD."
      ],
      "answer": 2,
      "explanation": "2010: 859,2−782,1=77,1 tỉ USD, xuất siêu. 2020: 785,4−786,2=−0,8 tỉ USD, nhập siêu. 1 571,6 là tổng xuất+nhập năm 2020. Bảng không có doanh thu, chi phí doanh nghiệp nên không cho lợi nhuận; chỉ có hai mốc nên không chứng minh xu hướng đều từng năm."
    }
  },
  {
    "lessonId": "geo11-b25",
    "grade": 11,
    "kind": "evidence",
    "title": "Chọn dữ kiện đủ để viết báo cáo",
    "lead": "Đọc hồ sơ tư liệu giả định, chọn phép tính hợp lệ và lập dàn ý bốn ô trong vở.",
    "sectionIds": [
      "geo11-b25-sgk2-t2",
      "geo11-b25-sgk2-t3",
      "geo11-b25-sgk2-t4"
    ],
    "syntheticLabel": "Toàn bộ số và hồ sơ sau là giả định để luyện phương pháp, không phải thống kê Nhật Bản. Không cộng thương mại với FDI hay ODA.",
    "updatedAt": "2026-11-17",
    "prompt": "Kiểm tra năm, phạm vi, hướng vốn và loại đại lượng trước khi tính.",
    "hint": "Phép tính cùng bảng và cùng năm có thể hợp lệ; hai chỉ tiêu khác nhau không tạo một tổng thương mại.",
    "exercise": {
      "table": {
        "title": "Hồ sơ số liệu giả định, cùng đơn vị tỉ USD",
        "columns": [
          "Hồ sơ",
          "Thời gian, phạm vi",
          "Trị giá"
        ],
        "rows": [
          [
            "A",
            "Xuất hàng hoá, năm lịch 2024",
            "240"
          ],
          [
            "B",
            "Nhập hàng hoá, năm lịch 2024",
            "260"
          ],
          [
            "C",
            "FDI ra nước ngoài, dòng vốn trong năm lịch 2023",
            "18"
          ],
          [
            "D",
            "ODA giải ngân, năm tài chính 2024",
            "4"
          ]
        ]
      },
      "evidence": [
        "A và B cùng năm lịch 2024, hàng hoá và tiền tệ.",
        "C là dòng vốn FDI một năm khác; D là ODA, khác chỉ tiêu và khác quy ước kì so với thương mại.",
        "Hồ sơ chưa có công nghệ được chuyển giao, tổng doanh thu, chi phí hay dữ liệu dự án."
      ],
      "question": "Em có thể viết kết luận nào từ hồ sơ này?",
      "options": [
        "Cán cân hàng hoá năm lịch 2024 là−20 tỉ USD; còn FDI và ODA cần trình bày riêng theo định nghĩa, kì của từng hồ sơ.",
        "Tổng thương mại năm 2024 là 522 tỉ USD vì cộng A+B+C+D.",
        "ODA lớn hơn FDI trong cùng năm 2024.",
        "Dữ liệu đã chứng minh các dự án FDI đều chuyển giao công nghệ thành công."
      ],
      "answer": 0,
      "explanation": "A−B=240−260=−20 tỉ USD nên nhập siêu hàng hoá trong năm lịch 2024 theo giả định. A+B=500 tỉ USD là tổng hai chiều hàng hoá. C thuộc 2023, D là ODA theo năm tài chính; cộng chúng với thương mại hoặc coi là hai số cùng năm, cùng chỉ tiêu đều sai. Hồ sơ không có chứng cứ về kết quả công nghệ.",
      "notebook": {
        "title": "Phiếu báo cáo bốn ô — ghi nháp hoặc viết trong vở",
        "fields": [
          {
            "label": "1. Câu hỏi và thời gian",
            "hint": "Ghi tiêu đề, vấn đề cần tìm hiểu và giai đoạn; chọn báo cáo lịch sử 2000–2021 hay bộ số liệu khác đã kiểm."
          },
          {
            "label": "2. Dẫn chứng và nguồn",
            "hint": "Lập bảng nguồn: cơ quan, năm dữ liệu, đơn vị, phạm vi; đánh dấu hàng hoá/dịch vụ, FDI vào/ra–dòng/tích luỹ, thước đo ODA."
          },
          {
            "label": "3. Phân tích ba nhánh",
            "hint": "Viết riêng a) xuất nhập khẩu; b) FDI và ODA, tách hai hình thức; c) chuyển giao công nghệ. Ghi phép tính với tử, mẫu cùng năm và định nghĩa."
          },
          {
            "label": "4. Kết luận và giới hạn",
            "hint": "Nêu ý nghĩa, một điều dữ liệu chưa chứng minh, điều cần tìm thêm; thêm đường dẫn/trang sách. Tự vẽ bảng, biểu đồ trong vở nếu phù hợp."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo11-b26",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Đọc cơ cấu tuổi cùng thời điểm",
    "lead": "So hai mốc trong bảng cơ cấu tuổi rồi phân biệt điểm phần trăm với số người.",
    "sectionIds": [
      "geo11-b26-sgk2-t3"
    ],
    "syntheticLabel": "Dữ liệu lịch sử bảng 26.1, SGK tr. 136, Trung Quốc, 1990/2020, đơn vị %. SGK dẫn Liên hợp quốc 2022. Các nhóm tuổi đúng theo bảng; không phải số hiện tại hay bảng dân số giả định.",
    "exercise": {
      "table": {
        "title": "Cơ cấu dân số theo tuổi ·% tổng dân số từng năm",
        "columns": [
          "Nhóm tuổi",
          "1990 (%)",
          "2020 (%)"
        ],
        "rows": [
          [
            "Dưới 15 tuổi",
            "28,6",
            "17,0"
          ],
          [
            "15–64 tuổi",
            "65,8",
            "70,0"
          ],
          [
            "Từ 65 tuổi trở lên",
            "5,6",
            "13,0"
          ],
          [
            "Tổng",
            "100,0",
            "100,0"
          ]
        ]
      },
      "evidence": [
        "Tỉ trọng dùng mẫu số là tổng dân số của từng năm; chỉ bảng cơ cấu chưa có số dân từng nhóm để so trực tiếp bằng triệu người.",
        "Già hoá trong bảng thể hiện phần của nhóm tuổi cao tăng; tiềm năng lao động cần gắn giáo dục, sức khoẻ và việc làm."
      ],
      "question": "Nhận xét nào được bảng hỗ trợ trực tiếp?",
      "options": [
        "Nhóm từ 65 tuổi trở lên chỉ tăng 7,4 người trong 30 năm.",
        "Nhóm 15–64 tuổi năm 2020 có tỉ trọng 70%, nên mọi người trong nhóm đều đang có việc làm.",
        "Tỉ trọng nhóm từ 65 tuổi trở lên tăng 7,4 điểm phần trăm; cần thêm số dân để tính mức tăng bằng người.",
        "Tỉ trọng dưới 15 tuổi giảm nên chắc chắn số người dưới 15 tuổi giảm đúng 11,6 triệu."
      ],
      "answer": 2,
      "explanation": "13,0−5,6=7,4 điểm phần trăm. Hai cột đều có tổng 100%, nhưng không có cùng mẫu số bằng số người. Muốn tính quy mô từng nhóm cần tổng dân số từng năm theo cùng phạm vi rồi nhân tỉ trọng. Tuổi 15–64 chỉ là nhóm tuổi thống kê, chưa đồng nghĩa mọi người đều làm việc; giảm tỉ trọng cũng chưa cho đúng mức giảm số tuyệt đối."
    }
  },
  {
    "lessonId": "geo11-b27",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Tách khai thác với nuôi trồng thuỷ sản",
    "lead": "Cộng đúng hai bộ phận và kiểm tra từng xu hướng trước khi nhận xét tổng.",
    "sectionIds": [
      "geo11-b27-sgk2-t2"
    ],
    "syntheticLabel": "Dữ liệu lịch sử hình 27.3, SGK tr. 143, Trung Quốc, 2000/2010/2020, triệu tấn. SGK dẫn FAO 2022; tổng dưới đây do hoạt động cộng hai hàng, không đại diện doanh thu hay giá trị gia tăng.",
    "exercise": {
      "table": {
        "title": "Sản lượng thuỷ sản · triệu tấn",
        "columns": [
          "Bộ phận",
          "2000",
          "2010",
          "2020"
        ],
        "rows": [
          [
            "Khai thác",
            "14,8",
            "15,1",
            "12,7"
          ],
          [
            "Nuôi trồng",
            "29,7",
            "47,8",
            "52,3"
          ],
          [
            "Tổng hai bộ phận (tính)",
            "44,5",
            "62,9",
            "65,0"
          ]
        ]
      },
      "question": "So năm 2020 với 2000, kết luận nào đúng?",
      "options": [
        "Tổng tăng 20,5 triệu tấn, dù khai thác giảm 2,1 triệu tấn; nuôi trồng tăng 22,6 triệu tấn.",
        "Mọi bộ phận đều tăng liên tục vì tổng tăng.",
        "Khai thác giảm nên tổng năm 2020 nhỏ hơn năm 2000.",
        "Tổng sản lượng tăng chứng minh lợi nhuận thuỷ sản tăng đúng cùng tỉ lệ."
      ],
      "answer": 0,
      "explanation": "Tổng năm 2000=14,8+29,7=44,5; năm 2020=12,7+52,3=65,0 triệu tấn, chênh 20,5. Khai thác chênh 12,7−14,8=−2,1; nuôi trồng 52,3−29,7=22,6 triệu tấn. Một bộ phận giảm vẫn có thể đi cùng tổng tăng. Sản lượng vật chất chưa đủ tính doanh thu, giá trị gia tăng hay lợi nhuận vì thiếu giá, chi phí và đầu vào."
    }
  },
  {
    "lessonId": "geo11-b28",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "GDP duyên hải: quy mô, mức tăng và giới hạn",
    "lead": "Đọc đủ 11 địa phương, tính từ số gốc rồi ghi một đoạn nhận xét vào vở.",
    "sectionIds": [
      "geo11-b28-sgk2-t1",
      "geo11-b28-sgk2-t3",
      "geo11-b28-sgk2-t4"
    ],
    "syntheticLabel": "Bảng 28 SGK tr. 149: 11 tỉnh/thành vùng duyên hải theo phạm vi của bài; GDP giá hiện hành, tỉ USD, 2011/2021; SGK dẫn Cục Thống kê Quốc gia Trung Quốc 2022. Đây là dữ liệu lịch sử danh nghĩa, không phải tốc độ tăng GDP thực hoặc GDP/người.",
    "exercise": {
      "table": {
        "title": "11 địa phương duyên hải · GDP giá hiện hành, tỉ USD",
        "columns": [
          "Tỉnh/thành phố",
          "2011",
          "2021"
        ],
        "rows": [
          [
            "Liêu Ninh",
            "348",
            "434"
          ],
          [
            "Thiên Tân",
            "179",
            "247"
          ],
          [
            "Hà Bắc",
            "285",
            "636"
          ],
          [
            "Sơn Đông",
            "711",
            "1308"
          ],
          [
            "Giang Tô",
            "759",
            "1832"
          ],
          [
            "Thượng Hải",
            "288",
            "680"
          ],
          [
            "Chiết Giang",
            "506",
            "1157"
          ],
          [
            "Phúc Kiến",
            "277",
            "768"
          ],
          [
            "Quảng Đông",
            "838",
            "1947"
          ],
          [
            "Quảng Tây",
            "183",
            "389"
          ],
          [
            "Hải Nam",
            "36",
            "102"
          ],
          [
            "Tổng",
            "4410",
            "9500"
          ]
        ]
      },
      "evidence": [
        "Khoảng 53,6% GDP cả nước là thông tin năm 2021 ở tr. 148; bảng này chỉ có GDP vùng và địa phương, không có bảng dân số hay xuất khẩu.",
        "Giữ đủ 11 địa phương; không cộng thêm vùng có tên tương tự từ một nguồn phân vùng khác."
      ],
      "question": "Nhận xét nào đúng từ hai cột giá hiện hành?",
      "options": [
        "GDP thực của vùng chắc chắn tăng 115,4%, loại trừ toàn bộ ảnh hưởng giá và tỉ giá.",
        "Tổng tăng 5090 tỉ USD, gấp khoảng 2,154 lần; chưa đủ kết luận tăng trưởng thực hoặc thu nhập mỗi người.",
        "Năm 2021 bằng 115,4% năm 2011 vì tỉ lệ tăng bằng chỉ số mức.",
        "Hải Nam có GDP lớn nhất năm 2021 vì số lần tăng cao nhất."
      ],
      "answer": 1,
      "explanation": "9500−4410=5090 tỉ USD; 9500/4410≈2,1542; phần tăng=(9500−4410)/4410 × 100≈115,4%. Năm 2021 bằng khoảng 215,4% năm 2011. Số là giá hiện hành bằng USD, chưa loại tác động giá/tỉ giá; thiếu dân số để tính GDP/người và GDP/người cũng chưa là thu nhập từng người. Quảng Đông 1947 tỉ USD lớn nhất, dù Hải Nam 36→102 có số lần tăng cao hơn.",
      "notebook": {
        "title": "Phiếu viết báo cáo vùng duyên hải",
        "fields": [
          {
            "label": "Phạm vi và nguồn",
            "hint": "Ghi đủ 11 địa phương theo SGK, 2011/2021, tỉ USD, giá hiện hành; nguồn thống kê được sách dẫn 2022. Phân biệt năm số liệu với năm nguồn."
          },
          {
            "label": "Tính toán và sản phẩm trình bày",
            "hint": "Kiểm tra tổng 4410/9500; tính chênh lệch, số lần, tăng %. Nếu tự vẽ cột ghép vào vở, đủ 11 địa phương, cùng trục/chú giải, năm/đơn vị/nguồn."
          },
          {
            "label": "Nhận xét và vai trò",
            "hint": "So quy mô, mức tăng tuyệt đối, số lần; dùng ví dụ Quảng Đông/Hải Nam. Ghi 53,6% GDP cả nước năm 2021 theo SGK và giải thích liên kết với nội địa bằng tư liệu phù hợp."
          },
          {
            "label": "Giới hạn và kết luận",
            "hint": "Không suy tăng đều từ hai mốc, tăng trưởng thực từ USD hiện hành, thu nhập từng người hoặc nguyên nhân duy nhất. Viết kết luận ngắn kèm tài liệu."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo11-b29",
    "grade": 11,
    "kind": "evidence",
    "updatedAt": "2026-11-17",
    "title": "Cơ cấu GDP Ô-xtrây-li-a: giữ đủ bốn thành phần",
    "lead": "Đọc cơ cấu cùng bảng GDP và bản đồ, rồi viết báo cáo có dẫn chứng đúng phạm vi.",
    "sectionIds": [
      "geo11-b29-sgk2-t1",
      "geo11-b29-sgk2-t3",
      "geo11-b29-sgk2-t4"
    ],
    "syntheticLabel": "Dữ liệu lịch sử hình 29.2 SGK tr. 151, Ô-xtrây-li-a, 2000/2020, phần trăm GDP. SGK dẫn Ngân hàng Thế giới 2022. Thuế sản phẩm trừ trợ cấp sản phẩm là hàng riêng của biểu đồ, không phải dịch vụ hay ngành thứ tư.",
    "exercise": {
      "table": {
        "title": "Cơ cấu GDP Ô-xtrây-li-a ·% GDP từng năm",
        "columns": [
          "Thành phần",
          "2000 (%)",
          "2020 (%)"
        ],
        "rows": [
          [
            "Nông nghiệp, lâm nghiệp, thuỷ sản",
            "3,1",
            "2,0"
          ],
          [
            "Công nghiệp và xây dựng",
            "24,6",
            "25,5"
          ],
          [
            "Dịch vụ",
            "64,4",
            "66,3"
          ],
          [
            "Thuế sản phẩm trừ trợ cấp sản phẩm",
            "7,9",
            "6,2"
          ],
          [
            "Tổng",
            "100,0",
            "100,0"
          ]
        ]
      },
      "evidence": [
        "Bảng 29 tr. 150 dùng GDP giá hiện hành, tỉ USD và in riêng tốc độ tăng GDP; hình 29.1 là bản đồ kinh tế năm 2020.",
        "Cơ cấu GDP khác cơ cấu xuất khẩu, khác doanh thu doanh nghiệp và khác số lượt khách du lịch."
      ],
      "question": "Cách đọc nào giữ đúng dữ liệu năm 2020?",
      "options": [
        "Bỏ 6,2% thuế ròng và coi ba ngành còn lại cộng đúng 100% GDP gốc.",
        "Gộp 6,2% thuế ròng vào dịch vụ để dịch vụ thành 72,5%.",
        "Khoáng sản xuất khẩu nổi bật nên dịch vụ không thể chiếm 66,3% GDP.",
        "Dịch vụ 66,3% lớn nhất trong ba nhóm ngành; cộng ba nhóm với 6,2% thuế ròng mới đủ 100% GDP."
      ],
      "answer": 3,
      "explanation": "2,0+25,5+66,3=93,8%; cộng 6,2% thuế sản phẩm trừ trợ cấp sản phẩm được 100%. Giữ nguyên bốn hàng như biểu đồ, không gộp thuế vào dịch vụ hay tự đổi mẫu số thành tổng ba ngành. Dịch vụ tăng 66,3−64,4=1,9 điểm phần trăm giữa hai mốc. Danh sách xuất khẩu dùng phạm vi khác GDP, nên chưa bác bỏ hay thay thế được cơ cấu này.",
      "notebook": {
        "title": "Phiếu báo cáo kinh tế Ô-xtrây-li-a",
        "fields": [
          {
            "label": "Tình hình chung và chỉ tiêu",
            "hint": "Từ bảng 29: nêu quy mô GDP, tốc độ và năm; từ hình 29.2: cơ cấu đủ bốn thành phần. Không tính tăng trưởng thực bằng tỉ số GDP USD hiện hành."
          },
          {
            "label": "Ngành và phân bố trên bản đồ",
            "hint": "Đọc hình 29.1 năm 2020: chọn dẫn chứng trồng trọt/chăn nuôi, mỏ/công nghiệp, cảng/sân bay/du lịch. Ghi kí hiệu và vị trí tương đối; có thể tự lập bảng vào vở."
          },
          {
            "label": "Nguồn bổ sung và phạm vi",
            "hint": "Ghi cơ quan, URL, năm, kì, đơn vị. Tách ABS ngành/doanh nghiệp với tài khoản quốc gia; DFAT năm dương lịch/tài chính; xuất khẩu với GDP, lượt khách với chi tiêu."
          },
          {
            "label": "Đoạn báo cáo và giới hạn",
            "hint": "Viết phần chung→các ngành/phân bố→liên kết ngành/kết luận. Giữ rõ tư liệu lịch sử 2000–2020; không suy hiện trạng, lợi nhuận hoặc tính bền vững từ riêng kí hiệu bản đồ."
          }
        ]
      }
    }
  }
];
