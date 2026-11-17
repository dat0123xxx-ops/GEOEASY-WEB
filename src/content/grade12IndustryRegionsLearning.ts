import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_12_INDUSTRY_REGIONS_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    "lessonId": "geo12-b16",
    "grade": 12,
    "kind": "evidence",
    "title": "Tỉ trọng giảm có phải giá trị giảm?",
    "lead": "Đọc các bộ phận có cùng chỉ tiêu, hệ giá trước khi kết luận.",
    "sectionIds": [
      "geo12-b16-sgk2-t1",
      "geo12-b16-sgk2-t2"
    ],
    "syntheticLabel": "Mô hình công nghiệp giả định gồm đúng hai nhóm, cùng giá so sánh; không đại diện ngành hoặc địa phương Việt Nam.",
    "updatedAt": "2026-11-17",
    "exercise": {
      "table": {
        "title": "Giá trị sản xuất hai nhóm giả định (đơn vị giá trị cùng giá so sánh)",
        "columns": [
          "Nhóm",
          "Năm A",
          "Năm B"
        ],
        "rows": [
          [
            "Sáng Tạo",
            "80",
            "160"
          ],
          [
            "Nền Tảng",
            "120",
            "140"
          ]
        ]
      },
      "question": "Nhận xét nào phù hợp?",
      "options": [
        "Nền Tảng giảm tỉ trọng nên giá trị giảm 20 đơn vị.",
        "Tổng tăng 200→300; Nền Tảng tăng giá trị nhưng giảm tỉ trọng 60%→khoảng 46,7%.",
        "Sáng Tạo tăng 100% nên tỉ trọng chắc chắn tăng 100 điểm phần trăm.",
        "Bảng cho biết chính xác số doanh nghiệp của hai nhóm."
      ],
      "answer": 1,
      "explanation": "Tổng A=200, B=300. Nền Tảng 120→140 nhưng 120/200=60%,140/300≈46,7%; nhóm kia tăng nhanh hơn. Giá trị, tỉ trọng, số doanh nghiệp và năng suất là các chỉ tiêu khác; bảng không cho số cơ sở hoặc lao động."
    }
  },
  {
    "lessonId": "geo12-b17",
    "grade": 12,
    "kind": "evidence",
    "title": "Công suất bằng nhau, điện lượng có bằng nhau?",
    "lead": "Đọc đơn vị trước khi so hai nguồn phát.",
    "sectionIds": [
      "geo12-b17-sgk2-t2"
    ],
    "syntheticLabel": "Hai nguồn và số liệu giả định trong cùng 24 giờ; chưa cho biết nguồn điện, thời tiết, lịch huy động hoặc giới hạn lưới.",
    "updatedAt": "2026-11-17",
    "exercise": {
      "table": {
        "title": "Hai nguồn phát giả định trong cùng một ngày",
        "columns": [
          "Nguồn",
          "Công suất đặt(MW)",
          "Điện lượng phát(MWh)"
        ],
        "rows": [
          [
            "A",
            "10",
            "20"
          ],
          [
            "B",
            "10",
            "35"
          ]
        ]
      },
      "question": "Kết luận nào đúng?",
      "options": [
        "Hai nguồn cùng 10 MW nên chắc chắn phát cùng số MWh.",
        "Nguồn B có công suất đặt 35 MW.",
        "Nguồn B phát điện lượng nhiều hơn trong ngày, dù công suất đặt bằng A; bảng chưa tách nguyên nhân.",
        "Nguồn A không thể phát điện vì 20 khác 10."
      ],
      "answer": 2,
      "explanation": "MW đo công suất, MWh đo điện lượng trong thời gian đã cho. B phát 35 so 20 MWh, còn công suất đặt đều 10 MW. Điện lượng phụ thuộc vận hành, nguồn đầu vào, thời tiết và lưới; chỉ từ bảng chưa kết luận nguồn nào rẻ hơn hoặc sạch hơn."
    }
  },
  {
    "lessonId": "geo12-b18",
    "grade": 12,
    "kind": "evidence",
    "title": "Nhận diện liên kết làm nên khu công nghệ cao",
    "lead": "Tìm chức năng của khu, không suy từ diện tích hoặc tên gọi.",
    "sectionIds": [
      "geo12-b18-sgk2-t1",
      "geo12-b18-sgk2-t2"
    ],
    "syntheticLabel": "Hai mô tả giả định để nhận diện chức năng, không thay hồ sơ thành lập hoặc chứng nhận một khu thực.",
    "updatedAt": "2026-11-17",
    "exercise": {
      "evidence": [
        "Khu A tập trung cơ sở sản xuất công nghiệp với giao thông, điện nước và dịch vụ hỗ trợ dùng chung.",
        "Khu B kết nối nghiên cứu, ứng dụng, ươm tạo doanh nghiệp, đào tạo với sản xuất sản phẩm công nghệ cao.",
        "Cả hai đều cần quản lí môi trường, hạ tầng và nguồn nhân lực phù hợp."
      ],
      "question": "Nhận xét nào phân biệt đúng?",
      "options": [
        "A gợi khu công nghiệp; B gợi khu công nghệ cao nhờ tổ hợp nghiên cứu–ươm tạo–đào tạo–sản xuất.",
        "Chỉ khu có diện tích lớn hơn mới có thể là khu công nghệ cao.",
        "Khu công nghệ cao chỉ làm nghiên cứu, không có sản xuất hoặc dịch vụ.",
        "Khu công nghiệp không cần dịch vụ hỗ trợ và xử lí môi trường."
      ],
      "answer": 0,
      "explanation": "Chức năng và liên kết giúp phân biệt hai hình thức. Khu công nghệ cao kết hợp hoạt động tri thức với sản xuất/dịch vụ; khu công nghiệp có sản xuất và hỗ trợ trong phạm vi xác định. Mô tả giả định giúp nhận diện, chưa xác nhận tư cách pháp lí hoặc hiệu quả của khu thực."
    }
  },
  {
    "lessonId": "geo12-b19",
    "grade": 12,
    "kind": "evidence",
    "title": "Chỉ số phát triển khác phần tăng thêm",
    "lead": "Dùng cùng năm gốc để xử lí số liệu Bảng 19.",
    "sectionIds": [
      "geo12-b19-sgk2-t1",
      "geo12-b19-sgk2-t2"
    ],
    "syntheticLabel": "Dữ liệu lịch sử Bảng 19 SGK, nguồn Cục Thống kê; giá trị sản xuất, không phải GDP. Bảng chưa nêu hệ giá cạnh bảng nên không gọi chỉ số tính được là tăng trưởng thực hoặc IIP chính thức.",
    "updatedAt": "2026-11-17",
    "exercise": {
      "table": {
        "title": "Giá trị sản xuất công nghiệp theo Bảng 19 (nghìn tỉ đồng)",
        "columns": [
          "Năm",
          "2010",
          "2015",
          "2020",
          "2024"
        ],
        "rows": [
          [
            "Giá trị sản xuất",
            "3 045,6",
            "6 817,3",
            "11 880,4",
            "16 929,7"
          ]
        ]
      },
      "question": "Lấy 2010=100, cách diễn đạt 2024 nào đúng?",
      "options": [
        "Giá trị tăng thêm khoảng 555,9% và đã chứng minh tăng trưởng thực tương ứng.",
        "Chỉ số khoảng 455,9% nên phần tăng cũng 455,9%.",
        "Giá trị khoảng 5,56% năm gốc.",
        "Giá trị bằng khoảng 555,9% năm gốc, tăng thêm khoảng 455,9%; chưa xác định tăng trưởng thực từ bảng."
      ],
      "answer": 3,
      "explanation": "16929,7/3045,6 × 100≈555,9%; phần tăng lấy 555,9−100≈455,9%. Tỉ số≈5,56 lần khác 5,56%. Giá trị sản xuất không phải GDP; bảng chưa chỉ rõ hệ giá, nên không suy tăng trưởng thực. Chỉ số IIP tổng hợp cần phương pháp, quyền số thích hợp.",
      "notebook": {
        "title": "Phiếu bốn ô — hoàn thiện biểu đồ và nhận xét trong vở",
        "fields": [
          {
            "label": "Dữ liệu và cách vẽ",
            "hint": "Ghi chỉ tiêu, đơn vị, nguồn; chọn biểu đồ cột, đặt tên và ghi bốn năm."
          },
          {
            "label": "Nhận xét quy mô",
            "hint": "Dùng Bảng 19: mức đầu/cuối, số lần, chỉ số và phần tăng; ghi giới hạn hệ giá."
          },
          {
            "label": "Nhận xét cơ cấu",
            "hint": "Dùng Bảng 16.1: nhóm lớn nhất, chênh điểm phần trăm, những khoảng biến động ngược xu hướng chung."
          },
          {
            "label": "Giải thích và giới hạn",
            "hint": "Nêu nhân tố hợp lí, dẫn nguồn; chưa quy chính xác phần tăng cho từng nguyên nhân nếu thiếu dữ kiện."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo12-b20",
    "grade": 12,
    "kind": "evidence",
    "title": "Nhu cầu và khả năng cung ứng dịch vụ",
    "lead": "Dùng bằng chứng để giải thích vì sao nhu cầu lớn vẫn cần điều kiện phục vụ phù hợp.",
    "sectionIds": [
      "geo12-b20-sgk2-t1",
      "geo12-b20-sgk2-t2"
    ],
    "syntheticLabel": "Tình huống giả định để luyện phân tích nhân tố; không phải khảo sát một địa phương thực.",
    "updatedAt": "2026-11-17",
    "prompt": "Đọc ba ghi nhận và tìm nhận xét nối được nhu cầu với điều kiện cung ứng.",
    "hint": "Tách điều làm phát sinh nhu cầu khỏi điều giúp người dân sử dụng dịch vụ.",
    "exercise": {
      "evidence": [
        "Một địa bàn giả định có thêm khu sản xuất và người lao động đến ở, làm nhu cầu giao hàng, mua sắm và đi lại tăng.",
        "Đơn vị bán lẻ đã mở dịch vụ đặt hàng trực tuyến, nhưng một số hộ chưa có kết nối ổn định và chưa biết thao tác.",
        "Chưa có số liệu doanh thu, chi phí hay mức sử dụng trước và sau khi mở dịch vụ."
      ],
      "question": "Nhận xét nào có căn cứ nhất từ tình huống?",
      "options": [
        "Có trang đặt hàng là đủ chứng minh mọi hộ đã tiếp cận thuận lợi.",
        "Khu sản xuất và dân cư tạo nhu cầu; cần bổ sung kết nối, hướng dẫn sử dụng để cải thiện khả năng tiếp cận.",
        "Doanh thu và lợi nhuận chắc chắn tăng cùng một tỉ lệ.",
        "Kết nối internet yếu chứng minh địa bàn không có nhu cầu dịch vụ."
      ],
      "answer": 1,
      "explanation": "Khu sản xuất, lao động và dân cư là bằng chứng về nhu cầu; kết nối và kĩ năng là điều kiện để tiếp cận dịch vụ số. Phương án đúng nối cả hai phía và đề xuất việc phù hợp. Chưa có dữ liệu doanh thu, chi phí hay sử dụng để khẳng định kết quả kinh doanh hoặc mức tiếp cận của tất cả các hộ."
    }
  },
  {
    "lessonId": "geo12-b21",
    "grade": 12,
    "kind": "evidence",
    "title": "Đọc đúng lượng hàng trong bảng vận tải",
    "lead": "So sánh hai mốc SGK và phân biệt vận chuyển với luân chuyển.",
    "sectionIds": [
      "geo12-b21-sgk2-t1"
    ],
    "syntheticLabel": "Dữ liệu SGK Bảng 21.1, tr.90: chọn hai mốc 2010 và 2024, đơn vị nghìn tấn hàng hoá vận chuyển; không phải dữ liệu giả định.",
    "updatedAt": "2026-11-17",
    "prompt": "Đọc tên chỉ tiêu, đơn vị và các loại hình trước khi chọn nhận xét.",
    "hint": "Bảng chưa cho cự li, nên chưa tính được tấn.km hay hiệu quả toàn chuỗi.",
    "exercise": {
      "table": {
        "title": "Hàng hoá vận chuyển theo loại hình, 2010 và 2024 (nghìn tấn; SGK Bảng 21.1)",
        "columns": [
          "Loại hình",
          "2010",
          "2024"
        ],
        "rows": [
          [
            "Đường bộ",
            "587 014",
            "2 029 957"
          ],
          [
            "Đường sắt",
            "7 862",
            "5 092"
          ],
          [
            "Đường thuỷ nội địa",
            "144 227",
            "410 236"
          ],
          [
            "Đường biển",
            "61 593",
            "129 548"
          ],
          [
            "Đường hàng không",
            "190",
            "444"
          ]
        ]
      },
      "question": "Kết luận nào đúng với chỉ tiêu và phạm vi bảng?",
      "options": [
        "Mọi loại hình đều có khối lượng hàng hoá vận chuyển tăng từ 2010 đến 2024.",
        "Đường bộ tăng, đường sắt giảm; cần thêm cự li mới xác định được khối lượng luân chuyển.",
        "Năm 2024, đường hàng không vận chuyển 444 triệu hành khách.",
        "Đường bộ có khối lượng lớn nhất nên chắc chắn có lợi nhuận cao nhất."
      ],
      "answer": 1,
      "explanation": "Đường bộ tăng từ 587.014 lên 2.029.957 nghìn tấn; đường sắt giảm từ 7.862 xuống 5.092 nghìn tấn. Bảng đo lượng hàng vận chuyển, chưa có cự li để tính tấn.km, cũng không có chi phí, doanh thu để suy lợi nhuận. Số 444 của hàng không là nghìn tấn hàng hoá, không phải triệu hành khách."
    }
  },
  {
    "lessonId": "geo12-b22",
    "grade": 12,
    "kind": "evidence",
    "title": "Khách lữ hành và doanh thu có phạm vi nào?",
    "lead": "Dùng đúng dòng tổng để nhận xét phục hồi và tránh đổi lượt khách thành số người.",
    "sectionIds": [
      "geo12-b22-sgk2-t2"
    ],
    "syntheticLabel": "Dữ liệu SGK Bảng 22.2, tr.98, chọn ba mốc. Chỉ gồm khách và doanh thu do cơ sở lữ hành phục vụ, không gồm khách Việt Nam đi nước ngoài; không phải tổng thu toàn ngành.",
    "updatedAt": "2026-11-17",
    "prompt": "Đối chiếu cả phạm vi khách, đơn vị và năm khi chọn kết luận.",
    "hint": "Lượt khách có thể lặp lại cùng một người; doanh thu lữ hành khác tổng thu của mọi dịch vụ du lịch.",
    "exercise": {
      "table": {
        "title": "Khách và doanh thu do cơ sở lữ hành phục vụ (SGK Bảng 22.2)",
        "columns": [
          "Chỉ tiêu",
          "2019",
          "2020",
          "2024"
        ],
        "rows": [
          [
            "Tổng khách (triệu lượt người)",
            "17,5",
            "8,3",
            "33,6"
          ],
          [
            "Doanh thu du lịch (nghìn tỉ đồng)",
            "44,7",
            "16,5",
            "79,0"
          ]
        ]
      },
      "question": "Nhận xét nào giữ đúng phạm vi và giới hạn dữ liệu?",
      "options": [
        "Năm 2024 có chính xác 33,6 triệu người khác nhau đi du lịch trong cả nước.",
        "Doanh thu toàn bộ ngành du lịch năm 2024 chắc chắn chỉ có 79,0 nghìn tỉ đồng.",
        "Khách và doanh thu lữ hành năm 2024 đều vượt 2019; bảng chưa cho biết tổng khách mọi hình thức du lịch hoặc lợi nhuận.",
        "Doanh thu tăng chứng minh toàn bộ tài nguyên ở mọi điểm đến đã được bảo tồn tốt hơn."
      ],
      "answer": 2,
      "explanation": "Tổng khách tăng từ 17,5 lên 33,6 triệu lượt người, doanh thu từ 44,7 lên 79,0 nghìn tỉ đồng giữa 2019 và 2024. Nhận xét chỉ đúng trong phạm vi cơ sở lữ hành của bảng. Lượt không phải số người duy nhất; doanh thu không phải lợi nhuận hoặc tổng thu toàn ngành. Bảng không có bằng chứng về mọi tác động môi trường."
    }
  },
  {
    "lessonId": "geo12-b23",
    "grade": 12,
    "kind": "evidence",
    "title": "Quảng bá một dịch vụ bằng thông tin đã kiểm tra",
    "lead": "Lập bốn phần theo SGK rồi chuyển thành đoạn giới thiệu có nét riêng.",
    "sectionIds": [
      "geo12-b23-sgk2-t1",
      "geo12-b23-sgk2-t2",
      "geo12-b23-sgk2-t3"
    ],
    "syntheticLabel": "Tình huống và tên làng Mây Tre đều giả định, không phải thông tin quảng bá một địa điểm có thật. Phiếu trống dùng cho đối tượng địa phương do em xác minh.",
    "updatedAt": "2026-11-17",
    "prompt": "Chọn cách giới thiệu không vượt bằng chứng; sau đó dùng phiếu để chuẩn bị đoạn viết của em.",
    "hint": "Giữ đủ tên, ý nghĩa; điều kiện; tình hình; hướng phát triển. Ghi nguồn cho điều đã biết và đánh dấu đề xuất.",
    "exercise": {
      "evidence": [
        "Trong tình huống giả định, người phụ trách xác nhận làng Mây Tre có hoạt động hướng dẫn đan lát vào cuối tuần.",
        "Nhóm học sinh quan sát một buổi, ghi nhận dụng cụ, người hướng dẫn và nơi trưng bày sản phẩm.",
        "Chưa có số khách nhiều năm, doanh thu, chi phí hoặc khảo sát thu nhập hộ; kế hoạch mở thêm buổi mới là đề xuất."
      ],
      "question": "Cách viết nào phù hợp nhất với bằng chứng?",
      "options": [
        "Theo thông tin đã kiểm tra trong tình huống, Mây Tre có trải nghiệm đan lát cuối tuần; có thể đề xuất cải thiện hướng dẫn và bảo vệ môi trường, còn số khách, thu nhập cần tìm hiểu thêm.",
        "Làng đã mở hoạt động hằng ngày và mọi hộ đều tăng gấp đôi lợi nhuận.",
        "Một buổi quan sát đủ chứng minh số khách cả năm tăng nhanh nhất vùng.",
        "Kế hoạch mở thêm buổi chứng minh dịch vụ mới đã hoạt động đầy đủ."
      ],
      "answer": 0,
      "explanation": "Bằng chứng xác nhận hoạt động cuối tuần và các yếu tố quan sát trong một buổi. Chưa có dữ liệu để khẳng định xu hướng khách, thu nhập hay lợi nhuận. Kế hoạch cần ghi là đề xuất, tách khỏi hiện trạng. Cách giới thiệu có căn cứ vẫn có thể nêu nét riêng và hướng phát triển mà không phóng đại.",
      "notebook": {
        "title": "Bốn ý chuẩn bị đoạn giới thiệu địa phương",
        "fields": [
          {
            "label": "Giới thiệu chung",
            "hint": "Ghi tên, vị trí, ý nghĩa và nét độc đáo của một hoạt động thương mại hoặc sản phẩm du lịch; lưu nguồn và ngày kiểm tra."
          },
          {
            "label": "Điều kiện, tiềm năng phát triển",
            "hint": "Chọn lợi thế liên quan về tài nguyên, văn hoá, dân cư, thị trường, giao thông, lao động hoặc cơ sở phục vụ; chỉ rõ căn cứ."
          },
          {
            "label": "Tình hình phát triển",
            "hint": "Ghi hoạt động, cách phục vụ hoặc số liệu đã xác minh; có năm, đơn vị, phạm vi và nguồn, đánh dấu thông tin còn thiếu."
          },
          {
            "label": "Hướng phát triển",
            "hint": "Đề xuất việc khả thi gắn chất lượng, môi trường và lợi ích cộng đồng; tách đề xuất khỏi việc đã làm rồi viết thành đoạn ngắn."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo12-b24",
    "grade": 12,
    "kind": "evidence",
    "title": "Số trâu giảm, tỉ trọng vẫn tăng?",
    "lead": "Đọc số lượng và tỉ lệ so với cả nước như hai chỉ tiêu có mẫu số khác nhau.",
    "sectionIds": [
      "geo12-b24-sgk2-t2"
    ],
    "syntheticLabel": "Trích bảng 24 SGK tr.108, số trâu của vùng năm 2010 và 2024; đơn vị nghìn con và % đàn trâu cả nước từng năm, theo phạm vi vùng trong SGK bản 2026. Không ghép với chuỗi vùng cũ chưa quy đổi.",
    "updatedAt": "2026-11-17",
    "prompt": "Tính chênh số lượng và chênh tỉ trọng riêng; ghi đúng nghìn con và điểm phần trăm.",
    "hint": "Tỉ trọng dùng tổng đàn cả nước cùng năm làm mẫu số; mẫu số cũng có thể thay đổi.",
    "exercise": {
      "table": {
        "title": "Đàn trâu Trung du và miền núi phía Bắc theo bảng 24 SGK",
        "columns": [
          "Chỉ tiêu",
          "2010",
          "2024"
        ],
        "rows": [
          [
            "Số lượng (nghìn con)",
            "1 601,3",
            "1 130,1"
          ],
          [
            "Tỉ lệ so với đàn trâu cả nước (%)",
            "54,9",
            "55,6"
          ]
        ]
      },
      "evidence": [
        "Các số cùng chỉ tiêu và năm trong bảng SGK; chưa có dữ kiện giải thích nguyên nhân thay đổi đàn.",
        "Tỉ trọng không phải số lượng tuyệt đối; cần xét tổng đàn cả nước từng năm khi giải thích."
      ],
      "question": "Nhận xét nào được bảng hỗ trợ?",
      "options": [
        "Số trâu giảm 471,2 nghìn con, trong khi tỉ trọng tăng 0,7 điểm phần trăm; không có mâu thuẫn vì mẫu số cả nước thay đổi.",
        "Tỉ trọng tăng 0,7% chứng minh đàn trâu vùng tăng 0,7 triệu con.",
        "Số trâu giảm nên tỉ trọng bắt buộc giảm cùng mức.",
        "Bảng chứng minh nguyên nhân giảm hoàn toàn là do thiếu thức ăn."
      ],
      "answer": 0,
      "explanation": "1 130,1−1 601,3=−471,2 nghìn con; 55,6−54,9=0,7 điểm phần trăm. Số lượng vùng giảm vẫn có thể đi cùng tỉ trọng tăng khi tổng đàn cả nước giảm nhanh hơn. Bảng hỗ trợ nhận xét xu hướng, chưa xác định nguyên nhân; không đổi điểm phần trăm thành số con."
    }
  },
  {
    "lessonId": "geo12-b25",
    "grade": 12,
    "kind": "evidence",
    "title": "Đọc nguồn nhân lực qua ba chỉ tiêu",
    "lead": "Tách quy mô dân số, tham gia lực lượng lao động và chỉ tiêu đào tạo trước khi nhận xét.",
    "sectionIds": [
      "geo12-b25-sgk2-t1",
      "geo12-b25-sgk2-t2"
    ],
    "syntheticLabel": "Dữ liệu bảng 25 SGK tr.113, Đồng bằng sông Hồng năm 2010 và 2024; giữ tên chỉ tiêu, triệu người và %, theo phạm vi vùng SGK bản 2026. Dân số 24,8 triệu là số làm tròn trong bảng, khác mức ghi chi tiết 24,75 triệu ở phần văn bản tr.110.",
    "updatedAt": "2026-11-17",
    "prompt": "Chênh tỉ lệ dùng điểm phần trăm; không lấy mọi tỉ lệ nhân trực tiếp tổng dân khi khác đối tượng.",
    "hint": "Lực lượng lao động khác số người có việc làm; bảng đào tạo không đo năng suất hay chất lượng của từng người.",
    "exercise": {
      "table": {
        "title": "Một số tiêu chí dân số và lao động theo bảng 25 SGK",
        "columns": [
          "Tiêu chí",
          "2010",
          "2024"
        ],
        "rows": [
          [
            "Số dân (triệu người)",
            "20,4",
            "24,8"
          ],
          [
            "Tỉ lệ lực lượng lao động từ 15 tuổi trở lên so với số dân (%)",
            "57,8",
            "49,6"
          ],
          [
            "Tỉ lệ lao động đã qua đào tạo (%)",
            "20,4",
            "39,2"
          ]
        ]
      },
      "evidence": [
        "Giữ đúng từng chỉ tiêu của SGK; bảng không cho năng suất lao động hoặc tình trạng việc làm của từng người.",
        "Khi đối chiếu nguồn khác, cần kiểm tra định nghĩa đào tạo, mẫu số và phạm vi địa giới."
      ],
      "question": "Nhận xét nào phù hợp với bảng?",
      "options": [
        "Năm 2024 có đúng 39,2% toàn bộ dân số đang có việc làm năng suất cao.",
        "Tỉ lệ lực lượng lao động giảm chứng minh tổng số người lao động giảm đúng 8,2 triệu.",
        "Chỉ tiêu lao động đã qua đào tạo tăng 18,8 điểm phần trăm; chưa đủ để kết luận mọi lao động đều có năng suất cao.",
        "Có thể lấy dân số vùng cũ bất kì nhân 39,2% để tính lao động đào tạo của vùng cập nhật."
      ],
      "answer": 2,
      "explanation": "39,2−20,4=18,8 điểm phần trăm. Đây là thay đổi của chỉ tiêu đào tạo trong bảng, không phải số người hoặc thước đo trực tiếp năng suất. Tỉ lệ lực lượng lao động dùng tổng dân làm mẫu số và khác chỉ tiêu có việc làm; không ghép dữ liệu khác địa giới hay khác định nghĩa."
    }
  },
  {
    "lessonId": "geo12-b26",
    "grade": 12,
    "kind": "evidence",
    "title": "Cảng nối với hậu phương ra sao?",
    "lead": "Dùng bằng chứng để chọn trọng tâm báo cáo và nêu điều còn phải tìm.",
    "sectionIds": [
      "geo12-b26-sgk2-t1",
      "geo12-b26-sgk2-t2",
      "geo12-b26-sgk2-t3"
    ],
    "syntheticLabel": "Tình huống và bảng hoàn toàn giả định để luyện báo cáo; không phải số liệu của cảng thật hoặc hiện trạng Đồng bằng sông Hồng. Hai phương án cùng nguồn hàng và năng lực bến, chỉ cung cấp thời gian một chặng vận tải.",
    "updatedAt": "2026-11-17",
    "prompt": "Phân biệt bằng chứng về kết nối với kết luận về lợi nhuận và môi trường toàn vùng.",
    "hint": "Thời gian một chặng giảm hỗ trợ nhận xét kết nối; để xét lợi nhuận hoặc phát thải cần thêm dữ liệu.",
    "exercise": {
      "table": {
        "title": "Hai phương án kết nối cảng trong tình huống giả định",
        "columns": [
          "Chỉ tiêu",
          "Phương án A",
          "Phương án B"
        ],
        "rows": [
          [
            "Năng lực bến thiết kế (nghìn tấn/năm)",
            "200",
            "200"
          ],
          [
            "Thời gian một chuyến từ kho đến cảng (phút)",
            "90",
            "60"
          ],
          [
            "Chi phí, doanh thu, phát thải",
            "Chưa có dữ liệu",
            "Chưa có dữ liệu"
          ]
        ]
      },
      "evidence": [
        "Cùng tuyến hàng và điều kiện đo thời gian giả định; chưa có lượng hàng thực tế qua bến.",
        "Bài báo cáo cần xét tiềm năng, thực trạng và định hướng, nêu rõ dữ liệu nào là giả định."
      ],
      "question": "Kết luận nào bám dữ kiện và chỉ ra nhu cầu nghiên cứu tiếp?",
      "options": [
        "B chắc chắn có lợi nhuận cao hơn A vì thời gian ngắn hơn.",
        "Bến có năng lực 200 nghìn tấn/năm nên lượng hàng thực tế luôn đúng 200 nghìn tấn.",
        "Phương án B đã giải quyết hết ô nhiễm của cả vùng.",
        "B giảm 30 phút cho chặng kho – cảng; cần thêm lượng hàng, chi phí và dữ liệu môi trường để đánh giá hiệu quả tổng thể."
      ],
      "answer": 3,
      "explanation": "90−60=30 phút, tương đương giảm một phần ba thời gian so với A trong điều kiện giả định. Điều này hỗ trợ vai trò kết nối hậu phương; chưa có dữ liệu chứng minh lợi nhuận, lượng hàng thực tế hay ô nhiễm. Trong báo cáo, nối bằng chứng với nhận xét đúng phạm vi và ghi rõ điều cần tìm thêm.",
      "notebook": {
        "title": "Phiếu báo cáo kinh tế biển",
        "fields": [
          {
            "label": "Trọng tâm và phạm vi",
            "hint": "Chọn cảng – hậu phương, du lịch biển đảo hoặc thuỷ sản; xác định địa bàn và câu hỏi trong vùng theo SGK 2026."
          },
          {
            "label": "Tiềm năng và nguồn",
            "hint": "Ghi lợi thế tự nhiên, kinh tế – xã hội; ít nhất hai nguồn, năm, đơn vị và phạm vi địa giới."
          },
          {
            "label": "Thực trạng và bằng chứng",
            "hint": "Nêu hoạt động, quy mô hoặc liên kết có dẫn chứng; tách số liệu thực, giả định, mục tiêu và thông tin còn thiếu."
          },
          {
            "label": "Định hướng và kết luận",
            "hint": "Đề xuất gắn lợi thế hoặc hạn chế đã chứng minh với kết nối, bảo tồn, môi trường; ghi giới hạn kết luận."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo12-b27",
    "grade": 12,
    "kind": "evidence",
    "title": "Tổng diện tích rừng tăng nói lên điều gì?",
    "lead": "Đọc từng bộ phận trước khi kết luận về diễn biến rừng Bắc Trung Bộ.",
    "sectionIds": [
      "geo12-b27-sgk2-t2"
    ],
    "syntheticLabel": "Dữ liệu từ hình 27.3, SGK Địa lí 12 điện tử 2026, tr.125; các mốc 2010–2024 theo phạm vi Bắc Trung Bộ của bản sách. Đơn vị: nghìn ha. Không phải đo đạc hiện trạng năm 2026.",
    "updatedAt": "2026-11-17",
    "prompt": "Đối chiếu tổng diện tích với rừng tự nhiên và rừng trồng, rồi chọn nhận xét đủ căn cứ.",
    "hint": "Tổng bằng hai bộ phận cộng lại. “Tăng từ đầu đến cuối kỳ” khác với “tăng liên tục ở mọi mốc”.",
    "exercise": {
      "table": {
        "title": "Diện tích rừng Bắc Trung Bộ theo hình 27.3 SGK (nghìn ha)",
        "columns": [
          "Năm",
          "Rừng tự nhiên",
          "Rừng trồng",
          "Tổng diện tích rừng"
        ],
        "rows": [
          [
            "2010",
            "2 127,3",
            "679,9",
            "2 807,2"
          ],
          [
            "2015",
            "2 236,0",
            "809,0",
            "3 045,0"
          ],
          [
            "2020",
            "2 205,5",
            "921,2",
            "3 126,7"
          ],
          [
            "2024",
            "2 203,0",
            "966,3",
            "3 169,3"
          ]
        ]
      },
      "question": "Nhận xét nào phù hợp nhất với bảng?",
      "options": [
        "Tổng diện tích rừng tăng nên diện tích rừng tự nhiên chắc chắn tăng liên tục ở mọi mốc.",
        "Rừng trồng tăng nên có thể thay thế mọi chức năng của rừng tự nhiên.",
        "Tổng diện tích và rừng trồng tăng; rừng tự nhiên năm 2024 thấp hơn năm 2015 nên vẫn cần bảo vệ nghiêm.",
        "Số liệu diện tích đủ chứng minh toàn bộ hệ sinh thái rừng đã phục hồi hoàn toàn."
      ],
      "answer": 2,
      "explanation": "Tổng tăng 362,1 nghìn ha từ 2010 đến 2024, rừng trồng tăng 286,4 nghìn ha. Rừng tự nhiên năm 2024 ít hơn năm 2015 là 33,0 nghìn ha, nên không tăng liên tục. Diện tích không cho biết đầy đủ chất lượng hay đa dạng sinh học; rừng trồng không thay mọi chức năng rừng tự nhiên. Bảo vệ rừng đầu nguồn còn hỗ trợ đất, nước, sản xuất và du lịch ở hạ lưu.",
      "notebook": {
        "title": "Phiếu đọc diễn biến rừng",
        "fields": [
          {
            "label": "Chỉ tiêu, phạm vi, đơn vị",
            "hint": "Ghi nguồn SGK, vùng, bốn năm và đơn vị nghìn ha."
          },
          {
            "label": "So sánh từng bộ phận",
            "hint": "Tính thay đổi tổng rừng, rừng trồng và rừng tự nhiên; kiểm tra đầu–cuối và từng mốc."
          },
          {
            "label": "Kết luận có giới hạn",
            "hint": "Nêu điều bảng chứng minh và một điều cần thêm bằng chứng, như chất lượng rừng."
          },
          {
            "label": "Liên hệ giữa các ngành",
            "hint": "Giải thích bảo vệ rừng hỗ trợ nước tưới, nuôi thuỷ sản hoặc du lịch như thế nào."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo12-b28",
    "grade": 12,
    "kind": "evidence",
    "title": "Phối hợp sản xuất trong mùa khô",
    "lead": "Chọn một kế hoạch vừa đủ nước vừa giữ chuỗi sản xuất, chế biến và vận chuyển.",
    "sectionIds": [
      "geo12-b28-sgk2-t2",
      "geo12-b28-sgk2-t3"
    ],
    "syntheticLabel": "Tình huống và toàn bộ số liệu giả định cho một cụm sản xuất ở Nam Trung Bộ trong một mùa khô. Không mô tả địa phương, lưu vực hay dự án thật; các lượng đều là nghìn m³ trong cùng mùa.",
    "updatedAt": "2026-11-17",
    "prompt": "So nhu cầu với lượng nước có thể phân bổ, sau khi đã dành nước sinh hoạt và môi trường theo giả định.",
    "hint": "Nhu cầu ban đầu là 50 + 15 = 65 nghìn m³, vượt khả năng phân bổ 60 nghìn m³. Tìm cách giảm nhu cầu có căn cứ và phối hợp các khâu.",
    "exercise": {
      "evidence": [
        "Theo giả định, 60 nghìn m³ là lượng còn có thể phân bổ cho hai hoạt động trong bảng, sau khi đã dành đủ nước sinh hoạt và duy trì môi trường.",
        "Nhóm kĩ thuật xác nhận tưới tiết kiệm có thể giảm nhu cầu của vùng nguyên liệu từ 50 xuống 45 nghìn m³ trong mùa này mà vẫn đạt kế hoạch sản lượng giả định.",
        "Cơ sở chế biến cần đủ 15 nghìn m³ để vận hành theo kế hoạch; kho và tuyến vận tải ra cảng đã đủ công suất, cần thống nhất lịch giao hàng. Chưa có dữ liệu doanh thu, chi phí hay giá xuất khẩu."
      ],
      "table": {
        "title": "Kế hoạch nước của cụm sản xuất giả định (nghìn m³ trong cùng mùa khô)",
        "columns": [
          "Hoạt động hoặc giới hạn",
          "Lượng nước"
        ],
        "rows": [
          [
            "Khả năng phân bổ cho hai hoạt động",
            "60"
          ],
          [
            "Tưới vùng nguyên liệu theo cách cũ",
            "50"
          ],
          [
            "Chế biến nông sản",
            "15"
          ],
          [
            "Tưới vùng nguyên liệu khi áp dụng giải pháp đã kiểm tra",
            "45"
          ]
        ]
      },
      "question": "Phương án nào đáp ứng các điều kiện của tình huống?",
      "options": [
        "Giữ cách tưới cũ và nước chế biến, rồi khẳng định mở thêm cầu cảng sẽ làm nhu cầu 65 nghìn m³ tự giảm xuống 60.",
        "Áp dụng tưới tiết kiệm 45 nghìn m³, giữ 15 nghìn m³ cho chế biến; phối hợp lịch cấp nước, chế biến và giao hàng ra cảng.",
        "Dành toàn bộ 60 nghìn m³ cho tưới, dừng chế biến nhưng vẫn khẳng định chuỗi sản xuất hoàn thành đúng kế hoạch.",
        "Giữ tổng nhu cầu 65 nghìn m³ và lấy thêm từ phần đã dành cho sinh hoạt, môi trường mà không điều chỉnh điều kiện giả định."
      ],
      "answer": 1,
      "explanation": "Giải pháp đã kiểm tra làm nhu cầu tưới còn 45 nghìn m³; cộng 15 cho chế biến bằng đúng 60 nghìn m³ có thể phân bổ. Thống nhất lịch giữa vùng nguyên liệu, cơ sở chế biến và vận tải giúp các khâu hỗ trợ nhau. Mở cầu cảng không tự giải quyết thiếu nước; dừng chế biến không đạt kế hoạch chuỗi; lấy nước sinh hoạt, môi trường vi phạm điều kiện tình huống. Chưa có doanh thu, chi phí nên chưa thể kết luận phương án có lợi nhuận cao nhất. Đây là bài tập giả định, không phải khuyến nghị vận hành một lưu vực thật."
    }
  }
];
