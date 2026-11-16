import type { VisualLessonSpec } from '../types/visualLearning';

export const GRADE_9_SERVICES_REGIONS_VISUALS: Omit<VisualLessonSpec, 'reviewStatus'>[] = [
  {
    "lessonId": "geo9-b09",
    "grade": 9,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Chú giải trước, nhận xét sau",
    "lead": "Phân biệt hình thức tổ chức từ một chú giải tự đặt.",
    "sectionIds": [
      "geo9-b09-sgk-1",
      "geo9-b09-sgk-2"
    ],
    "syntheticLabel": "Sơ đồ và địa danh P/Q/X/Y giả định. Chú giải ■/★ được đặt riêng cho bài tập, không thay kí hiệu hình 8.1 SGK. Kí hiệu cho biết loại hình, chưa cho diện tích, sản lượng hoặc ranh giới hành chính thực.",
    "exercise": {
      "question": "Theo chú giải của bài tập, nhận xét nào có căn cứ?",
      "options": [
        "P là khu công nghệ cao vì tên ngắn hơn Q.",
        "Q chắc chắn có sản lượng lớn hơn P vì dùng hình ngôi sao.",
        "P là khu công nghiệp ở X, Q là khu công nghệ cao ở Y; chưa biết nơi nào có quy mô lớn hơn.",
        "X và Y là toàn bộ diện tích của hai khu công nghiệp."
      ],
      "answer": 2,
      "explanation": "Phải đọc chú giải trước: ■ là khu công nghiệp, ★ là khu công nghệ cao. Đối chiếu tên và địa phương cho P/X, Q/Y. Hình dạng kí hiệu không phải thang quy mô; cần dữ liệu khác để so diện tích hoặc sản lượng. Với bản đồ thật, ghi tên, năm và phạm vi hành chính đúng theo tài liệu.",
      "table": {
        "title": "Vị trí theo chú giải riêng · giả định",
        "columns": [
          "Khu",
          "Kí hiệu",
          "Địa phương"
        ],
        "rows": [
          [
            "P",
            "■",
            "X"
          ],
          [
            "Q",
            "★",
            "Y"
          ]
        ]
      },
      "evidence": [
        "Chú giải riêng: ■ khu công nghiệp; ★ khu công nghệ cao."
      ]
    }
  },
  {
    "lessonId": "geo9-b10",
    "grade": 9,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Tấn hàng khác tấn.km",
    "lead": "So khối lượng hàng và khối lượng luân chuyển.",
    "sectionIds": [
      "geo9-b10-sgk-2"
    ],
    "syntheticLabel": "Hai tuyến trong cùng một kì giả định, mỗi lô đi hết cự li đã ghi, không có chặng trùng tính. Chưa có thời gian, giá cước, mức phát thải; không phải thống kê vận tải Việt Nam.",
    "exercise": {
      "question": "Tuyến nào có khối lượng luân chuyển lớn hơn?",
      "options": [
        "A vì 100 tấn luôn lớn hơn mọi chỉ tiêu của B.",
        "B đạt 16000 tấn.km, lớn hơn A 10000 tấn.km dù khối lượng hàng ít hơn.",
        "A và B bằng nhau vì đều vận chuyển hàng.",
        "B có 16000 tấn hàng và chắc chắn chi phí thấp hơn."
      ],
      "answer": 1,
      "explanation": "Khối lượng luân chuyển = khối lượng hàng × cự li: A = 100 × 100 = 10000 tấn.km; B = 80 × 200 = 16000 tấn.km. B chở ít tấn hơn nhưng đi xa hơn. Không đổi tấn.km thành tấn hoặc suy nhanh/rẻ/ít phát thải khi bảng chưa cho dữ liệu.",
      "table": {
        "title": "Hai lô hàng · giả định",
        "columns": [
          "Tuyến",
          "Hàng (tấn)",
          "Cự li (km)"
        ],
        "rows": [
          [
            "A",
            "100",
            "100"
          ],
          [
            "B",
            "80",
            "200"
          ]
        ]
      }
    }
  },
  {
    "lessonId": "geo9-b11",
    "grade": 9,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Mục tiêu chưa phải kết quả",
    "lead": "Đọc loại nguồn trước khi tính mức thực hiện.",
    "sectionIds": [
      "geo9-b11-sgk-1",
      "geo9-b11-sgk-2",
      "geo9-b11-sgk-3"
    ],
    "syntheticLabel": "Một điểm du lịch và năm N giả định, cùng cách đếm lượt ở hai nguồn. Một người có thể có nhiều lượt. Đây không phải chỉ tiêu hay kết quả du lịch của địa phương thực.",
    "exercise": {
      "question": "Nhận xét nào dùng đúng hai nguồn?",
      "options": [
        "Đã đạt 200 nghìn lượt vì kế hoạch ghi như vậy.",
        "160 nghìn lượt nghĩa là chắc chắn có 160 nghìn người khác nhau.",
        "Không cần đọc báo cáo thực hiện nếu đã có mục tiêu.",
        "Báo cáo ghi 160 nghìn lượt, bằng 80% mục tiêu 200 nghìn lượt; chưa xác định số người khác nhau."
      ],
      "answer": 3,
      "explanation": "Mục tiêu là mức mong muốn, báo cáo thực hiện là kết quả ghi nhận theo phạm vi nguồn. 160/200 × 100% = 80%, còn thiếu 40 nghìn lượt so với mục tiêu. Lượt và người khác nhau. Khi mô tả xu hướng mới, cần biểu hiện cụ thể, nguồn, kết quả cùng năm/phạm vi và giới hạn, không chỉ dẫn một chỉ tiêu tương lai.",
      "table": {
        "title": "Hai loại tư liệu cho cùng năm N · giả định",
        "columns": [
          "Nguồn",
          "Chỉ tiêu",
          "Nghìn lượt"
        ],
        "rows": [
          [
            "Kế hoạch",
            "Mục tiêu năm N",
            "200"
          ],
          [
            "Báo cáo",
            "Thực hiện năm N",
            "160"
          ]
        ]
      },
      "notebook": {
        "title": "Phiếu tìm hiểu xu hướng",
        "fields": [
          {
            "label": "Xu hướng và phạm vi",
            "hint": "Chọn thương mại hoặc du lịch; ghi nơi và thời gian."
          },
          {
            "label": "Nguồn và loại dữ liệu",
            "hint": "Ghi tác giả/cơ quan, ngày; đánh dấu mục tiêu, dự báo hay thực hiện."
          },
          {
            "label": "Biểu hiện và bằng chứng",
            "hint": "Mô tả cách làm mới và kết quả mà nguồn hỗ trợ."
          },
          {
            "label": "Tác động và giới hạn",
            "hint": "Nêu lợi ích, điều kiện, nhóm chịu tác động và thông tin cần thêm."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo9-b12",
    "grade": 9,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Tiềm năng thuỷ điện cần những điều kiện nào?",
    "lead": "Nối điều kiện tự nhiên với khảo sát cần bổ sung.",
    "sectionIds": [
      "geo9-b12-sgk-2",
      "geo9-b12-sgk-4"
    ],
    "syntheticLabel": "Tình huống giả định ở một lưu vực miền núi, không phải đề xuất dự án. Chưa có chuỗi dòng chảy, khảo sát địa chất, đánh giá môi trường hoặc khả năng đấu nối; không đo sản lượng điện thực tế.",
    "exercise": {
      "question": "Kết luận nào phù hợp với thông tin?",
      "options": [
        "Có cơ sở tự nhiên cho tiềm năng thuỷ điện, nhưng cần khảo sát dòng chảy theo mùa và các điều kiện khác trước khi đánh giá dự án.",
        "Sông dốc nên chắc chắn phát cùng công suất quanh năm.",
        "Có mỏ khoáng sản nghĩa là không cần xem nguồn nước khi xây thuỷ điện.",
        "Chỉ cần độ cao của núi là tính được chính xác điện sản xuất trong năm."
      ],
      "answer": 0,
      "explanation": "Nguồn nước và độ chênh cao là điều kiện tự nhiên của thuỷ năng. Dòng chảy theo mùa ảnh hưởng khả năng phát điện; địa chất, môi trường, dân cư, vốn, công nghệ và lưới cũng cần đánh giá. Tiềm năng không phải sản lượng đã sản xuất; không suy số điện hay sự phù hợp dự án từ một lợi thế.",
      "evidence": [
        "Lưu vực có đoạn sông chênh cao lớn.",
        "Lượng nước thay đổi giữa mùa mưa và mùa khô.",
        "Chưa có số liệu điện phát, địa chất, môi trường và đấu nối."
      ]
    }
  },
  {
    "lessonId": "geo9-b13",
    "grade": 9,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Tỉ trọng giảm, giá trị có giảm?",
    "lead": "Tính giá trị một khu vực kinh tế từ tổng và tỉ trọng.",
    "sectionIds": [
      "geo9-b13-sgk-5"
    ],
    "syntheticLabel": "Vùng và hai kì giả định giữ cùng ranh giới, cách tính và mặt bằng giá. Tỉ trọng là công nghiệp–xây dựng trong toàn bộ GRDP. Không phải số liệu Đồng bằng sông Hồng và chưa đo phân bố lợi ích từng người.",
    "exercise": {
      "question": "Nhận xét nào đúng?",
      "options": [
        "Tỉ trọng giảm 5 điểm phần trăm nên giá trị chắc chắn giảm.",
        "Giá trị là 30 tỉ đồng rồi 25 tỉ đồng vì không cần đọc tổng.",
        "Giá trị tăng từ 30 lên 37,5 tỉ đồng dù tỉ trọng giảm 5 điểm phần trăm.",
        "Tỉ trọng 25% nghĩa là mọi hộ làm công nghiệp đều có thu nhập bằng nhau."
      ],
      "answer": 2,
      "explanation": "Kì 1: 100 × 30% = 30 tỉ đồng; kì 2: 150 × 25% = 37,5 tỉ đồng. Giá trị tăng 7,5 tỉ đồng trong khi tỉ trọng giảm từ 30% xuống 25%, tức 5 điểm phần trăm. Tỉ trọng phụ thuộc cả bộ phận và tổng; chưa thể suy thu nhập từng người từ chỉ tiêu vùng.",
      "table": {
        "title": "Tổng và bộ phận · giả định",
        "columns": [
          "Kì",
          "GRDP (tỉ đồng)",
          "Công nghiệp–xây dựng (%)"
        ],
        "rows": [
          [
            "1",
            "100",
            "30"
          ],
          [
            "2",
            "150",
            "25"
          ]
        ]
      }
    }
  },
  {
    "lessonId": "geo9-b14",
    "grade": 9,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Từ rừng đầu nguồn đến dải ven biển",
    "lead": "Xem mối liên hệ giữa các phần lãnh thổ.",
    "sectionIds": [
      "geo9-b14-sgk-2",
      "geo9-b14-sgk-5"
    ],
    "syntheticLabel": "Sơ đồ quan hệ giản lược theo hướng tây–đông, không phải lát cắt đo đạc và không đại diện mọi địa điểm Bắc Trung Bộ. Tình huống giả định chưa có lượng mưa, độ dốc, lưu lượng hoặc tải lượng trầm tích.",
    "exercise": {
      "question": "Cách giải thích nào thể hiện liên hệ có điều kiện?",
      "options": [
        "Rừng miền núi không liên quan đến vùng hạ lưu.",
        "Mất lớp phủ đầu nguồn có thể tăng xói mòn, ảnh hưởng sông và vùng hạ lưu; cần quản lí cả lưu vực khi phát triển ven biển.",
        "Có bờ biển nên mọi hoạt động đều không cần nước ngọt.",
        "Sơ đồ đủ để tính chính xác lượng bùn ra biển năm sau."
      ],
      "answer": 1,
      "explanation": "Các phần lãnh thổ có thể liên hệ qua dòng nước, vật chất, giao thông và kinh tế. Bảo vệ rừng/đất đầu nguồn góp phần hạn chế xói mòn, hỗ trợ sử dụng nước và môi trường hạ lưu; mức ảnh hưởng cụ thể còn phụ thuộc mưa, địa hình và cách sử dụng đất. Không biến sơ đồ quan hệ thành dự báo định lượng.",
      "evidence": [
        "Phía tây: đồi núi, rừng và đầu nguồn sông.",
        "Ở giữa: đồng bằng tương đối hẹp, sản xuất và dân cư.",
        "Phía đông: cửa sông, bờ biển, nuôi trồng và du lịch.",
        "Tình huống: đề xuất bỏ lớp phủ trên đất dốc đầu nguồn."
      ]
    }
  },
  {
    "lessonId": "geo9-b15",
    "grade": 9,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Cùng mưa, tác động có giống nhau?",
    "lead": "Đọc dữ kiện địa phương trước khi giải thích thiệt hại.",
    "sectionIds": [
      "geo9-b15-sgk-1",
      "geo9-b15-sgk-3"
    ],
    "syntheticLabel": "Dùng dữ kiện giả định của cụm ôn tập: mỗi khu 100 hộ, cùng lượng mưa trong một sự kiện. A trũng và thoát nước hạn chế; B cao độ an toàn hơn và thoát nước tốt. Không phải cảnh báo, dự báo hoặc số liệu thiên tai thực.",
    "exercise": {
      "question": "Kết luận nào có đủ căn cứ?",
      "options": [
        "Cùng mưa nên mọi điều kiện khác đều giống nhau.",
        "Một lần ngập đủ chứng minh biến đổi khí hậu là nguyên nhân duy nhất.",
        "A có 40% hộ ngập, B 10%; tác động khác nhau còn liên quan địa hình, phơi bày và khả năng thoát nước.",
        "B không có rủi ro thiên tai nào vì có ít hộ ngập hơn."
      ],
      "answer": 2,
      "explanation": "A: 40/100 = 40%; B: 10/100 = 10%, chênh 30 điểm phần trăm. Mưa là hiểm hoạ, nhưng nơi ở, địa hình và khả năng ứng phó ảnh hưởng tác động. Một sự kiện chưa đủ để xác định xu thế khí hậu hoặc quy kết nguyên nhân duy nhất. Biện pháp cần phù hợp đánh giá địa phương và hướng dẫn của cơ quan có trách nhiệm.",
      "table": {
        "title": "Hai khu cùng sự kiện · giả định",
        "columns": [
          "Khu",
          "Tổng hộ",
          "Hộ ngập"
        ],
        "rows": [
          [
            "A",
            "100",
            "40"
          ],
          [
            "B",
            "100",
            "10"
          ]
        ]
      },
      "notebook": {
        "title": "Phiếu tìm hiểu thiên tai và khí hậu",
        "fields": [
          {
            "label": "Hiện tượng, nơi và thời gian",
            "hint": "Chọn một vấn đề, ghi phạm vi và nguồn."
          },
          {
            "label": "Bằng chứng và loại thông tin",
            "hint": "Tách quan trắc/sự kiện với chuỗi khí hậu, kịch bản hoặc dự báo."
          },
          {
            "label": "Tác động và điều kiện địa phương",
            "hint": "Nêu hiểm hoạ, đối tượng phơi bày và khả năng ứng phó có dữ kiện."
          },
          {
            "label": "Biện pháp và giới hạn",
            "hint": "Giải thích điều kiện thực hiện; không tự coi ghi nháp là cảnh báo hiện tại."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo9-b16",
    "grade": 9,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Liên kết vùng giảm tổn thất thế nào?",
    "lead": "Tính lượng hàng còn lại và phân biệt phần trăm với điểm phần trăm.",
    "sectionIds": [
      "geo9-b16-sgk-4"
    ],
    "syntheticLabel": "Cùng chuỗi nông sản giả định của case, mỗi chuyến 100 tấn trước/sau cải thiện kho và kết nối. Chưa có giá, chi phí đầu tư, vận hành hoặc thu hồi vốn. Không phải thống kê của vùng thực.",
    "exercise": {
      "question": "Nhận xét nào đúng từ dữ kiện?",
      "options": [
        "Hàng hư giảm 5 tấn, tương đương giảm 62,5% so với mức hư ban đầu; chưa chứng minh đã thu hồi vốn.",
        "Hàng hư giảm 5% so với mức hư ban đầu vì 8−3=5.",
        "Hàng bán được sau cải thiện là 3 tấn.",
        "Giảm hàng hư tự chứng minh mọi nhóm dân cư hưởng lợi bằng nhau."
      ],
      "answer": 0,
      "explanation": "Trước hư 100 × 8% = 8 tấn, sau hư 100 × 3% = 3 tấn: giảm 5 tấn, hay 5 điểm phần trăm về tỉ lệ. So với 8 tấn hư ban đầu, mức giảm là 5/8 × 100% = 62,5%. Hàng không hư tăng từ 92 lên 97 tấn. Đây là cơ chế liên kết vùng nguyên liệu–chế biến–vận tải, chưa là phép tính lợi nhuận hoặc thu hồi vốn.",
      "table": {
        "title": "Cùng 100 tấn/chuyến · giả định",
        "columns": [
          "Giai đoạn",
          "Tỉ lệ hư (%)"
        ],
        "rows": [
          [
            "Trước",
            "8"
          ],
          [
            "Sau",
            "3"
          ]
        ]
      }
    }
  },
  {
    "lessonId": "geo9-b17",
    "grade": 9,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Thành phố đã nằm trong tổng vùng",
    "lead": "Đọc đúng quan hệ bộ phận và tổng để tránh cộng trùng.",
    "sectionIds": [
      "geo9-b17-sgk-5"
    ],
    "syntheticLabel": "Vùng V và thành phố C trong vùng là giả định, cùng năm, cùng giá và cách tính GRDP. Tổng V đã bao gồm C, không phải số liệu Đông Nam Bộ/TP.HCM. Chưa có dữ liệu thu nhập hoặc mức hưởng lợi của từng người.",
    "exercise": {
      "question": "Cách đọc nào đúng?",
      "options": [
        "GRDP vùng phải là 800 tỉ đồng vì cộng thêm C vào V.",
        "C chiếm 300% tổng vùng vì có giá trị 300 tỉ đồng.",
        "Mọi người ở C chắc chắn giàu hơn mọi người ở phần còn lại.",
        "C chiếm 60% GRDP V; phần còn lại là 200 tỉ đồng, không cộng lại C vào tổng V."
      ],
      "answer": 3,
      "explanation": "300/500 × 100% = 60%; 500−300 = 200 tỉ đồng. Thành phố C đã là một bộ phận trong tổng V nên cộng 500+300 sẽ tính trùng. Đóng góp GRDP không đo trực tiếp thu nhập mọi cư dân hoặc tự chứng minh mọi tác động lan toả; cần thêm chỉ tiêu, phạm vi và bằng chứng.",
      "table": {
        "title": "GRDP cùng năm và phạm vi lồng nhau · giả định",
        "columns": [
          "Địa bàn",
          "GRDP (tỉ đồng)"
        ],
        "rows": [
          [
            "Vùng V, đã gồm C",
            "500"
          ],
          [
            "Thành phố C thuộc V",
            "300"
          ]
        ]
      }
    }
  },
  {
    "lessonId": "geo9-b18",
    "grade": 9,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Liên kết giúp giảm khâu vận tải",
    "lead": "Tính chi phí và thời gian theo đúng phạm vi của một doanh nghiệp.",
    "sectionIds": [
      "geo9-b18-sgk-1",
      "geo9-b18-sgk-3"
    ],
    "syntheticLabel": "Dùng case giả định cùng 20 tấn/chuyến, chi phí đơn vị đã gồm các khâu được xét, thời gian từ nhận hàng đến vào cảng. Không phải giá cước hay thời gian tuyến thực; chưa đo lợi ích toàn xã hội hoặc vốn đầu tư.",
    "exercise": {
      "question": "Nhận xét nào đúng?",
      "options": [
        "B giảm thời gian một nửa vì 8−6=2.",
        "B tiết kiệm 1,2 triệu đồng/chuyến, thời gian giảm 25%; chưa biết phân bố lợi ích xã hội.",
        "Chi phí của B là 240 triệu đồng/chuyến vì không cần đọc đơn vị.",
        "Chi phí giảm cho một doanh nghiệp chứng minh mọi người dân đều hưởng lợi bằng nhau."
      ],
      "answer": 1,
      "explanation": "A: 20 × 300 = 6000 nghìn = 6 triệu đồng; B: 20 × 240 = 4800 nghìn = 4,8 triệu đồng, tiết kiệm 1,2 triệu đồng. Thời gian giảm (8−6)/8 × 100% = 25%, không phải 50%. Muốn đánh giá rộng hơn cần vốn, vận hành, môi trường, năng lực kết nối và nhóm hưởng lợi.",
      "table": {
        "title": "Hai phương án cùng chuyến hàng · giả định",
        "columns": [
          "Phương án",
          "Chi phí (nghìn đồng/tấn)",
          "Thời gian (giờ)"
        ],
        "rows": [
          [
            "A",
            "300",
            "8"
          ],
          [
            "B",
            "240",
            "6"
          ]
        ]
      },
      "notebook": {
        "title": "Phiếu phân tích liên kết vùng",
        "fields": [
          {
            "label": "Vùng, đối tác và nguồn",
            "hint": "Ghi vùng liên kết, năm/phạm vi và tư liệu."
          },
          {
            "label": "Dòng liên kết",
            "hint": "Theo nguyên liệu, hàng, dịch vụ, người hoặc thông tin; nêu chiều và các khâu."
          },
          {
            "label": "Kết quả có dữ kiện",
            "hint": "Tính đúng lượng, đơn vị và mẫu số; không cộng trùng."
          },
          {
            "label": "Điều kiện và nhóm tác động",
            "hint": "Xét chi phí, hạ tầng, môi trường, ai hưởng lợi và dữ kiện còn thiếu."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo9-b19",
    "grade": 9,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Đúng ngưỡng mới đánh giá tiếp",
    "lead": "Đọc điều kiện nước ở cả trường hợp bằng ngưỡng.",
    "sectionIds": [
      "geo9-b19-sgk-2",
      "geo9-b19-sgk-4"
    ],
    "syntheticLabel": "Dùng case ba tháng giả định, mô hình cây chỉ lấy nước khi độ mặn không vượt 1 g/l. Ngưỡng này chỉ của đề, không phải khuyến cáo cho cây thực. Chưa có đất, giá, chi phí hoặc các điều kiện nước khác.",
    "exercise": {
      "question": "Theo đúng điều kiện độ mặn của đề, tháng nào đáp ứng?",
      "options": [
        "Chỉ tháng 1 vì bằng ngưỡng cũng bị loại.",
        "Cả ba tháng vì đều có nước.",
        "Tháng 1 và 2; bằng 1 g/l vẫn không vượt ngưỡng, nhưng chưa đủ kết luận phương án có lãi.",
        "Chỉ tháng 3 vì độ mặn cao hơn luôn tốt hơn."
      ],
      "answer": 2,
      "explanation": "Không vượt 1 nghĩa là ≤1 g/l: tháng 1 là 0,5; tháng 2 là 1 nên cùng đáp ứng điều kiện này. Tháng 3 là 2 g/l vượt ngưỡng. Quan trắc hỗ trợ chọn thời điểm trong mô hình giả định; không tự áp ngưỡng cho mọi cây hoặc suy lợi nhuận từ ba số độ mặn.",
      "table": {
        "title": "Độ mặn ba tháng · giả định",
        "columns": [
          "Tháng",
          "Độ mặn (g/l)"
        ],
        "rows": [
          [
            "1",
            "0,5"
          ],
          [
            "2",
            "1"
          ],
          [
            "3",
            "2"
          ]
        ]
      }
    }
  },
  {
    "lessonId": "geo9-b20",
    "grade": 9,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Kịch bản khác điều đã quan trắc",
    "lead": "Tách điều kiện giả thiết với kết quả ghi nhận.",
    "sectionIds": [
      "geo9-b20-sgk-1",
      "geo9-b20-sgk-3"
    ],
    "syntheticLabel": "Khu X, kịch bản A và năm N đều giả định như case ôn tập. Bản đồ kịch bản chưa đưa vào mọi biến động sụt lún, dòng chảy, hạ tầng; không phải dự báo hoặc bản đồ ngập hiện hành.",
    "exercise": {
      "question": "Kết luận nào giữ đúng ý nghĩa của hai loại dữ liệu?",
      "options": [
        "Kịch bản nêu khả năng theo giả thiết; 2 ngày ngập là ghi nhận năm N, chưa chứng minh ngập quanh năm hoặc chắc chắn tương lai.",
        "Màu nguy cơ nghĩa là X đã ngập đủ 365 ngày.",
        "Hai ngày quan trắc đủ chứng minh mọi kịch bản tương lai sai.",
        "Chỉ cần mực nước biển, không cần xem sụt lún, dòng chảy hoặc công trình."
      ],
      "answer": 0,
      "explanation": "Kịch bản trả lời điều có thể xảy ra trong một tập giả thiết, còn quan trắc ghi điều đã thấy ở nơi và thời gian xác định. Hai loại hỗ trợ nhau nhưng không thay thế. Đề xuất thích ứng cần kiểm tra kịch bản, địa hình, sụt lún, nguồn nước, công trình, sinh kế và bằng chứng địa phương; không quy mọi ngập cho một nguyên nhân.",
      "evidence": [
        "Bản đồ kịch bản A: X có nguy cơ ngập trong các giả thiết đã chọn.",
        "Bảng quan trắc riêng: năm N ghi 2 ngày ngập tại X.",
        "Chưa có mô tả đầy đủ mọi thay đổi sụt lún, dòng chảy và công trình tương lai."
      ],
      "notebook": {
        "title": "Phiếu phân tích thích ứng châu thổ",
        "fields": [
          {
            "label": "Nguồn, năm và phạm vi",
            "hint": "Ghi tài liệu, địa bàn, chỉ tiêu, đơn vị."
          },
          {
            "label": "Quan trắc hay kịch bản",
            "hint": "Nêu loại dữ liệu và các giả thiết; không biến khả năng thành chắc chắn."
          },
          {
            "label": "Tác động và nhân tố liên quan",
            "hint": "Liên hệ nước, đất, sinh kế; xét cả khí hậu và các biến động địa phương."
          },
          {
            "label": "Thích ứng và điều kiện",
            "hint": "Giải thích lựa chọn, điều cần đo thêm và giới hạn; không thay hướng dẫn kỹ thuật địa phương."
          }
        ]
      }
    }
  },
  {
    "lessonId": "geo9-b21",
    "grade": 9,
    "kind": "evidence",
    "updatedAt": "2026-11-16",
    "title": "Quyền ở vùng đặc quyền kinh tế",
    "lead": "Đọc chế độ pháp lí theo vùng biển đã được đề xác định.",
    "sectionIds": [
      "geo9-b21-sgk-1"
    ],
    "syntheticLabel": "Điểm P giả định đã được đề xác định thuộc vùng đặc quyền kinh tế của một quốc gia ven biển và nằm ngoài lãnh hải. Không phải bản đồ, toạ độ hay phép phân định biển; không suy vùng pháp lí chỉ từ một khoảng cách.",
    "exercise": {
      "question": "Nhận xét nào phù hợp với chế độ của vùng đã cho?",
      "options": [
        "Mọi nước có thể tự khai thác cá ở P như vùng biển quốc tế.",
        "Quốc gia ven biển có chủ quyền tuyệt đối đối với mọi hoạt động như nội thuỷ.",
        "Quyền hàng hải đồng nghĩa quyền tự do khai thác mọi tài nguyên.",
        "Quốc gia ven biển có quyền chủ quyền đối với tài nguyên, quyền tài phán theo lĩnh vực và tôn trọng quyền hàng hải hợp pháp của quốc gia khác."
      ],
      "answer": 3,
      "explanation": "Cần phân biệt chủ quyền đối với lãnh thổ/nội thuỷ/lãnh hải với quyền chủ quyền, quyền tài phán theo quy định ở vùng đặc quyền kinh tế. Luật Biển Việt Nam Điều16 nêu quyền với tài nguyên, một số lĩnh vực và việc tôn trọng hàng hải hợp pháp. Quyền đi biển không tự là quyền đánh bắt tài nguyên. Hoạt động cụ thể còn phải tuân thủ pháp luật và điều ước liên quan.",
      "evidence": [
        "P thuộc vùng đặc quyền kinh tế, ngoài lãnh hải theo giả thiết.",
        "Hai hoạt động cần phân biệt: khai thác nguồn lợi cá và hàng hải hợp pháp."
      ]
    }
  }
];
